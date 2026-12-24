import Phaser from 'phaser';
import { CaseDefinition, EvidenceNode } from '../types';

export interface CorkboardCallbacks {
  onSelectNode: (node: EvidenceNode) => void;
  onAttemptLink: (fromId: string, toId: string) => void;
  onReady: () => void;
}

interface CardVisual {
  node: EvidenceNode;
  container: Phaser.GameObjects.Container;
  bgRect: Phaser.GameObjects.Rectangle;
  borderRect: Phaser.GameObjects.Rectangle;
  pinOuter: Phaser.GameObjects.Arc;
  pinInner: Phaser.GameObjects.Arc;
  statusText: Phaser.GameObjects.Text;
  statusBg: Phaser.GameObjects.Rectangle;
  pinX: number;
  pinY: number;
  baseScale: number;
}

interface DustMote {
  gfx: Phaser.GameObjects.Arc;
  vx: number;
  vy: number;
  phase: number;
}

// Opaque photo widths from generated sprite metadata so every card photo renders at matching scale
const PHOTO_BODY_WIDTH: Record<EvidenceNode['spriteKey'], number> = {
  evidence_steel: 308,
  evidence_oil: 310,
  evidence_textile: 318,
  evidence_ledger: 330,
};

export class CorkboardScene extends Phaser.Scene {
  private callbacks: CorkboardCallbacks | null = null;
  private currentCase: CaseDefinition | null = null;
  private linkedIds = new Set<string>();
  private selectedNodeId: string | null = null;

  private bgImage?: Phaser.GameObjects.Image;
  private lampGlow?: Phaser.GameObjects.Graphics;
  private yarnGfx?: Phaser.GameObjects.Graphics;
  private dragYarnGfx?: Phaser.GameObjects.Graphics;
  private linkTagContainer?: Phaser.GameObjects.Container;
  private stampContainer?: Phaser.GameObjects.Container;

  private cards = new Map<string, CardVisual>();
  private dustMotes: DustMote[] = [];

  private dragFromId: string | null = null;
  private dragPointerX = 0;
  private dragPointerY = 0;
  private pointerDownPos = { x: 0, y: 0 };
  private isDraggingYarn = false;

  private simTime = 0;
  private yarnBounce = 0;
  private resizeBound?: () => void;

  constructor() {
    super({ key: 'CorkboardScene' });
  }

  setCallbacks(callbacks: CorkboardCallbacks): void {
    this.callbacks = callbacks;
  }

  preload(): void {
    this.load.image('corkboard_desk', 'assets/backgrounds/corkboard_desk.png');
    this.load.image('evidence_steel', 'assets/sprites/evidence_steel.png');
    this.load.image('evidence_oil', 'assets/sprites/evidence_oil.png');
    this.load.image('evidence_textile', 'assets/sprites/evidence_textile.png');
    this.load.image('evidence_ledger', 'assets/sprites/evidence_ledger.png');
    this.load.image('rubber_stamp', 'assets/sprites/rubber_stamp.png');
    this.load.image('brass_gear', 'assets/sprites/brass_gear.png');
  }

  create(): void {
    this.cards.clear();
    this.dustMotes = [];
    this.dragFromId = null;
    this.isDraggingYarn = false;
    this.simTime = 0;
    this.yarnBounce = 0;

    // Full-bleed corkboard background
    this.bgImage = this.add.image(0, 0, 'corkboard_desk').setOrigin(0.5, 0.5).setDepth(0);

    // Warm tungsten lamp glow overlay
    this.lampGlow = this.add.graphics().setDepth(2).setBlendMode(Phaser.BlendModes.ADD);

    // Subtle floating dust motes illuminated by desk lamp
    for (let i = 0; i < 20; i++) {
      const mote = this.add.circle(
        Phaser.Math.Between(60, Math.max(200, this.scale.width - 340)),
        Phaser.Math.Between(70, Math.max(200, this.scale.height - 40)),
        Phaser.Math.FloatBetween(1.2, 2.8),
        0xf8df9e,
        Phaser.Math.FloatBetween(0.08, 0.24),
      );
      mote.setDepth(35);
      this.dustMotes.push({
        gfx: mote,
        vx: Phaser.Math.FloatBetween(-6, 9),
        vy: Phaser.Math.FloatBetween(-4, 5),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }

    // Yarn layers above cards
    this.yarnGfx = this.add.graphics().setDepth(22);
    this.linkTagContainer = this.add.container(0, 0).setDepth(24);
    this.dragYarnGfx = this.add.graphics().setDepth(28);
    this.stampContainer = this.add.container(0, 0).setDepth(45);

    // Global pointer move/up for yarn dragging
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.dragFromId) return;
      this.dragPointerX = pointer.x;
      this.dragPointerY = pointer.y;
      const dist = Phaser.Math.Distance.Between(
        this.pointerDownPos.x,
        this.pointerDownPos.y,
        pointer.x,
        pointer.y,
      );
      if (dist > 14) {
        this.isDraggingYarn = true;
      }
      this.drawDragYarn();
    });

    this.input.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      if (!this.dragFromId) return;
      const fromId = this.dragFromId;
      const wasDrag = this.isDraggingYarn;
      this.dragFromId = null;
      this.isDraggingYarn = false;
      this.dragYarnGfx?.clear();

      if (wasDrag) {
        const targetId = this.findCardAt(pointer.x, pointer.y);
        if (targetId && targetId !== fromId) {
          this.callbacks?.onAttemptLink(fromId, targetId);
        }
      }
    });

    this.resizeBound = () => this.layoutBoard();
    this.scale.on('resize', this.resizeBound);

    this.events.once('shutdown', () => {
      if (this.resizeBound) {
        this.scale.off('resize', this.resizeBound);
      }
    });

    this.layoutBoard();
    if (this.currentCase) {
      this.buildCaseCards(this.currentCase);
    }
    this.callbacks?.onReady();
  }

  loadCase(caseDef: CaseDefinition, linkedIds: Set<string>, selectedNodeId: string | null): void {
    this.currentCase = caseDef;
    this.linkedIds = new Set(linkedIds);
    this.selectedNodeId = selectedNodeId;
    this.stampContainer?.removeAll(true);
    if (this.scene.isActive()) {
      this.buildCaseCards(caseDef);
    }
  }

  syncState(linkedIds: Set<string>, selectedNodeId: string | null, pulseYarn = false): void {
    this.linkedIds = new Set(linkedIds);
    this.selectedNodeId = selectedNodeId;
    if (pulseYarn) {
      this.yarnBounce = 1;
    }
    this.updateCardVisuals();
    this.redrawYarnWeb();
  }

  playInvalidLinkShake(nodeId: string): void {
    const card = this.cards.get(nodeId);
    if (!card) return;
    const startX = card.container.x;
    this.tweens.add({
      targets: card.container,
      x: startX + 7,
      duration: 50,
      yoyo: true,
      repeat: 3,
      ease: 'Sine.easeInOut',
      onComplete: () => {
        card.container.x = startX;
      },
    });
  }

  playExposeStamp(headlineTag: string, onDone: () => void): void {
    if (!this.stampContainer) {
      onDone();
      return;
    }
    this.stampContainer.removeAll(true);
    const bounds = this.getPlayableBounds();
    const cx = bounds.x + bounds.w * 0.5;
    const cy = bounds.y + bounds.h * 0.5;

    // Red-ink permanent stamp mark underneath
    const markBox = this.add.container(cx, cy).setAlpha(0).setRotation(-0.14);
    const markBg = this.add
      .rectangle(0, 0, 310, 86, 0xfff5e4, 0.92)
      .setStrokeStyle(5, 0xb8241e, 0.95);
    const markInner = this.add
      .rectangle(0, 0, 294, 70, 0x000000, 0)
      .setStrokeStyle(2, 0xb8241e, 0.85);
    const markTitle = this.add
      .text(0, -12, 'EXPOSED!', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '30px',
        color: '#b8241e',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);
    const markSub = this.add
      .text(0, 19, headlineTag.toUpperCase(), {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '11px',
        color: '#8f1b17',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);
    markBox.add([markBg, markInner, markTitle, markSub]);
    this.stampContainer.add(markBox);

    // Physical rubber stamp sprite slamming down
    const stampSprite = this.add
      .image(cx + 50, cy - 110, 'rubber_stamp')
      .setScale(0.95)
      .setRotation(-0.22)
      .setAlpha(0.95);
    this.stampContainer.add(stampSprite);

    this.tweens.add({
      targets: stampSprite,
      x: cx,
      y: cy,
      scale: 0.58,
      duration: 210,
      ease: 'Cubic.easeIn',
      onComplete: () => {
        this.cameras.main.shake(220, 0.008);
        markBox.setAlpha(1);
        this.spawnInkBurst(cx, cy);
        this.tweens.add({
          targets: stampSprite,
          y: cy - 65,
          alpha: 0,
          scale: 0.78,
          delay: 140,
          duration: 320,
          ease: 'Quad.easeOut',
          onComplete: () => {
            this.time.delayedCall(420, onDone);
          },
        });
      },
    });
  }

  stepSimulation(dt: number): void {
    this.simTime += dt;
    if (this.yarnBounce > 0) {
      this.yarnBounce = Math.max(0, this.yarnBounce - dt * 2.8);
      this.redrawYarnWeb();
    }

    // Gentle desk lamp flicker
    this.drawLampGlow();

    // Drift dust motes
    const w = Math.max(300, this.scale.width);
    const h = Math.max(240, this.scale.height);
    for (const m of this.dustMotes) {
      m.gfx.x += m.vx * dt;
      m.gfx.y += (m.vy + Math.sin(this.simTime * 1.4 + m.phase) * 3) * dt;
      if (m.gfx.x < 10) m.gfx.x = w - 20;
      if (m.gfx.x > w - 10) m.gfx.x = 20;
      if (m.gfx.y < 10) m.gfx.y = h - 20;
      if (m.gfx.y > h - 10) m.gfx.y = 20;
    }
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.stepSimulation(dt);
  }

  private getPlayableBounds(): { x: number; y: number; w: number; h: number } {
    const vw = this.scale.width;
    const vh = this.scale.height;
    const rightPanelW = vw <= 900 ? 278 : 344;
    const topHudH = vh <= 460 ? 52 : 66;
    const padX = vw <= 900 ? 14 : 24;
    const padBottom = vh <= 460 ? 16 : 36;
    return {
      x: padX,
      y: topHudH + 6,
      w: Math.max(260, vw - rightPanelW - padX * 1.4),
      h: Math.max(200, vh - topHudH - padBottom - 10),
    };
  }

  private layoutBoard(): void {
    const vw = this.scale.width;
    const vh = this.scale.height;
    if (this.bgImage) {
      this.bgImage.setPosition(vw / 2, vh / 2);
      const scaleX = vw / this.bgImage.width;
      const scaleY = vh / this.bgImage.height;
      this.bgImage.setScale(Math.max(scaleX, scaleY));
    }
    this.drawLampGlow();
    this.repositionCards();
    this.redrawYarnWeb();
  }

  private drawLampGlow(): void {
    if (!this.lampGlow) return;
    const vw = this.scale.width;
    const vh = this.scale.height;
    const baseAlpha = 0.022 + Math.sin(this.simTime * 1.7) * 0.004;
    const cx = vw * 0.27;
    const cy = vh * 0.2;
    const maxR = Math.max(vw, vh) * 0.44;
    this.lampGlow.clear();
    const rings = 6;
    for (let i = rings; i >= 1; i--) {
      const r = (maxR * i) / rings;
      this.lampGlow.fillStyle(i <= 2 ? 0xffdfa0 : 0xf5b95b, baseAlpha);
      this.lampGlow.fillCircle(cx, cy, r);
    }
  }

  private buildCaseCards(caseDef: CaseDefinition): void {
    for (const c of this.cards.values()) {
      c.container.destroy(true);
    }
    this.cards.clear();

    const bounds = this.getPlayableBounds();
    const compact = bounds.h < 340 || bounds.w < 540;
    const cardW = compact ? 132 : 162;
    const cardH = compact ? 114 : 142;

    for (const node of caseDef.nodes) {
      const container = this.add.container(0, 0).setDepth(12);
      container.setAngle(node.tiltDeg);

      // Soft drop shadow
      const shadow = this.add.rectangle(4, 6, cardW, cardH, 0x100804, 0.42);

      // Aged parchment backing
      const isParent = node.kind === 'parent';
      const bgColor = isParent ? 0xf7e7c2 : 0xf1e2c0;
      const bgRect = this.add.rectangle(0, 0, cardW, cardH, bgColor, 1);

      const borderRect = this.add
        .rectangle(0, 0, cardW, cardH, 0x000000, 0)
        .setStrokeStyle(isParent ? 3 : 2, isParent ? 0xa82420 : 0x6b4b28, 1);

      // Sepia halftone evidence image scaled uniformly by its opaque photo width
      const targetPhotoW = cardW - 18;
      const photoScale = targetPhotoW / PHOTO_BODY_WIDTH[node.spriteKey];
      const photo = this.add
        .image(0, -10, node.spriteKey)
        .setScale(photoScale)
        .setOrigin(0.5, 0.5);

      // Dark bottom strip for legible company title
      const labelStrip = this.add.rectangle(0, cardH / 2 - 19, cardW - 6, 32, 0x26180f, 0.94);

      const titleText = this.add
        .text(0, cardH / 2 - 20, node.shortLabel, {
          fontFamily: 'SpaceMono, monospace',
          fontSize: compact ? '10px' : '11px',
          color: '#f7e7c2',
          align: 'center',
          wordWrap: { width: cardW - 14 },
        })
        .setOrigin(0.5);

      // Status pill near top of card (clear of pushpin)
      const statusBg = this.add.rectangle(0, -cardH / 2 + 21, cardW - 20, 17, 0x3b281a, 0.92);
      const statusText = this.add
        .text(0, -cardH / 2 + 21, isParent ? 'PARENT TRUST' : 'UNAUDITED', {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '9px',
          color: '#f3d28a',
        })
        .setOrigin(0.5);

      // Brass/Crimson pushpin at top-center
      const pinY = -cardH / 2 - 2;
      const pinOuter = this.add
        .circle(0, pinY, 8.5, isParent ? 0xc99b44 : 0xb82823, 1)
        .setStrokeStyle(2, 0x2a180e, 1);
      const pinInner = this.add.circle(-2, pinY - 2, 2.6, 0xfff0cc, 0.85);

      container.add([
        shadow,
        bgRect,
        photo,
        labelStrip,
        titleText,
        statusBg,
        statusText,
        borderRect,
        pinOuter,
        pinInner,
      ]);

      container.setSize(cardW, cardH);
      container.setInteractive({ useHandCursor: true });

      container.on('pointerover', () => {
        if (this.dragFromId !== node.id) {
          this.tweens.add({
            targets: container,
            scale: 1.045,
            duration: 110,
            ease: 'Quad.easeOut',
          });
        }
      });

      container.on('pointerout', () => {
        this.tweens.add({
          targets: container,
          scale: 1,
          duration: 110,
          ease: 'Quad.easeOut',
        });
      });

      container.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
        const prevSelected = this.selectedNodeId;
        this.dragFromId = node.id;
        this.isDraggingYarn = false;
        this.pointerDownPos = { x: pointer.x, y: pointer.y };
        this.dragPointerX = pointer.x;
        this.dragPointerY = pointer.y;

        // Tap-to-connect: if another card was already selected and one of them is the parent, link them!
        if (prevSelected && prevSelected !== node.id && this.currentCase) {
          const prevNode = this.currentCase.nodes.find((n) => n.id === prevSelected);
          if (prevNode && (prevNode.kind === 'parent' || node.kind === 'parent')) {
            this.callbacks?.onAttemptLink(prevSelected, node.id);
            this.callbacks?.onSelectNode(node);
            return;
          }
        }
        this.callbacks?.onSelectNode(node);
      });

      this.cards.set(node.id, {
        node,
        container,
        bgRect,
        borderRect,
        pinOuter,
        pinInner,
        statusText,
        statusBg,
        pinX: 0,
        pinY: 0,
        baseScale: 1,
      });
    }

    this.repositionCards();
    this.updateCardVisuals();
    this.redrawYarnWeb();
  }

  private repositionCards(): void {
    const bounds = this.getPlayableBounds();
    const compact = bounds.h < 340 || bounds.w < 540;
    const cardH = compact ? 114 : 142;

    for (const card of this.cards.values()) {
      const cx = bounds.x + card.node.nx * bounds.w;
      const cy = bounds.y + card.node.ny * bounds.h;
      card.container.setPosition(cx, cy);
      card.pinX = cx;
      card.pinY = cy - cardH / 2 - 2;
    }
  }

  private updateCardVisuals(): void {
    for (const [id, card] of this.cards.entries()) {
      const isSelected = id === this.selectedNodeId;
      const isLinked = this.linkedIds.has(id);
      const isParent = card.node.kind === 'parent';

      if (isSelected) {
        card.borderRect.setStrokeStyle(3.5, 0xf2c977, 1);
        card.container.setDepth(18);
      } else if (isLinked) {
        card.borderRect.setStrokeStyle(3, 0xb82823, 1);
        card.container.setDepth(14);
      } else if (isParent) {
        card.borderRect.setStrokeStyle(3, 0xa82420, 1);
        card.container.setDepth(15);
      } else {
        card.borderRect.setStrokeStyle(2, 0x6b4b28, 1);
        card.container.setDepth(12);
      }

      if (isParent) {
        card.statusBg.setFillStyle(0x8f1a16, 0.95);
        card.statusText.setText('PARENT TRUST');
      } else if (isLinked) {
        card.statusBg.setFillStyle(0xa82420, 0.95);
        card.statusText.setText(card.node.linkBadge);
      } else {
        card.statusBg.setFillStyle(0x3b281a, 0.92);
        card.statusText.setText('UNAUDITED');
      }
    }
  }

  private redrawYarnWeb(): void {
    if (!this.yarnGfx || !this.linkTagContainer || !this.currentCase) return;
    this.yarnGfx.clear();
    this.linkTagContainer.removeAll(true);

    const parentNode = this.currentCase.nodes.find((n) => n.kind === 'parent');
    if (!parentNode) return;
    const parentCard = this.cards.get(parentNode.id);
    if (!parentCard) return;

    for (const linkedId of this.linkedIds) {
      const subCard = this.cards.get(linkedId);
      if (!subCard) continue;
      this.drawCatenaryYarn(
        this.yarnGfx,
        subCard.pinX,
        subCard.pinY,
        parentCard.pinX,
        parentCard.pinY,
        true,
      );

      // Midpoint link tag
      const mx = (subCard.pinX + parentCard.pinX) * 0.5;
      const my = (subCard.pinY + parentCard.pinY) * 0.5 + 14;
      const tagBg = this.add
        .rectangle(mx, my, 108, 18, 0xf6e8c8, 0.96)
        .setStrokeStyle(1.5, 0xa82420, 1);
      const tagTxt = this.add
        .text(mx, my, subCard.node.linkBadge, {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '9px',
          color: '#7e1612',
          fontStyle: 'bold',
        })
        .setOrigin(0.5);
      this.linkTagContainer.add([tagBg, tagTxt]);
    }
  }

  private drawDragYarn(): void {
    if (!this.dragYarnGfx || !this.dragFromId) return;
    this.dragYarnGfx.clear();
    if (!this.isDraggingYarn) return;
    const fromCard = this.cards.get(this.dragFromId);
    if (!fromCard) return;
    this.drawCatenaryYarn(
      this.dragYarnGfx,
      fromCard.pinX,
      fromCard.pinY,
      this.dragPointerX,
      this.dragPointerY,
      false,
    );
  }

  private drawCatenaryYarn(
    gfx: Phaser.GameObjects.Graphics,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    locked: boolean,
  ): void {
    const dist = Phaser.Math.Distance.Between(x1, y1, x2, y2);
    const bounceOffset = locked ? Math.sin(this.simTime * 22) * this.yarnBounce * 10 : 0;
    const sag = Math.min(34, dist * 0.1) + bounceOffset;
    const cx = (x1 + x2) * 0.5;
    const cy = (y1 + y2) * 0.5 + sag;

    const curve = new Phaser.Curves.QuadraticBezier(
      new Phaser.Math.Vector2(x1, y1),
      new Phaser.Math.Vector2(cx, cy),
      new Phaser.Math.Vector2(x2, y2),
    );
    const pts = curve.getPoints(20);

    // Yarn shadow
    gfx.lineStyle(5, 0x160a05, 0.42);
    gfx.beginPath();
    gfx.moveTo(pts[0].x + 2, pts[0].y + 4);
    for (let i = 1; i < pts.length; i++) {
      gfx.lineTo(pts[i].x + 2, pts[i].y + 4);
    }
    gfx.strokePath();

    // Main red wool yarn strand
    gfx.lineStyle(locked ? 3.8 : 3.2, locked ? 0xc22822 : 0xe3453d, 0.96);
    gfx.beginPath();
    gfx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      gfx.lineTo(pts[i].x, pts[i].y);
    }
    gfx.strokePath();

    // Subtle wool highlight
    gfx.lineStyle(1.2, 0xf27d75, 0.55);
    gfx.beginPath();
    gfx.moveTo(pts[0].x, pts[0].y - 1);
    for (let i = 1; i < pts.length; i++) {
      gfx.lineTo(pts[i].x, pts[i].y - 1);
    }
    gfx.strokePath();
  }

  private findCardAt(px: number, py: number): string | null {
    for (const [id, card] of this.cards.entries()) {
      const bounds = card.container.getBounds();
      if (bounds.contains(px, py)) {
        return id;
      }
    }
    return null;
  }

  private spawnInkBurst(cx: number, cy: number): void {
    if (!this.stampContainer) return;
    for (let i = 0; i < 16; i++) {
      const angle = (Math.PI * 2 * i) / 16 + Phaser.Math.FloatBetween(-0.15, 0.15);
      const dist = Phaser.Math.FloatBetween(50, 145);
      const dot = this.add.circle(cx, cy, Phaser.Math.FloatBetween(2.5, 5.5), 0xb8241e, 0.9);
      this.stampContainer.add(dot);
      this.tweens.add({
        targets: dot,
        x: cx + Math.cos(angle) * dist,
        y: cy + Math.sin(angle) * dist,
        alpha: 0,
        scale: 0.3,
        duration: Phaser.Math.Between(280, 480),
        ease: 'Quad.easeOut',
      });
    }
  }
}

import Phaser from 'phaser';
import {
  CASE_ORDER,
  GRADUATE_CASE_IDS,
  LEGAL_CASES,
  computeProjectedUnanimity,
} from '../data/cases';
import type { CaseId } from '../types';

interface CaseNodeVisual {
  id: CaseId;
  container: Phaser.GameObjects.Container;
  volume: Phaser.GameObjects.Image;
  seal: Phaser.GameObjects.Image;
  glowRing: Phaser.GameObjects.Graphics;
  plateBg: Phaser.GameObjects.Graphics;
  titleText: Phaser.GameObjects.Text;
  yearText: Phaser.GameObjects.Text;
  statusText: Phaser.GameObjects.Text;
  hitZone: Phaser.GameObjects.Zone;
  x: number;
  y: number;
  baseScale: number;
}

interface DustMote {
  sprite: Phaser.GameObjects.Arc;
  vx: number;
  vy: number;
  phase: number;
  baseAlpha: number;
}

export interface DeskSceneBridge {
  getWonPrecedents: () => CaseId[];
  isInteractiveAllowed: () => boolean;
  onSelectCase: (caseId: CaseId) => void;
  onFocusChanged?: (caseId: CaseId) => void;
  onSceneReady: () => void;
}

export class DeskScene extends Phaser.Scene {
  private bridge!: DeskSceneBridge;
  private bg!: Phaser.GameObjects.Image;
  private propGavel!: Phaser.GameObjects.Image;
  private propScales!: Phaser.GameObjects.Image;
  private propBriefs!: Phaser.GameObjects.Image;
  private linkGraphics!: Phaser.GameObjects.Graphics;
  private pulseGraphics!: Phaser.GameObjects.Graphics;
  private bypassLabel!: Phaser.GameObjects.Text;

  private nodes = new Map<CaseId, CaseNodeVisual>();
  private dustMotes: DustMote[] = [];
  private focusedIndex = 1; // Defaults to Gaines (index 1)
  private elapsed = 0;
  private hoveredId: CaseId | null = null;
  private gamepadCooldown = 0;

  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'DeskScene' });
  }

  setBridge(bridge: DeskSceneBridge): void {
    this.bridge = bridge;
  }

  preload(): void {
    this.load.image('desk_bg', 'assets/backgrounds/desk_bg.png');
    this.load.image('law_volume', 'assets/sprites/law_volume.png');
    this.load.image('law_volume_brown', 'assets/sprites/law_volume_brown.png');
    this.load.image('law_volume_plessy', 'assets/sprites/law_volume_plessy.png');
    this.load.image('gavel', 'assets/sprites/gavel.png');
    this.load.image('scales_justice', 'assets/sprites/scales_justice.png');
    this.load.image('brief_stack', 'assets/sprites/brief_stack.png');
    this.load.image('wax_seal', 'assets/sprites/wax_seal.png');
  }

  create(): void {
    this.nodes.clear();
    this.dustMotes = [];
    this.elapsed = 0;
    this.hoveredId = null;
    this.focusedIndex = 1;

    // 1. Background desk
    this.bg = this.add.image(0, 0, 'desk_bg').setOrigin(0.5);

    // 2. Ambient desk props (positioned near corners in layout)
    this.propScales = this.add.image(0, 0, 'scales_justice').setOrigin(0.5).setAlpha(0.92);
    this.propGavel = this.add.image(0, 0, 'gavel').setOrigin(0.5).setAlpha(0.94);
    this.propBriefs = this.add.image(0, 0, 'brief_stack').setOrigin(0.5).setAlpha(0.92);

    // 3. Precedent-link diagram graphics layers
    this.linkGraphics = this.add.graphics();
    this.pulseGraphics = this.add.graphics();

    this.bypassLabel = this.add
      .text(0, 0, 'DIRECT K-12 CHALLENGE (RISKS FRACTURED RULING)', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#f2b880',
        backgroundColor: 'rgba(42, 16, 12, 0.84)',
        padding: { left: 8, right: 8, top: 3, bottom: 3 },
      })
      .setOrigin(0.5)
      .setDepth(5);

    // 4. Create the 5 interactive case volume nodes
    for (const id of CASE_ORDER) {
      this.createCaseNode(id);
    }

    // 5. Subtle warm dust motes floating in banker's lamp light
    for (let i = 0; i < 22; i++) {
      const mote = this.add
        .circle(
          Phaser.Math.Between(60, Math.max(200, this.scale.width - 60)),
          Phaser.Math.Between(60, Math.max(200, this.scale.height - 60)),
          Phaser.Math.FloatBetween(1.2, 2.8),
          0xf7d88b,
          0.22,
        )
        .setDepth(20);
      this.dustMotes.push({
        sprite: mote,
        vx: Phaser.Math.FloatBetween(-6, 6),
        vy: Phaser.Math.FloatBetween(-5, -1.5),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
        baseAlpha: Phaser.Math.FloatBetween(0.12, 0.34),
      });
    }

    // 6. Keyboard navigation (Left/Right + Enter/Space)
    this.input.keyboard?.on('keydown-LEFT', () => this.shiftFocus(-1));
    this.input.keyboard?.on('keydown-A', () => this.shiftFocus(-1));
    this.input.keyboard?.on('keydown-RIGHT', () => this.shiftFocus(1));
    this.input.keyboard?.on('keydown-D', () => this.shiftFocus(1));
    this.input.keyboard?.on('keydown-ENTER', () => this.activateFocused());
    this.input.keyboard?.on('keydown-SPACE', () => this.activateFocused());

    // 7. Responsive layout & clean shutdown unsubscribe
    this.layoutScene(this.scale.width, this.scale.height);
    this.refreshVisualStates();

    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layoutScene(gameSize.width, gameSize.height);
      this.refreshVisualStates();
    };
    this.scale.on('resize', this.resizeHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
        this.resizeHandler = undefined;
      }
    });

    this.bridge?.onSceneReady();
  }

  private createCaseNode(id: CaseId): void {
    const def = LEGAL_CASES[id];
    const container = this.add.container(0, 0).setDepth(10);

    const glowRing = this.add.graphics();
    container.add(glowRing);

    const texKey =
      id === 'brown'
        ? 'law_volume_brown'
        : id === 'plessy'
          ? 'law_volume_plessy'
          : 'law_volume';

    const volume = this.add.image(0, -14, texKey).setOrigin(0.5);
    container.add(volume);

    const seal = this.add
      .image(24, 14, 'wax_seal')
      .setOrigin(0.5)
      .setScale(0.24)
      .setVisible(false);
    container.add(seal);

    const plateBg = this.add.graphics();
    container.add(plateBg);

    const titleText = this.add
      .text(0, 56, def.shortName, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#f6edd9',
        align: 'center',
      })
      .setOrigin(0.5);
    container.add(titleText);

    const yearText = this.add
      .text(0, 74, `${def.year}`, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#e5be67',
        align: 'center',
      })
      .setOrigin(0.5);
    container.add(yearText);

    const statusText = this.add
      .text(0, -76, def.stepLabel.split('•')[0].trim().toUpperCase(), {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#f5e8cc',
        backgroundColor: 'rgba(28, 15, 10, 0.88)',
        padding: { left: 7, right: 7, top: 2, bottom: 2 },
      })
      .setOrigin(0.5);
    container.add(statusText);

    const hitZone = this.add
      .zone(0, 0, 152, 184)
      .setInteractive({ useHandCursor: true });
    container.add(hitZone);

    hitZone.on('pointerover', () => {
      if (!this.bridge?.isInteractiveAllowed()) return;
      this.hoveredId = id;
      this.focusedIndex = CASE_ORDER.indexOf(id);
      this.tweens.add({
        targets: volume,
        y: -20,
        duration: 140,
        ease: 'Sine.easeOut',
      });
    });

    hitZone.on('pointerout', () => {
      if (this.hoveredId === id) this.hoveredId = null;
      this.tweens.add({
        targets: volume,
        y: -14,
        duration: 150,
        ease: 'Sine.easeOut',
      });
    });

    hitZone.on('pointerdown', () => {
      if (!this.bridge?.isInteractiveAllowed()) return;
      this.focusedIndex = CASE_ORDER.indexOf(id);
      this.tweens.add({
        targets: container,
        scaleX: 0.95,
        scaleY: 0.95,
        duration: 70,
        yoyo: true,
        ease: 'Quad.easeOut',
      });
      this.bridge.onSelectCase(id);
    });

    this.nodes.set(id, {
      id,
      container,
      volume,
      seal,
      glowRing,
      plateBg,
      titleText,
      yearText,
      statusText,
      hitZone,
      x: 0,
      y: 0,
      baseScale: 0.34,
    });
  }

  private shiftFocus(delta: number): void {
    if (!this.bridge?.isInteractiveAllowed()) return;
    this.focusedIndex = (this.focusedIndex + delta + CASE_ORDER.length) % CASE_ORDER.length;
    this.hoveredId = CASE_ORDER[this.focusedIndex];
    this.bridge?.onFocusChanged?.(this.hoveredId);
  }

  private activateFocused(): void {
    if (!this.bridge?.isInteractiveAllowed()) return;
    const id = CASE_ORDER[this.focusedIndex];
    if (id) this.bridge.onSelectCase(id);
  }

  layoutScene(w: number, h: number): void {
    if (!this.bg) return;

    // Cover full viewport cleanly
    const bgScale = Math.max(w / 2048, h / 1024);
    this.bg.setPosition(w * 0.5, h * 0.5).setScale(bgScale);

    const compact = w < 880 || h < 480;
    const portrait = h > w * 1.05;

    // Position decorative mid-century courtroom props in safe desk corners
    const propScale = Phaser.Math.Clamp(Math.min(w, h) / 1450, 0.22, 0.44);
    this.propScales
      .setPosition(w * 0.14, h * 0.85)
      .setScale(propScale * 1.05)
      .setVisible(!portrait);
    this.propGavel
      .setPosition(w * 0.86, h * 0.84)
      .setScale(propScale * 0.92)
      .setVisible(!portrait);
    this.propBriefs
      .setPosition(w * 0.87, h * 0.24)
      .setScale(propScale * 0.82)
      .setVisible(!compact && !portrait);

    // Position the 5 chronological case nodes along a stately arc across the green leather blotter
    const nodeScale = portrait
      ? Phaser.Math.Clamp(w / 1050, 0.24, 0.34)
      : Phaser.Math.Clamp(Math.min(w / 1380, h / 720), 0.24, 0.41);

    const leftMargin = portrait ? w * 0.15 : w * 0.13;
    const rightMargin = portrait ? w * 0.85 : w * 0.87;
    const spanX = rightMargin - leftMargin;
    const centerY = h * (compact ? 0.54 : 0.52);
    const arcLift = portrait ? h * 0.08 : h * 0.07;

    // Normalized curve offsets for Plessy, Gaines, Sweatt, McLaurin, Brown
    const yOffsets = [0.25, -0.45, -0.85, -0.45, 0.25];

    CASE_ORDER.forEach((id, idx) => {
      const node = this.nodes.get(id);
      if (!node) return;
      const t = idx / (CASE_ORDER.length - 1);
      const nx = leftMargin + spanX * t;
      const ny = centerY + yOffsets[idx] * arcLift;
      node.x = nx;
      node.y = ny;
      node.container.setPosition(nx, ny);

      // Keep all leather volumes visually matched in body height (~317px base vs 327px Plessy)
      const bodyRatio = id === 'plessy' ? 317 / 327 : 1;
      node.baseScale = nodeScale * bodyRatio;
      node.volume.setScale(node.baseScale);
      node.seal.setPosition(nodeScale * 76, nodeScale * 44).setScale(nodeScale * 0.72);

      const plateW = Math.round(Phaser.Math.Clamp(spanX * 0.21, 108, 172));
      const plateH = compact ? 36 : 42;
      const plateY = nodeScale * 172;
      node.plateBg.clear();
      node.plateBg.fillStyle(0x190e09, 0.9);
      node.plateBg.lineStyle(1.5, id === 'brown' ? 0xf0cc74 : 0x9c742b, 0.9);
      node.plateBg.fillRoundedRect(-plateW / 2, plateY, plateW, plateH, 5);
      node.plateBg.strokeRoundedRect(-plateW / 2, plateY, plateW, plateH, 5);

      node.titleText
        .setFontSize(compact ? '12px' : '14px')
        .setPosition(0, plateY + (compact ? 11 : 13));
      node.yearText
        .setFontSize(compact ? '10.5px' : '12px')
        .setPosition(0, plateY + (compact ? 25 : 29));
      node.statusText
        .setFontSize(compact ? '9.5px' : '10.5px')
        .setPosition(0, -nodeScale * 208);

      node.hitZone.setSize(Math.max(100, plateW), nodeScale * 460);
    });

    // Position the direct bypass warning label beneath the bottom arc between Plessy and Brown
    this.bypassLabel.setPosition(w * 0.5, centerY + arcLift * 1.95 + (compact ? 22 : 34));
    this.bypassLabel.setFontSize(compact ? '10px' : '11.5px');
  }

  refreshVisualStates(): void {
    const won = this.bridge ? this.bridge.getWonPrecedents() : [];
    const gradCount = GRADUATE_CASE_IDS.filter((id) => won.includes(id)).length;
    const brownWon = won.includes('brown');
    const projected = computeProjectedUnanimity(won);

    for (const id of CASE_ORDER) {
      const node = this.nodes.get(id);
      if (!node) continue;
      const isWon = won.includes(id);

      node.seal.setVisible(isWon);

      if (id === 'plessy') {
        if (brownWon) {
          node.statusText.setText('OVERTURNED (1954)');
          node.statusText.setColor('#8fd4a4');
          node.volume.setAlpha(0.55);
        } else if (gradCount === 3) {
          node.statusText.setText('SEVERELY ERODED');
          node.statusText.setColor('#f0c074');
          node.volume.setAlpha(0.8);
        } else if (gradCount > 0) {
          node.statusText.setText('CRACKING HURDLE');
          node.statusText.setColor('#f0a874');
          node.volume.setAlpha(0.92);
        } else {
          node.statusText.setText('ENTRENCHED HURDLE');
          node.statusText.setColor('#f29b9b');
          node.volume.setAlpha(1);
        }
      } else if (id === 'brown') {
        if (brownWon) {
          node.statusText.setText('9–0 UNANIMOUS');
          node.statusText.setColor('#f5d682');
        } else if (gradCount === 3) {
          node.statusText.setText('FINALE • 9–0 READY');
          node.statusText.setColor('#9bf0b3');
        } else {
          node.statusText.setText(`FINALE • ${projected}–${9 - projected} RISK`);
          node.statusText.setColor('#f5b482');
        }
      } else {
        if (isWon) {
          node.statusText.setText('PRECEDENT WON');
          node.statusText.setColor('#f5d682');
        } else {
          node.statusText.setText(LEGAL_CASES[id].stepLabel.split('•')[0].trim().toUpperCase());
          node.statusText.setColor('#f5e8cc');
        }
      }
    }

    this.bypassLabel.setVisible(!brownWon && gradCount < 3);
    this.drawPrecedentLinks();
  }

  playCaseWonEffect(caseId: CaseId): void {
    const node = this.nodes.get(caseId);
    if (!node) return;
    node.seal.setVisible(true);
    const targetScale = node.seal.scaleX;
    node.seal.setScale(targetScale * 1.9).setAlpha(0.2);
    this.tweens.add({
      targets: node.seal,
      scaleX: targetScale,
      scaleY: targetScale,
      alpha: 1,
      duration: 320,
      ease: 'Back.easeOut',
    });

    // Golden ink-and-brass celebratory burst particles
    for (let i = 0; i < 16; i++) {
      const angle = (Math.PI * 2 * i) / 16 + Phaser.Math.FloatBetween(-0.1, 0.1);
      const dist = Phaser.Math.FloatBetween(45, 95);
      const p = this.add
        .circle(node.x, node.y, Phaser.Math.FloatBetween(2.5, 5), 0xf5d682, 0.95)
        .setDepth(25);
      this.tweens.add({
        targets: p,
        x: node.x + Math.cos(angle) * dist,
        y: node.y + Math.sin(angle) * dist,
        alpha: 0,
        scale: 0.2,
        duration: 580,
        ease: 'Cubic.easeOut',
        onComplete: () => p.destroy(),
      });
    }
  }

  private drawPrecedentLinks(): void {
    if (!this.linkGraphics) return;
    const won = this.bridge ? this.bridge.getWonPrecedents() : [];
    const brownWon = won.includes('brown');
    const gradCount = GRADUATE_CASE_IDS.filter((id) => won.includes(id)).length;

    this.linkGraphics.clear();

    // 1. Sequential appellate chain links: Plessy -> Gaines -> Sweatt -> McLaurin -> Brown
    for (let i = 0; i < CASE_ORDER.length - 1; i++) {
      const a = this.nodes.get(CASE_ORDER[i])!;
      const b = this.nodes.get(CASE_ORDER[i + 1])!;
      const linkActive =
        (i === 0 && won.includes('gaines')) ||
        (i === 1 && won.includes('gaines') && won.includes('sweatt')) ||
        (i === 2 && won.includes('sweatt') && won.includes('mclaurin')) ||
        (i === 3 && gradCount === 3);

      if (linkActive || brownWon) {
        // Outer golden glow
        this.linkGraphics.lineStyle(9, 0xe8b954, 0.22);
        this.linkGraphics.beginPath();
        this.linkGraphics.moveTo(a.x, a.y - 12);
        this.linkGraphics.lineTo(b.x, b.y - 12);
        this.linkGraphics.strokePath();

        // Crisp brass-gold core link
        this.linkGraphics.lineStyle(3.2, 0xf7d882, 0.95);
        this.linkGraphics.beginPath();
        this.linkGraphics.moveTo(a.x, a.y - 12);
        this.linkGraphics.lineTo(b.x, b.y - 12);
        this.linkGraphics.strokePath();
      } else {
        // Dormant dashed blueprint line
        this.drawDashedLine(this.linkGraphics, a.x, a.y - 12, b.x, b.y - 12, 0xd4a64a, 0.35, 8, 7);
      }
    }

    // 2. Direct K-12 Bypass Arc (Plessy -> Brown) when graduate chain is incomplete
    if (!brownWon && gradCount < 3) {
      const plessy = this.nodes.get('plessy')!;
      const brown = this.nodes.get('brown')!;
      const curve = new Phaser.Curves.QuadraticBezier(
        new Phaser.Math.Vector2(plessy.x, plessy.y + 72),
        new Phaser.Math.Vector2((plessy.x + brown.x) * 0.5, this.bypassLabel.y + 4),
        new Phaser.Math.Vector2(brown.x, brown.y + 72),
      );
      const pts = curve.getPoints(42);
      this.linkGraphics.lineStyle(2.2, 0xd9734e, 0.62);
      for (let i = 0; i < pts.length - 1; i += 2) {
        this.linkGraphics.beginPath();
        this.linkGraphics.moveTo(pts[i].x, pts[i].y);
        this.linkGraphics.lineTo(pts[i + 1].x, pts[i + 1].y);
        this.linkGraphics.strokePath();
      }
    }
  }

  private drawDashedLine(
    g: Phaser.GameObjects.Graphics,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    color: number,
    alpha: number,
    dashLen: number,
    gapLen: number,
  ): void {
    const dist = Phaser.Math.Distance.Between(x1, y1, x2, y2);
    const steps = Math.max(1, Math.floor(dist / (dashLen + gapLen)));
    const dx = (x2 - x1) / dist;
    const dy = (y2 - y1) / dist;
    g.lineStyle(2, color, alpha);
    for (let i = 0; i <= steps; i++) {
      const start = i * (dashLen + gapLen);
      const end = Math.min(dist, start + dashLen);
      if (end <= start) break;
      g.beginPath();
      g.moveTo(x1 + dx * start, y1 + dy * start);
      g.lineTo(x1 + dx * end, y1 + dy * end);
      g.strokePath();
    }
  }

  stepSimulation(dtSec: number): void {
    this.elapsed += dtSec;

    // 1. Hardware gamepad polling
    if (this.gamepadCooldown > 0) {
      this.gamepadCooldown -= dtSec;
    } else if (this.bridge?.isInteractiveAllowed() && navigator.getGamepads) {
      const pads = navigator.getGamepads();
      const pad = pads?.[0];
      if (pad) {
        const ax = pad.axes[0] ?? 0;
        if (ax < -0.5 || pad.buttons[14]?.pressed) {
          this.shiftFocus(-1);
          this.gamepadCooldown = 0.22;
        } else if (ax > 0.5 || pad.buttons[15]?.pressed) {
          this.shiftFocus(1);
          this.gamepadCooldown = 0.22;
        } else if (pad.buttons[0]?.pressed) {
          this.activateFocused();
          this.gamepadCooldown = 0.32;
        }
      }
    }

    // 2. Dust motes gentle drift
    const w = this.scale.width;
    const h = this.scale.height;
    for (const m of this.dustMotes) {
      m.sprite.x += m.vx * dtSec;
      m.sprite.y += m.vy * dtSec;
      m.sprite.alpha = m.baseAlpha * (0.65 + 0.35 * Math.sin(this.elapsed * 1.6 + m.phase));
      if (m.sprite.y < 10) m.sprite.y = h - 10;
      if (m.sprite.x < 10) m.sprite.x = w - 10;
      if (m.sprite.x > w - 10) m.sprite.x = 10;
    }

    // 3. Pulsing halos on recommended next case & hovered case + traveling light orbs along won links
    const won = this.bridge ? this.bridge.getWonPrecedents() : [];
    const nextRecommended =
      GRADUATE_CASE_IDS.find((id) => !won.includes(id)) ??
      (won.includes('brown') ? null : 'brown');

    const pulse = 0.5 + 0.5 * Math.sin(this.elapsed * 3.2);

    for (const id of CASE_ORDER) {
      const node = this.nodes.get(id);
      if (!node) continue;
      node.glowRing.clear();

      const isRecommended = id === nextRecommended;
      const isHovered = id === this.hoveredId;
      const isWon = won.includes(id);

      if (isRecommended || isHovered) {
        const radius = node.baseScale * 195 + pulse * 6;
        node.glowRing.lineStyle(isHovered ? 3.5 : 2.5, 0xf7d882, isHovered ? 0.85 : 0.45 + pulse * 0.35);
        node.glowRing.strokeCircle(0, -14, radius);
      } else if (isWon) {
        node.glowRing.lineStyle(2, 0xd4a64a, 0.38);
        node.glowRing.strokeCircle(0, -14, node.baseScale * 182);
      }
    }

    // Traveling golden sparks along forged links
    this.pulseGraphics.clear();
    const gradCount = GRADUATE_CASE_IDS.filter((id) => won.includes(id)).length;
    const brownWon = won.includes('brown');
    for (let i = 0; i < CASE_ORDER.length - 1; i++) {
      const linkActive =
        (i === 0 && won.includes('gaines')) ||
        (i === 1 && won.includes('gaines') && won.includes('sweatt')) ||
        (i === 2 && won.includes('sweatt') && won.includes('mclaurin')) ||
        (i === 3 && gradCount === 3) ||
        brownWon;
      if (!linkActive) continue;
      const a = this.nodes.get(CASE_ORDER[i])!;
      const b = this.nodes.get(CASE_ORDER[i + 1])!;
      const t = (this.elapsed * 0.42 + i * 0.25) % 1;
      const px = Phaser.Math.Linear(a.x, b.x, t);
      const py = Phaser.Math.Linear(a.y - 12, b.y - 12, t);
      this.pulseGraphics.fillStyle(0xfff1c1, 0.9);
      this.pulseGraphics.fillCircle(px, py, 4.5);
      this.pulseGraphics.fillStyle(0xf0cc74, 0.32);
      this.pulseGraphics.fillCircle(px, py, 10);
    }
  }

  update(_time: number, delta: number): void {
    this.stepSimulation(Math.min(delta / 1000, 0.1));
  }
}

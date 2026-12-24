import Phaser from 'phaser';
import {
  MAP_HEIGHT,
  MAP_WIDTH,
  RAIL_CORRIDORS,
  REGION_HUBS,
  STATE_BY_ID,
  US_STATES,
} from '../data/usStates';
import { CampaignEngine, FloatingFeedbackEvent } from '../state/campaignEngine';
import { SoundManager } from '../audio/soundManager';
import { CampaignSnapshot, RegionId, StateDefinition } from '../types';

interface StateVisual {
  def: StateDefinition;
  poly: Phaser.Geom.Polygon;
  label: Phaser.GameObjects.Text;
  ribbon: Phaser.GameObjects.Image;
  oppBadge: Phaser.GameObjects.Image;
  calloutRect?: Phaser.Geom.Rectangle;
}

export class MapScene extends Phaser.Scene {
  private engine!: CampaignEngine;
  private soundMgr!: SoundManager;
  private onSceneReady?: () => void;

  private bgImage!: Phaser.GameObjects.Image;
  private mapGraphics!: Phaser.GameObjects.Graphics;
  private railGraphics!: Phaser.GameObjects.Graphics;
  private highlightGraphics!: Phaser.GameObjects.Graphics;
  private compassSprite!: Phaser.GameObjects.Image;
  private capitolSprite!: Phaser.GameObjects.Image;
  private railDelayBadge!: Phaser.GameObjects.Image;
  private railDelayTween?: Phaser.Tweens.Tween;

  private stateVisuals: Record<string, StateVisual> = {};
  private hoveredStateId: string | null = null;

  // Camera pan/zoom state
  private isDragging = false;
  private dragMoved = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private camStartScrollX = 0;
  private camStartScrollY = 0;
  private baseZoom = 1;

  // Bound listener cleanup references
  private boundOnStateChanged!: (snap: CampaignSnapshot) => void;
  private boundOnRibbonPinned!: (stateId: string) => void;
  private boundOnFloatingText!: (ev: FloatingFeedbackEvent) => void;
  private boundOnCongressPassed!: () => void;
  private boundOnResize!: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindExternal(
    engine: CampaignEngine,
    soundMgr: SoundManager,
    onSceneReady: () => void
  ): void {
    this.engine = engine;
    this.soundMgr = soundMgr;
    this.onSceneReady = onSceneReady;
  }

  preload(): void {
    this.load.image('parchment_desk', 'assets/backgrounds/parchment_desk.png');
    this.load.image('suffrage_ribbon', 'assets/sprites/suffrage_ribbon.png');
    this.load.image('opposition_icon', 'assets/sprites/opposition_icon.png');
    this.load.image('rail_delay_icon', 'assets/sprites/rail_delay_icon.png');
    this.load.image('compass_rose', 'assets/sprites/compass_rose.png');
    this.load.image('capitol_emblem', 'assets/sprites/capitol_emblem.png');
  }

  create(): void {
    this.stateVisuals = {};
    this.hoveredStateId = null;
    this.isDragging = false;
    this.dragMoved = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.camStartScrollX = 0;
    this.camStartScrollY = 0;
    this.floatStackCount = {};

    // Create tiny crisp spark particle texture once
    if (!this.textures.exists('spark_dot')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xffffff, 1);
      g.fillCircle(6, 6, 6);
      g.generateTexture('spark_dot', 12, 12);
      g.destroy();
    }

    // Parchment desk background covering wide world area around map
    this.bgImage = this.add
      .image(MAP_WIDTH * 0.5, MAP_HEIGHT * 0.5, 'parchment_desk')
      .setDepth(0);
    this.bgImage.setDisplaySize(MAP_WIDTH * 1.38, MAP_HEIGHT * 1.48);

    // Subtle vintage map cartouche & ocean ornaments
    this.compassSprite = this.add
      .image(118, 560, 'compass_rose')
      .setScale(0.42)
      .setAlpha(0.82)
      .setDepth(2);

    this.capitolSprite = this.add
      .image(1098, 495, 'capitol_emblem')
      .setScale(0.36)
      .setAlpha(0.88)
      .setDepth(2);

    // Layered map graphics
    this.mapGraphics = this.add.graphics().setDepth(5);
    this.railGraphics = this.add.graphics().setDepth(6);
    this.highlightGraphics = this.add.graphics().setDepth(7);

    // Build all 48 state visuals
    for (const def of US_STATES) {
      const flatPts = def.polygon.flatMap(([x, y]) => [x, y]);
      const poly = new Phaser.Geom.Polygon(flatPts);

      const labelPos = def.calloutPos ?? def.centroid;
      const label = this.add
        .text(labelPos[0], labelPos[1], def.id, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: def.calloutPos ? '13px' : '15px',
          fontStyle: 'bold',
          color: '#2a1829',
          stroke: '#faf2df',
          strokeThickness: 3,
        })
        .setOrigin(0.5)
        .setDepth(12);

      const ribbonAnchor = def.calloutPos ?? def.centroid;
      const ribbon = this.add
        .image(ribbonAnchor[0], ribbonAnchor[1] - 4, 'suffrage_ribbon')
        .setScale(def.calloutPos ? 0.13 : 0.17)
        .setDepth(14)
        .setVisible(false);

      const oppBadge = this.add
        .image(ribbonAnchor[0] + 14, ribbonAnchor[1] - 12, 'opposition_icon')
        .setScale(0.13)
        .setDepth(15)
        .setVisible(false);

      const calloutRect = def.calloutPos
        ? new Phaser.Geom.Rectangle(def.calloutPos[0] - 20, def.calloutPos[1] - 11, 40, 22)
        : undefined;

      this.stateVisuals[def.id] = {
        def,
        poly,
        label,
        ribbon,
        oppBadge,
        calloutRect,
      };
    }

    // Rail delay badge (shown at delayed regional hub)
    this.railDelayBadge = this.add
      .image(REGION_HUBS.midwest[0], REGION_HUBS.midwest[1], 'rail_delay_icon')
      .setScale(0.24)
      .setDepth(16)
      .setVisible(false);

    // Pointer input: hover, click-to-select, drag-to-pan, wheel-to-zoom
    this.setupInput();
    this.setupKeyboard();

    // Camera framing
    this.fitMapToViewport();

    // Subscribe to engine & resize events
    this.boundOnStateChanged = (snap) => this.syncFromEngine(snap);
    this.boundOnRibbonPinned = (stateId) => this.playRibbonPinAnimation(stateId);
    this.boundOnFloatingText = (ev) => this.spawnFloatingFeedback(ev);
    this.boundOnCongressPassed = () => this.playCongressCelebration();
    this.boundOnResize = () => this.fitMapToViewport();

    this.engine.on('stateChanged', this.boundOnStateChanged);
    this.engine.on('ribbonPinned', this.boundOnRibbonPinned);
    this.engine.on('floatingText', this.boundOnFloatingText);
    this.engine.on('congressPassed', this.boundOnCongressPassed);
    this.scale.on('resize', this.boundOnResize);

    this.events.once('shutdown', () => {
      this.engine.off('stateChanged', this.boundOnStateChanged);
      this.engine.off('ribbonPinned', this.boundOnRibbonPinned);
      this.engine.off('floatingText', this.boundOnFloatingText);
      this.engine.off('congressPassed', this.boundOnCongressPassed);
      this.scale.off('resize', this.boundOnResize);
    });

    this.syncFromEngine(this.engine.getSnapshot());
    this.onSceneReady?.();
  }

  public fitMapToViewport(): void {
    const cam = this.cameras?.main;
    if (!cam) return;
    const vw = this.scale.width;
    const vh = this.scale.height;

    // Reserve breathing room for top HUD, bottom action bar, and right-hand State Dossier
    const topReserve = vh < 460 ? 52 : 92;
    const bottomReserve = vh < 460 ? 50 : 72;
    const rightReserve = vw > 920 ? 300 : vw > 640 ? 255 : 24;
    const usableW = Math.max(300, vw - rightReserve);
    const usableH = Math.max(220, vh - topReserve - bottomReserve);

    const zoomX = usableW / (MAP_WIDTH * 0.96);
    const zoomY = usableH / (MAP_HEIGHT * 0.92);
    this.baseZoom = Phaser.Math.Clamp(Math.min(zoomX, zoomY), 0.4, 1.5);

    cam.setZoom(this.baseZoom);
    // Shift camera center right so the map sits cleanly in the left clear zone next to the dossier
    const horizontalShiftWorld = (rightReserve * 0.48) / this.baseZoom;
    const centerX = MAP_WIDTH * 0.49 + horizontalShiftWorld;
    const centerY = MAP_HEIGHT * 0.5 + (bottomReserve - topReserve) * 0.14;
    cam.centerOn(centerX, centerY);
  }

  private setupInput(): void {
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.engine.screen !== 'playing') return;
      this.isDragging = true;
      this.dragMoved = false;
      this.dragStartX = pointer.x;
      this.dragStartY = pointer.y;
      this.camStartScrollX = this.cameras.main.scrollX;
      this.camStartScrollY = this.cameras.main.scrollY;
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (this.engine.screen !== 'playing') return;
      const cam = this.cameras.main;

      if (this.isDragging && pointer.isDown) {
        const dx = pointer.x - this.dragStartX;
        const dy = pointer.y - this.dragStartY;
        if (Math.hypot(dx, dy) > 8) {
          this.dragMoved = true;
          cam.scrollX = Phaser.Math.Clamp(
            this.camStartScrollX - dx / cam.zoom,
            -260,
            MAP_WIDTH - 240
          );
          cam.scrollY = Phaser.Math.Clamp(
            this.camStartScrollY - dy / cam.zoom,
            -180,
            MAP_HEIGHT - 160
          );
        }
        return;
      }

      const hit = this.pickStateAt(pointer.worldX, pointer.worldY);
      if (hit !== this.hoveredStateId) {
        this.hoveredStateId = hit;
        this.input.setDefaultCursor(hit ? 'pointer' : 'default');
        this.redrawHighlights();
      }
    });

    this.input.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDragging) return;
      this.isDragging = false;
      if (this.dragMoved || this.engine.screen !== 'playing') return;

      const hit = this.pickStateAt(pointer.worldX, pointer.worldY);
      if (hit) {
        this.soundMgr.playClick();
        this.engine.selectState(hit);
      }
    });

    this.input.on(
      'wheel',
      (
        _pointer: Phaser.Input.Pointer,
        _gos: Phaser.GameObjects.GameObject[],
        _dx: number,
        dy: number
      ) => {
        if (this.engine.screen !== 'playing') return;
        const cam = this.cameras.main;
        const factor = dy > 0 ? 0.92 : 1.09;
        const nextZoom = Phaser.Math.Clamp(
          cam.zoom * factor,
          this.baseZoom * 0.85,
          this.baseZoom * 2.2
        );
        cam.setZoom(nextZoom);
      }
    );
  }

  private setupKeyboard(): void {
    this.input.keyboard?.on('keydown', (ev: KeyboardEvent) => {
      if (this.engine.screen === 'title' && (ev.code === 'Space' || ev.code === 'Enter')) {
        void this.soundMgr.initAndUnlock();
        this.engine.startCampaign();
        return;
      }
      if (this.engine.screen !== 'playing') return;

      const sel = this.engine.selectedStateId;
      if (ev.key === '1' && sel) this.engine.sendSpeaker(sel);
      else if (ev.key === '2' && sel) this.engine.printFlyers(sel);
      else if (ev.key === '3' && sel) this.engine.deployCoalition(sel);
      else if (ev.key === 'f' || ev.key === 'F') this.engine.hostParlorFundraiser();
      else if (ev.key === 'e' || ev.key === 'E') this.engine.advanceTurn();
      else if (ev.key === 'r' || ev.key === 'R') this.fitMapToViewport();
      else if (ev.key === 'm' || ev.key === 'M') {
        const muted = this.soundMgr.toggleMute();
        const btn = document.getElementById('btn-mute');
        if (btn) btn.textContent = muted ? 'Sound: Off' : 'Sound: On';
      }
    });
  }

  private pickStateAt(wx: number, wy: number): string | null {
    // Check compact East Coast callout pills first so they're always easy to tap
    for (const def of US_STATES) {
      const vis = this.stateVisuals[def.id];
      if (vis?.calloutRect && vis.calloutRect.contains(wx, wy)) {
        return def.id;
      }
    }
    // Check state polygons
    for (const def of US_STATES) {
      const vis = this.stateVisuals[def.id];
      if (vis && Phaser.Geom.Polygon.Contains(vis.poly, wx, wy)) {
        return def.id;
      }
    }
    return null;
  }

  private syncFromEngine(snap: CampaignSnapshot): void {
    this.redrawMap(snap);
    this.redrawRails(snap.delayedRegion);
    this.redrawHighlights();

    for (const def of US_STATES) {
      const st = this.engine.states[def.id];
      const vis = this.stateVisuals[def.id];
      if (!st || !vis) continue;

      const isRatified = st.status === 'ratified';
      vis.ribbon.setVisible(isRatified);
      vis.oppBadge.setVisible(st.oppositionActive && !isRatified);

      // Update label color for high contrast over deep plum ratified states
      if (isRatified) {
        vis.label.setColor('#fff5d6');
        vis.label.setStroke('#34164a', 3.5);
        vis.label.setY((def.calloutPos ? def.calloutPos[1] : def.centroid[1]) + 15);
      } else {
        vis.label.setColor('#2a1829');
        vis.label.setStroke('#faf2df', 3);
        vis.label.setY(def.calloutPos ? def.calloutPos[1] : def.centroid[1]);
      }
    }

    // Update rail delay badge
    if (snap.delayedRegion) {
      const hub = REGION_HUBS[snap.delayedRegion];
      this.railDelayBadge.setPosition(hub[0], hub[1]);
      this.railDelayBadge.setVisible(true);
      this.railDelayTween?.stop();
      this.railDelayTween = this.tweens.add({
        targets: this.railDelayBadge,
        scale: { from: 0.22, to: 0.27 },
        duration: 650,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    } else {
      this.railDelayBadge.setVisible(false);
      this.railDelayTween?.stop();
    }
  }

  private getStateFillColor(stateId: string): number {
    const st = this.engine.states[stateId];
    if (!st) return 0xe6d3ad;
    if (st.status === 'ratified') return 0x592980; // Royal suffrage violet
    if (st.oppositionActive) return 0xc95f68; // Contested crimson rose
    if (st.status === 'grassroots' || st.support >= 72) return 0xb88fd8; // Lilac grassroots win
    if (st.support >= 55) return 0xdcc0e6; // Warm lavender leaning
    if (st.support >= 40) return 0xe8d5b0; // Warm cream parchment
    return 0xd9bf9b; // Resistant tan parchment
  }

  private redrawMap(snap: CampaignSnapshot): void {
    const g = this.mapGraphics;
    g.clear();

    // Soft drop shadow behind continental US silhouette
    g.fillStyle(0x3a233d, 0.14);
    for (const def of US_STATES) {
      g.beginPath();
      def.polygon.forEach(([x, y], idx) => {
        if (idx === 0) g.moveTo(x + 5, y + 6);
        else g.lineTo(x + 5, y + 6);
      });
      g.closePath();
      g.fillPath();
    }

    // State fills & borders
    for (const def of US_STATES) {
      const st = this.engine.states[def.id];
      const fill = this.getStateFillColor(def.id);
      const isDelayed = snap.delayedRegion === def.region;

      g.fillStyle(fill, 0.95);
      g.beginPath();
      def.polygon.forEach(([x, y], idx) => {
        if (idx === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      });
      g.closePath();
      g.fillPath();

      // Inked border
      g.lineStyle(isDelayed ? 2.2 : 1.6, isDelayed ? 0xb86814 : 0x4b3248, 0.92);
      g.strokePath();

      // Callout connector & pill for compact East Coast states
      if (def.calloutPos) {
        const [cx, cy] = def.centroid;
        const [px, py] = def.calloutPos;
        g.lineStyle(1.4, 0x4b3248, 0.75);
        g.beginPath();
        g.moveTo(cx, cy);
        g.lineTo(px - 18, py);
        g.strokePath();

        g.fillStyle(fill, 0.96);
        g.fillRoundedRect(px - 20, py - 11, 40, 22, 5);
        g.lineStyle(1.5, 0x4b3248, 0.9);
        g.strokeRoundedRect(px - 20, py - 11, 40, 22, 5);
      } else if (st && st.status !== 'ratified') {
        // Subtle mini support gauge under state abbreviation
        const [cx, cy] = def.centroid;
        const bw = 28;
        const bh = 4;
        g.fillStyle(0x34164a, 0.25);
        g.fillRect(cx - bw / 2, cy + 11, bw, bh);
        const fillW = Math.round((bw * st.support) / 100);
        g.fillStyle(st.support >= 75 ? 0xc8942d : 0x532675, 0.9);
        g.fillRect(cx - bw / 2, cy + 11, fillW, bh);
      }
    }
  }

  private redrawRails(delayedRegion: RegionId | null): void {
    const g = this.railGraphics;
    g.clear();

    for (const seg of RAIL_CORRIDORS) {
      const delayed = delayedRegion !== null && seg.regions.includes(delayedRegion);
      const color = delayed ? 0xd96b14 : 0x6b5344;
      const alpha = delayed ? 0.88 : 0.34;
      const width = delayed ? 3.2 : 1.6;

      g.lineStyle(width, color, alpha);
      this.drawDashedLine(g, seg.from[0], seg.from[1], seg.to[0], seg.to[1], 10, 7);
    }
  }

  private drawDashedLine(
    g: Phaser.GameObjects.Graphics,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    dashLen: number,
    gapLen: number
  ): void {
    const dist = Phaser.Math.Distance.Between(x1, y1, x2, y2);
    const step = dashLen + gapLen;
    const dx = (x2 - x1) / dist;
    const dy = (y2 - y1) / dist;

    for (let d = 0; d < dist; d += step) {
      const end = Math.min(d + dashLen, dist);
      g.beginPath();
      g.moveTo(x1 + dx * d, y1 + dy * d);
      g.lineTo(x1 + dx * end, y1 + dy * end);
      g.strokePath();
    }
  }

  private redrawHighlights(): void {
    const g = this.highlightGraphics;
    g.clear();

    const drawOutline = (stateId: string, color: number, width: number) => {
      const def = STATE_BY_ID[stateId];
      if (!def) return;
      g.lineStyle(width, color, 1);
      g.beginPath();
      def.polygon.forEach(([x, y], idx) => {
        if (idx === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      });
      g.closePath();
      g.strokePath();

      if (def.calloutPos) {
        g.strokeRoundedRect(def.calloutPos[0] - 21, def.calloutPos[1] - 12, 42, 24, 5);
      }
    };

    if (this.hoveredStateId && this.hoveredStateId !== this.engine.selectedStateId) {
      drawOutline(this.hoveredStateId, 0xf2c96b, 3);
    }
    if (this.engine.selectedStateId) {
      drawOutline(this.engine.selectedStateId, 0x34164a, 5);
      drawOutline(this.engine.selectedStateId, 0xffd56b, 2.5);
    }
  }

  private playRibbonPinAnimation(stateId: string): void {
    const vis = this.stateVisuals[stateId];
    if (!vis) return;

    const targetScale = vis.def.calloutPos ? 0.13 : 0.17;
    vis.ribbon.setVisible(true);
    vis.ribbon.setScale(targetScale * 2.2);
    vis.ribbon.setAlpha(0.3);

    this.tweens.add({
      targets: vis.ribbon,
      scale: targetScale,
      alpha: 1,
      duration: 380,
      ease: 'Back.easeOut',
    });

    // Celebratory suffrage purple, white, and gold spark burst!
    const anchor = vis.def.calloutPos ?? vis.def.centroid;
    const emitter = this.add.particles(anchor[0], anchor[1], 'spark_dot', {
      speed: { min: 40, max: 135 },
      angle: { min: 0, max: 360 },
      scale: { start: 0.75, end: 0 },
      lifespan: { min: 420, max: 720 },
      tint: [0x592980, 0xffffff, 0xe9be5b, 0xc8942d],
      emitting: false,
    });
    emitter.setDepth(20);
    emitter.explode(22);
    this.time.delayedCall(800, () => emitter.destroy());
  }

  private playCongressCelebration(): void {
    // Festive burst from the Capitol emblem
    const emitter = this.add.particles(this.capitolSprite.x, this.capitolSprite.y, 'spark_dot', {
      speed: { min: 60, max: 190 },
      angle: { min: 0, max: 360 },
      scale: { start: 0.9, end: 0 },
      lifespan: { min: 550, max: 950 },
      tint: [0x592980, 0xffffff, 0xe9be5b],
      emitting: false,
    });
    emitter.setDepth(22);
    emitter.explode(38);
    this.time.delayedCall(1000, () => emitter.destroy());

    this.tweens.add({
      targets: this.capitolSprite,
      scale: { from: 0.36, to: 0.48 },
      duration: 280,
      yoyo: true,
      repeat: 1,
      ease: 'Sine.easeInOut',
    });
  }

  private floatStackCount: Record<string, number> = {};

  private spawnFloatingFeedback(ev: FloatingFeedbackEvent): void {
    const def = STATE_BY_ID[ev.stateId];
    if (!def) return;
    const anchor = def.calloutPos ?? def.centroid;
    const stackIdx = this.floatStackCount[ev.stateId] ?? 0;
    this.floatStackCount[ev.stateId] = stackIdx + 1;

    const startY = anchor[1] - 14 - stackIdx * 22;
    const txt = this.add
      .text(anchor[0], startY, ev.text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: ev.color,
        stroke: '#fffaf0',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(25);

    this.tweens.add({
      targets: txt,
      y: startY - 40,
      alpha: 0,
      duration: 1150,
      ease: 'Cubic.easeOut',
      onComplete: () => {
        this.floatStackCount[ev.stateId] = Math.max(0, (this.floatStackCount[ev.stateId] ?? 1) - 1);
        txt.destroy();
      },
    });
  }
}

import Phaser from 'phaser';
import {
  CHECKPOINT_CONFIGS,
  CITY_CONFIGS,
  DOMINO_ROUTES,
  WALL_X,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../data/campaign';
import { isCheckpointId, isCityId } from '../systems/simulation';
import { CheckpointId, CityId, GameSnapshot, NodeId, SimFeedbackEvent } from '../types';

interface NodeVisual {
  id: NodeId;
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  halo: Phaser.GameObjects.Arc;
  statusRing: Phaser.GameObjects.Arc;
  selectRing: Phaser.GameObjects.Arc;
  label: Phaser.GameObjects.Text;
  subLabel: Phaser.GameObjects.Text;
  baseScale: number;
}

export interface MapSceneHooks {
  getSnapshot: () => GameSnapshot;
  drainEvents: () => SimFeedbackEvent[];
  onStep: (dt: number) => void;
  onSelectNode: (id: NodeId) => void;
  onReady: () => void;
}

export class MapScene extends Phaser.Scene {
  private hooks!: MapSceneHooks;
  private mapBg!: Phaser.GameObjects.Image;
  private dawnOverlay!: Phaser.GameObjects.Rectangle;
  private wallCorridorGlow!: Phaser.GameObjects.Rectangle;
  private wallSegments: Phaser.GameObjects.Image[] = [];
  private routeGraphics!: Phaser.GameObjects.Graphics;
  private nodeVisuals = new Map<NodeId, NodeVisual>();
  private marchPool: Phaser.GameObjects.Image[] = [];
  private emberPool: { sprite: Phaser.GameObjects.Arc; vx: number; vy: number; life: number }[] = [];
  private paused = false;
  private onResizeBound!: (gameSize: Phaser.Structs.Size) => void;

  constructor(hooks: MapSceneHooks) {
    super('MapScene');
    this.hooks = hooks;
  }

  preload(): void {
    this.load.image('map_bg', 'assets/backgrounds/map_bg.png');
    this.load.image('city_hub', 'assets/sprites/city_hub.png');
    this.load.image('checkpoint_gate', 'assets/sprites/checkpoint_gate.png');
    this.load.image('checkpoint_open', 'assets/sprites/checkpoint_open.png');
    this.load.image('candle_vigil', 'assets/sprites/candle_vigil.png');
    this.load.image('wall_segment', 'assets/sprites/wall_segment.png');
  }

  create(): void {
    this.nodeVisuals.clear();
    this.wallSegments = [];
    this.marchPool = [];
    this.emberPool = [];

    // 1. Stylized Central/Eastern European map backdrop
    this.mapBg = this.add.image(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5, 'map_bg');
    this.mapBg.setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
    this.mapBg.setTint(0x9fb2cc);
    this.mapBg.setDepth(0);

    // 2. Atmospheric night-to-dawn sky brightening overlay (ADD blend glows warm as momentum rises)
    this.dawnOverlay = this.add.rectangle(
      WORLD_WIDTH * 0.5,
      WORLD_HEIGHT * 0.5,
      WORLD_WIDTH * 1.4,
      WORLD_HEIGHT * 1.4,
      0xffb85c,
      0
    );
    this.dawnOverlay.setBlendMode(Phaser.BlendModes.ADD);
    this.dawnOverlay.setDepth(1);

    // 3. Berlin Wall corridor framing & golden dawn rift behind the wall
    this.wallCorridorGlow = this.add.rectangle(WALL_X, WORLD_HEIGHT * 0.49, 44, 460, 0xffd27d, 0.06);
    this.wallCorridorGlow.setBlendMode(Phaser.BlendModes.ADD);
    this.wallCorridorGlow.setDepth(2);

    // Subtle sector headers on map (WEST BERLIN | BERLIN WALL | EASTERN BLOC)
    this.add
      .text(WALL_X - 155, 100, 'WEST BERLIN', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '12px',
        color: '#8ec7e8',
        letterSpacing: 3,
      })
      .setOrigin(0.5)
      .setAlpha(0.75)
      .setDepth(4);

    this.add
      .text(WALL_X, 100, 'BERLIN WALL', {
        fontFamily: 'Spectral, serif',
        fontSize: '15px',
        color: '#ffd98a',
        stroke: '#0b111e',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(4);

    this.add
      .text(725, 100, 'EASTERN EUROPEAN DOMINO CORRIDOR', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '12px',
        color: '#d9c49c',
        letterSpacing: 3,
      })
      .setOrigin(0.5)
      .setAlpha(0.72)
      .setDepth(4);

    // 4. Concrete Berlin Wall segments running vertically between checkpoints
    const wallYs = [154, 287, 437, 568];
    for (const wy of wallYs) {
      const seg = this.add.image(WALL_X, wy, 'wall_segment');
      seg.setScale(0.32);
      seg.setDepth(3);
      this.wallSegments.push(seg);
    }

    // 5. Dynamic domino route lines layer
    this.routeGraphics = this.add.graphics();
    this.routeGraphics.setDepth(4);

    // 6. Create City Hub nodes
    for (const cfg of CITY_CONFIGS) {
      this.createNodeVisual(cfg.id, cfg.name, cfg.x, cfg.y, 'city_hub', 0.34, 0);
    }

    // 7. Create Berlin Checkpoint nodes (rotated 90° so road runs East-West across vertical wall)
    for (const cfg of CHECKPOINT_CONFIGS) {
      this.createNodeVisual(cfg.id, cfg.shortName, cfg.x, cfg.y, 'checkpoint_gate', 0.34, Math.PI * 0.5);
    }

    // 8. Ambient rising candlelight embers
    for (let i = 0; i < 24; i++) {
      const ember = this.add.circle(
        Phaser.Math.Between(120, WORLD_WIDTH - 120),
        Phaser.Math.Between(120, WORLD_HEIGHT - 120),
        Phaser.Math.FloatBetween(1.6, 3.2),
        0xffd27a,
        Phaser.Math.FloatBetween(0.12, 0.45)
      );
      ember.setBlendMode(Phaser.BlendModes.ADD);
      ember.setDepth(11);
      this.emberPool.push({
        sprite: ember,
        vx: Phaser.Math.FloatBetween(-8, 8),
        vy: Phaser.Math.FloatBetween(-18, -7),
        life: Phaser.Math.FloatBetween(0, 1),
      });
    }

    // Responsive camera framing
    this.onResizeBound = () => this.updateCameraFraming();
    this.scale.on('resize', this.onResizeBound);
    this.events.once('shutdown', () => {
      this.scale.off('resize', this.onResizeBound);
    });
    this.updateCameraFraming();

    this.hooks.onReady();
  }

  setPaused(p: boolean): void {
    this.paused = p;
  }

  private updateCameraFraming(): void {
    const cam = this.cameras?.main;
    if (!cam) return;
    const vw = this.scale.width;
    const vh = this.scale.height;
    if (vw <= 0 || vh <= 0) return;

    // Fit virtual 1280x720 map cleanly while leaving comfortable breathing room for HUD
    const zoom = Math.min(vw / WORLD_WIDTH, vh / WORLD_HEIGHT);
    cam.setZoom(Math.max(0.35, zoom));
    cam.centerOn(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5);
  }

  private createNodeVisual(
    id: NodeId,
    title: string,
    x: number,
    y: number,
    texture: string,
    baseScale: number,
    rotation: number
  ): void {
    const container = this.add.container(x, y);
    container.setDepth(7);

    const halo = this.add.circle(0, 0, 52, 0xf6b95c, 0.16);
    halo.setBlendMode(Phaser.BlendModes.ADD);

    const statusRing = this.add.circle(0, 0, 46, 0x000000, 0);
    statusRing.setStrokeStyle(2.5, 0xf6b95c, 0.75);

    const selectRing = this.add.circle(0, 0, 54, 0x000000, 0);
    selectRing.setStrokeStyle(3, 0x72c8e8, 0.95);
    selectRing.setVisible(false);

    const sprite = this.add.image(0, 0, texture);
    sprite.setScale(baseScale);
    sprite.setRotation(rotation);

    const label = this.add
      .text(0, 52, title.toUpperCase(), {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#f7f1e1',
        backgroundColor: 'rgba(11, 17, 30, 0.82)',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5, 0);

    const subLabel = this.add
      .text(0, -56, '', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#ffd98a',
        backgroundColor: 'rgba(11, 17, 30, 0.85)',
        padding: { x: 5, y: 2 },
      })
      .setOrigin(0.5, 1);

    container.add([halo, statusRing, selectRing, sprite, label, subLabel]);

    // Generous hit area for comfortable mouse & phone tapping
    const hitCircle = new Phaser.Geom.Circle(0, 0, 56);
    container.setInteractive(hitCircle, Phaser.Geom.Circle.Contains);
    container.on('pointerdown', () => {
      this.hooks.onSelectNode(id);
    });

    this.nodeVisuals.set(id, {
      id,
      container,
      sprite,
      halo,
      statusRing,
      selectRing,
      label,
      subLabel,
      baseScale,
    });
  }

  private getNodeCoords(id: NodeId, snap: GameSnapshot): { x: number; y: number } {
    if (isCityId(id)) {
      const c = snap.cities[id];
      return { x: c.x, y: c.y };
    }
    const cp = snap.checkpoints[id];
    return { x: cp.x, y: cp.y };
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    if (!this.paused) {
      this.hooks.onStep(dt);
    }
    this.syncVisuals(dt);
  }

  syncVisuals(dt: number): void {
    const snap = this.hooks.getSnapshot();
    const events = this.hooks.drainEvents();
    const t = snap.elapsed;

    // 1. Atmospheric brightening sky as peaceful momentum grows
    const momNorm = snap.momentum / 100;
    this.dawnOverlay.setAlpha(0.03 + momNorm * 0.24);
    this.wallCorridorGlow.setAlpha(0.06 + momNorm * 0.22 + (snap.gatesOpened / 3) * 0.16);
    this.wallCorridorGlow.width = 44 + momNorm * 90 + snap.gatesOpened * 24;

    // Tint map gently from cool twilight slate to warmer golden autumn dawn
    const r = Math.round(150 + momNorm * 95);
    const g = Math.round(170 + momNorm * 72);
    const b = Math.round(198 + momNorm * 30);
    this.mapBg.setTint((r << 16) | (g << 8) | b);

    // Part concrete Berlin Wall segments slightly as gates open
    const openRatio = snap.gatesOpened / 3;
    this.wallSegments.forEach((seg, idx) => {
      seg.setAlpha(Math.max(0.22, 1 - openRatio * 0.72));
      const drift = (idx % 2 === 0 ? -1 : 1) * openRatio * 14;
      seg.x = WALL_X + drift;
    });

    // 2. Render glowing domino routes
    this.routeGraphics.clear();
    for (const edge of DOMINO_ROUTES) {
      const a = this.getNodeCoords(edge.from, snap);
      const b = this.getNodeCoords(edge.to, snap);
      const midX = (a.x + b.x) * 0.5;
      const midY = (a.y + b.y) * 0.5 - 26;

      // Soft outer glow line
      this.routeGraphics.lineStyle(5, 0xf6b95c, 0.1 + momNorm * 0.14);
      this.drawQuadCurve(a.x, a.y, midX, midY, b.x, b.y);

      // Core route line
      this.routeGraphics.lineStyle(2, 0xffd98a, 0.34 + momNorm * 0.3);
      this.drawQuadCurve(a.x, a.y, midX, midY, b.x, b.y);
    }

    // 3. Update City & Checkpoint node visuals
    for (const [id, vis] of this.nodeVisuals.entries()) {
      const isSelected = snap.selectedNode === id && snap.screen === 'playing';
      vis.selectRing.setVisible(isSelected);
      if (isSelected) {
        vis.selectRing.setScale(1 + Math.sin(t * 5) * 0.05);
      }

      if (isCityId(id)) {
        const c = snap.cities[id];
        const glowScale = 0.85 + (c.pressure / 100) * 0.55 + Math.sin(t * 2.5 + c.x) * 0.08 + c.pulse * 0.3;
        vis.halo.setScale(glowScale);
        vis.halo.setFillStyle(c.stalled ? 0xef5b5b : 0xf6b95c, c.stalled ? 0.24 : 0.16 + (c.pressure / 100) * 0.2);

        vis.statusRing.setStrokeStyle(
          c.stalled ? 3.5 : 2,
          c.stalled ? 0xf6b95c : 0x72c8e8,
          c.stalled ? 0.65 + Math.sin(t * 7) * 0.3 : 0.45
        );
        vis.sprite.setScale(vis.baseScale * (1 + c.pulse * 0.12));

        if (c.stalled) {
          vis.subLabel.setText('STALLED');
          vis.subLabel.setColor('#ffd98a');
          vis.subLabel.setVisible(true);
        } else {
          vis.subLabel.setText(`${Math.round(c.pressure)}%`);
          vis.subLabel.setColor('#a9e3ff');
          vis.subLabel.setVisible(snap.screen === 'playing');
        }
      } else if (isCheckpointId(id)) {
        const cp = snap.checkpoints[id];
        const desiredTex = cp.opened ? 'checkpoint_open' : 'checkpoint_gate';
        if (vis.sprite.texture.key !== desiredTex) {
          vis.sprite.setTexture(desiredTex);
        }

        const pulseOsc = Math.sin(t * (cp.frozen ? 9 : 3) + cp.y) * 0.1;
        vis.halo.setScale(0.9 + (cp.queue / 100) * 0.5 + pulseOsc + cp.pulse * 0.35);

        if (cp.opened) {
          vis.halo.setFillStyle(0xffe08a, 0.38);
          vis.statusRing.setStrokeStyle(3, 0xffe08a, 0.9);
          vis.subLabel.setText('OPEN');
          vis.subLabel.setColor('#fff0b5');
          vis.subLabel.setVisible(true);
        } else if (cp.frozen) {
          vis.halo.setFillStyle(0xef5b5b, 0.38);
          vis.statusRing.setStrokeStyle(4, 0xef5b5b, 0.65 + Math.sin(t * 10) * 0.35);
          vis.subLabel.setText('FROZEN!');
          vis.subLabel.setColor('#ffb3b3');
          vis.subLabel.setVisible(true);
        } else if (cp.queue > 75) {
          vis.halo.setFillStyle(0xf6b95c, 0.32);
          vis.statusRing.setStrokeStyle(3, 0xf6b95c, 0.85);
          vis.subLabel.setText(`QUEUE ${Math.round(cp.queue)}%`);
          vis.subLabel.setColor('#ffd98a');
          vis.subLabel.setVisible(snap.screen === 'playing');
        } else {
          vis.halo.setFillStyle(0xf6b95c, 0.14 + (cp.queue / 100) * 0.18);
          vis.statusRing.setStrokeStyle(2, 0x5cd69a, 0.55);
          vis.subLabel.setText(`Q:${Math.round(cp.queue)}% · ${Math.round(cp.peacefulProgress)}%`);
          vis.subLabel.setColor('#c9f2dc');
          vis.subLabel.setVisible(snap.screen === 'playing');
        }

        vis.sprite.setScale(vis.baseScale * (1 + cp.pulse * 0.14));
      }
    }

    // 4. Sync moving candlelight marcher tokens
    while (this.marchPool.length < snap.marches.length) {
      const token = this.add.image(0, 0, 'candle_vigil');
      token.setDepth(9);
      this.marchPool.push(token);
    }
    for (let i = 0; i < this.marchPool.length; i++) {
      const sprite = this.marchPool[i];
      if (i < snap.marches.length) {
        const m = snap.marches[i];
        const a = this.getNodeCoords(m.from, snap);
        const b = this.getNodeCoords(m.to, snap);
        const midX = (a.x + b.x) * 0.5;
        const midY = (a.y + b.y) * 0.5 - 26;
        const u = m.progress;
        const inv = 1 - u;
        const x = inv * inv * a.x + 2 * inv * u * midX + u * u * b.x;
        const y = inv * inv * a.y + 2 * inv * u * midY + u * u * b.y;
        sprite.setPosition(x, y);
        sprite.setScale(m.isBreakthrough ? 0.19 : 0.14);
        sprite.setAlpha(0.95);
        sprite.setVisible(true);
      } else {
        sprite.setVisible(false);
      }
    }

    // 5. Floating warm candlelight embers
    for (const e of this.emberPool) {
      e.sprite.x += e.vx * dt;
      e.sprite.y += e.vy * dt * (1 + momNorm * 0.8);
      if (e.sprite.y < 70) {
        e.sprite.y = WORLD_HEIGHT - 80;
        e.sprite.x = Phaser.Math.Between(120, WORLD_WIDTH - 120);
      }
      e.sprite.setAlpha(0.14 + momNorm * 0.32 + Math.sin(t * 2 + e.sprite.x) * 0.08);
    }

    // 6. Floating feedback callouts for simulation events
    for (const ev of events) {
      if (ev.nodeId && ev.label) {
        const pos = this.getNodeCoords(ev.nodeId, snap);
        this.spawnCallout(pos.x, pos.y - 42, ev.label, ev.color || '#ffd98a');
      }
    }
  }

  private drawQuadCurve(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number): void {
    const steps = 16;
    this.routeGraphics.beginPath();
    this.routeGraphics.moveTo(x0, y0);
    for (let i = 1; i <= steps; i++) {
      const u = i / steps;
      const inv = 1 - u;
      const x = inv * inv * x0 + 2 * inv * u * cx + u * u * x1;
      const y = inv * inv * y0 + 2 * inv * u * cy + u * u * y1;
      this.routeGraphics.lineTo(x, y);
    }
    this.routeGraphics.strokePath();
  }

  private spawnCallout(x: number, y: number, text: string, color: string): void {
    const msg = this.add
      .text(x, y, text, {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '13px',
        fontStyle: 'bold',
        color,
        stroke: '#0b111e',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(15);

    this.tweens.add({
      targets: msg,
      y: y - 34,
      alpha: 0,
      duration: 1200,
      ease: 'Cubic.easeOut',
      onComplete: () => msg.destroy(),
    });
  }
}

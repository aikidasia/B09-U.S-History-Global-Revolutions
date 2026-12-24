import Phaser from 'phaser';
import { bus } from '../events';
import type { RoundtableSim } from '../engine/RoundtableSim';
import type { DelegationId, GameStateSnapshot, RoundOutcome, SealId } from '../types';

interface SealVisual {
  id: SealId;
  u: number; // Normalized 0..1 on map texture
  v: number;
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Graphics;
  labelBg: Phaser.GameObjects.Graphics;
  labelText: Phaser.GameObjects.Text;
  trustText: Phaser.GameObjects.Text;
  baseScale: number;
}

interface BargeActor {
  sprite: Phaser.GameObjects.Image;
  path: Array<{ u: number; v: number }>;
  progress: number;
  speed: number;
}

const SEAL_LAYOUT: Record<SealId, { u: number; v: number; texture: string; label: string }> = {
  upland: { u: 0.44, v: 0.27, texture: 'seal_upland', label: 'Northern Frontier' },
  delta: { u: 0.35, v: 0.56, texture: 'seal_delta', label: 'River-Delta' },
  maritime: { u: 0.64, v: 0.51, texture: 'seal_maritime', label: 'Straits Guilds' },
  foreign: { u: 0.77, v: 0.34, texture: 'seal_foreign', label: 'Foreign Envoy' },
};

const BARGE_PATHS: Array<Array<{ u: number; v: number }>> = [
  [
    { u: 0.24, v: 0.28 },
    { u: 0.31, v: 0.42 },
    { u: 0.36, v: 0.57 },
    { u: 0.41, v: 0.72 },
  ],
  [
    { u: 0.46, v: 0.73 },
    { u: 0.56, v: 0.64 },
    { u: 0.62, v: 0.52 },
    { u: 0.68, v: 0.45 },
  ],
  [
    { u: 0.73, v: 0.56 },
    { u: 0.65, v: 0.66 },
    { u: 0.53, v: 0.73 },
    { u: 0.43, v: 0.75 },
  ],
];

export class MapScene extends Phaser.Scene {
  private sim!: RoundtableSim;
  private snapshot!: GameStateSnapshot;

  private teakBg!: Phaser.GameObjects.Graphics;
  private mapImage!: Phaser.GameObjects.Image;
  private routeLines!: Phaser.GameObjects.Graphics;
  private lanternLeft!: Phaser.GameObjects.Image;
  private lanternRight!: Phaser.GameObjects.Image;
  private strikeGlow!: Phaser.GameObjects.Graphics;
  private seals: Partial<Record<SealId, SealVisual>> = {};
  private barges: BargeActor[] = [];

  private mapLeft = 0;
  private mapTop = 0;
  private mapW = 1280;
  private mapH = 720;
  private pulseTime = 0;

  private onStateChangedBound!: (snap: GameStateSnapshot) => void;
  private onAccordRatifiedBound!: (outcome: RoundOutcome, snap: GameStateSnapshot) => void;
  private onResizeBound!: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindSim(sim: RoundtableSim): void {
    this.sim = sim;
    this.snapshot = sim.getSnapshot();
  }

  public preload(): void {
    this.load.image('roundtable_map', 'assets/backgrounds/roundtable_map.png');
    this.load.image('seal_upland', 'assets/sprites/seal_upland.png');
    this.load.image('seal_delta', 'assets/sprites/seal_delta.png');
    this.load.image('seal_maritime', 'assets/sprites/seal_maritime.png');
    this.load.image('seal_foreign', 'assets/sprites/seal_foreign.png');
    this.load.image('river_barge', 'assets/sprites/river_barge.png');
  }

  public create(): void {
    this.seals = {};
    this.barges = [];
    this.pulseTime = 0;

    if (!this.snapshot && this.sim) {
      this.snapshot = this.sim.getSnapshot();
    }

    // Create subtle radial particle texture for stamp bursts (guard across restarts)
    if (!this.textures.exists('gold_spark')) {
      const tex = this.textures.createCanvas('gold_spark', 16, 16);
      if (tex) {
        const ctx = tex.getContext();
        const grad = ctx.createRadialGradient(8, 8, 1, 8, 8, 8);
        grad.addColorStop(0, 'rgba(255, 244, 196, 1)');
        grad.addColorStop(0.45, 'rgba(212, 166, 74, 0.9)');
        grad.addColorStop(1, 'rgba(31, 122, 88, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 16, 16);
        tex.refresh();
      }
    }

    this.teakBg = this.add.graphics().setDepth(0);
    this.mapImage = this.add.image(0, 0, 'roundtable_map').setOrigin(0.5, 0.5).setDepth(1);
    this.routeLines = this.add.graphics().setDepth(2);
    this.strikeGlow = this.add.graphics().setDepth(3);

    // Drifting river rice barges
    for (let i = 0; i < BARGE_PATHS.length; i++) {
      const sprite = this.add.image(0, 0, 'river_barge').setDepth(4).setAlpha(0.92);
      this.barges.push({
        sprite,
        path: BARGE_PATHS[i],
        progress: (i * 0.34) % 1,
        speed: 0.032 + i * 0.007,
      });
    }

    // Regional seals + Foreign Envoy seal
    const sealIds: SealId[] = ['upland', 'delta', 'maritime', 'foreign'];
    for (const id of sealIds) {
      const cfg = SEAL_LAYOUT[id];
      const container = this.add.container(0, 0).setDepth(6);
      const ring = this.add.graphics();
      const sprite = this.add.image(0, 0, cfg.texture).setOrigin(0.5, 0.5);
      const labelBg = this.add.graphics();
      const labelText = this.add
        .text(0, 0, cfg.label, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#fbf0d4',
          stroke: '#1e1008',
          strokeThickness: 3,
        })
        .setOrigin(0.5, 0.5);
      const trustText = this.add
        .text(0, 0, '', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '11.5px',
          fontStyle: 'bold',
          color: '#9bf2ca',
          stroke: '#1a0e06',
          strokeThickness: 3,
        })
        .setOrigin(0.5, 0.5);

      container.add([ring, sprite, labelBg, labelText, trustText]);
      sprite.setInteractive({ useHandCursor: true });
      sprite.on('pointerdown', () => {
        if (this.snapshot?.screen === 'playing') {
          this.sim.focusSeal(id);
        }
      });
      sprite.on('pointerover', () => {
        if (this.snapshot?.screen === 'playing') {
          this.tweens.add({
            targets: sprite,
            scale: (this.seals[id]?.baseScale ?? 0.3) * 1.1,
            duration: 120,
            ease: 'Quad.easeOut',
          });
        }
      });
      sprite.on('pointerout', () => {
        this.tweens.add({
          targets: sprite,
          scale: this.seals[id]?.baseScale ?? 0.3,
          duration: 120,
          ease: 'Quad.easeOut',
        });
      });

      this.seals[id] = {
        id,
        u: cfg.u,
        v: cfg.v,
        container,
        sprite,
        ring,
        labelBg,
        labelText,
        trustText,
        baseScale: 0.3,
      };
    }

    if (!this.textures.exists('lantern_glow')) {
      const tex = this.textures.createCanvas('lantern_glow', 256, 256);
      if (tex) {
        const ctx = tex.getContext();
        const grad = ctx.createRadialGradient(128, 128, 6, 128, 128, 128);
        grad.addColorStop(0, 'rgba(255, 206, 112, 0.55)');
        grad.addColorStop(0.45, 'rgba(255, 168, 64, 0.22)');
        grad.addColorStop(1, 'rgba(255, 140, 40, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 256, 256);
        tex.refresh();
      }
    }

    this.lanternLeft = this.add.image(0, 0, 'lantern_glow').setDepth(8).setBlendMode(Phaser.BlendModes.ADD);
    this.lanternRight = this.add.image(0, 0, 'lantern_glow').setDepth(8).setBlendMode(Phaser.BlendModes.ADD);

    // Event bindings (cleaned up on shutdown)
    this.onStateChangedBound = (snap: GameStateSnapshot) => {
      const prevScreen = this.snapshot?.screen;
      this.snapshot = snap;
      if (prevScreen !== snap.screen) {
        this.layoutViewport(this.scale.width, this.scale.height);
      }
      this.refreshVisualState();
    };
    this.onAccordRatifiedBound = (outcome: RoundOutcome, snap: GameStateSnapshot) => {
      this.snapshot = snap;
      this.playStampCelebration(outcome);
    };
    this.onResizeBound = (gameSize: Phaser.Structs.Size) => {
      this.layoutViewport(gameSize.width, gameSize.height);
    };

    bus.on('state:changed', this.onStateChangedBound);
    bus.on('accord:ratified', this.onAccordRatifiedBound);
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      bus.off('state:changed', this.onStateChangedBound);
      bus.off('accord:ratified', this.onAccordRatifiedBound);
      this.scale.off('resize', this.onResizeBound);
    });

    this.layoutViewport(this.scale.width, this.scale.height);
    this.refreshVisualState();
    bus.emit('scene:ready');
  }

  private getPanelWidth(vw: number, vh: number): number {
    if (this.snapshot?.screen !== 'playing') return 0;
    if (vh <= 460) {
      return Math.min(400, Math.max(320, vw * 0.47));
    }
    if (vw <= 900) {
      return Math.min(375, Math.max(295, vw * 0.44));
    }
    return Math.min(455, Math.max(330, vw * 0.36));
  }

  private getHudHeight(vw: number, vh: number): number {
    if (this.snapshot?.screen !== 'playing') return 0;
    if (vh <= 460) return 42;
    if (vw <= 900) return 48;
    return 58;
  }

  private layoutViewport(vw: number, vh: number): void {
    if (!this.mapImage || vw <= 0 || vh <= 0) return;

    // Rich teak-wood table backdrop filling the entire viewport
    this.teakBg.clear();
    this.teakBg.fillGradientStyle(0x3a2011, 0x3a2011, 0x1d0f07, 0x1d0f07, 1);
    this.teakBg.fillRect(0, 0, vw, vh);
    // Subtle wood plank lines
    this.teakBg.lineStyle(1, 0x140a04, 0.35);
    const plankStep = Math.max(48, Math.round(vh / 10));
    for (let y = plankStep; y < vh; y += plankStep) {
      this.teakBg.lineBetween(0, y, vw, y);
    }

    const panelW = this.getPanelWidth(vw, vh);
    const hudH = this.getHudHeight(vw, vh);
    const availW = Math.max(240, vw - panelW);
    const availH = Math.max(200, vh - hudH);

    // Fit map cleanly inside available area (on title/gameover, cover gently; during play, contain so all seals fit!)
    const texW = 2048;
    const texH = 1024;
    let scale: number;
    if (this.snapshot?.screen === 'playing') {
      const fitScale = Math.min((availW * 0.98) / texW, (availH * 0.96) / texH);
      scale = Math.max(fitScale, Math.min(availW / (texW * 0.86), availH / (texH * 0.88)));
    } else {
      scale = Math.max(vw / texW, vh / texH);
    }

    this.mapW = texW * scale;
    this.mapH = texH * scale;
    const cx = availW * 0.5;
    const cy = hudH + availH * 0.5;

    this.mapImage.setPosition(cx, cy).setDisplaySize(this.mapW, this.mapH);
    this.mapLeft = cx - this.mapW * 0.5;
    this.mapTop = cy - this.mapH * 0.5;

    // Position seals
    const sealDiameter = Phaser.Math.Clamp(Math.min(this.mapW, this.mapH) * 0.145, 52, 92);
    const sealScale = sealDiameter / 256;

    const sealIds: SealId[] = ['upland', 'delta', 'maritime', 'foreign'];
    for (const id of sealIds) {
      const visual = this.seals[id];
      if (!visual) continue;
      visual.baseScale = sealScale;
      const sx = this.mapLeft + visual.u * this.mapW;
      const sy = this.mapTop + visual.v * this.mapH;
      visual.container.setPosition(sx, sy);
      visual.sprite.setScale(sealScale);
      visual.labelText.setPosition(0, sealDiameter * 0.58);
      visual.trustText.setPosition(0, sealDiameter * 0.58 + 15);
      visual.labelBg.clear();
      const boxW = Math.max(visual.labelText.width + 16, 94);
      visual.labelBg.fillStyle(0x1f1108, 0.84);
      visual.labelBg.lineStyle(1, 0xd4a64a, 0.65);
      visual.labelBg.fillRoundedRect(-boxW * 0.5, sealDiameter * 0.58 - 9, boxW, 32, 6);
      visual.labelBg.strokeRoundedRect(-boxW * 0.5, sealDiameter * 0.58 - 9, boxW, 32, 6);
    }

    // Scale barges proportionally
    const bargeScale = Phaser.Math.Clamp(this.mapW / 5400, 0.13, 0.24);
    for (const b of this.barges) {
      b.sprite.setScale(bargeScale);
    }

    this.drawFederationRoutes();
    this.refreshVisualState();
  }

  private drawFederationRoutes(): void {
    this.routeLines.clear();
    if (!this.snapshot) return;
    const up = this.seals.upland?.container;
    const de = this.seals.delta?.container;
    const ma = this.seals.maritime?.container;
    if (!up || !de || !ma) return;

    const harmony = this.snapshot.harmonyStreak;
    const lineColor = harmony >= 2 ? 0x4ad69a : 0xd4a64a;
    const alpha = this.snapshot.screen === 'playing' ? 0.52 : 0.25;
    this.routeLines.lineStyle(harmony >= 2 ? 3.5 : 2.5, lineColor, alpha);
    this.routeLines.lineBetween(up.x, up.y, de.x, de.y);
    this.routeLines.lineBetween(de.x, de.y, ma.x, ma.y);
    this.routeLines.lineBetween(up.x, up.y, ma.x, ma.y);
  }

  private refreshVisualState(): void {
    if (!this.snapshot || !this.seals.upland) return;
    const isPlaying = this.snapshot.screen === 'playing';
    this.drawFederationRoutes();

    const sealIds: SealId[] = ['upland', 'delta', 'maritime', 'foreign'];
    for (const id of sealIds) {
      const visual = this.seals[id];
      if (!visual) continue;

      if (id === 'foreign') {
        visual.container.setVisible(isPlaying && this.snapshot.foreignPresent);
        visual.trustText.setText(this.snapshot.foreignTermsExposed ? 'Annex Exposed!' : 'Hidden Terms?');
        visual.trustText.setColor(this.snapshot.foreignTermsExposed ? '#ff9c94' : '#f5d27a');
      } else {
        visual.container.setVisible(isPlaying);
        const del = this.snapshot.delegations[id as DelegationId];
        const pledgeMark = del.autonomyHonored ? ' ★' : '';
        visual.trustText.setText(`Trust ${del.trust}%${pledgeMark}`);
        visual.trustText.setColor(del.trust >= 60 ? '#9bf2ca' : del.trust >= 40 ? '#f4d382' : '#ff9990');
      }

      this.drawSealRing(visual);
    }

    // Active river barges scale with Rice Port Recovery
    const ports = this.snapshot.meters.ports;
    const activeBarges = ports >= 68 ? 3 : ports >= 40 ? 2 : 1;
    for (let i = 0; i < this.barges.length; i++) {
      this.barges[i].sprite.setVisible(i < activeBarges);
    }
  }

  private drawSealRing(visual: SealVisual): void {
    visual.ring.clear();
    const radius = visual.baseScale * 136;
    const focused = this.snapshot.focusedSeal === visual.id;

    if (visual.id === 'foreign') {
      visual.ring.lineStyle(focused ? 4 : 2.5, 0xe85a50, focused ? 0.95 : 0.65);
      visual.ring.strokeCircle(0, 0, radius + (focused ? 6 : 2));
      return;
    }

    const del = this.snapshot.delegations[visual.id as DelegationId];
    const ratio = Phaser.Math.Clamp(del.trust / 100, 0.05, 1);
    const arcColor = del.trust >= 60 ? 0x3ad191 : del.trust >= 40 ? 0xe8b44c : 0xe0564f;

    // Subtle dark backing ring
    visual.ring.lineStyle(4, 0x1a0e06, 0.7);
    visual.ring.strokeCircle(0, 0, radius + 3);

    // Trust progress arc
    visual.ring.lineStyle(4, arcColor, 0.92);
    visual.ring.beginPath();
    visual.ring.arc(0, 0, radius + 3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio, false);
    visual.ring.strokePath();

    if (focused) {
      visual.ring.lineStyle(2.5, 0xfff0b5, 0.95);
      visual.ring.strokeCircle(0, 0, radius + 10);
    }
  }

  private playStampCelebration(outcome: RoundOutcome): void {
    const targetIds: DelegationId[] = ['upland', 'delta', 'maritime'];
    for (const id of targetIds) {
      const visual = this.seals[id];
      if (!visual) continue;
      const delta = outcome.clause.delegationDelta[id] ?? 0;

      // Tactile wax stamp bounce
      this.tweens.add({
        targets: visual.sprite,
        scale: visual.baseScale * (delta >= 0 ? 1.18 : 0.92),
        duration: 130,
        yoyo: true,
        ease: 'Back.easeOut',
      });

      if (delta !== 0) {
        const sign = delta > 0 ? '+' : '';
        const color = delta > 0 ? '#9bf2ca' : '#ff9c94';
        const floatText = this.add
          .text(visual.container.x, visual.container.y - 28, `${sign}${delta} Trust`, {
            fontFamily: 'Spectral, Georgia, serif',
            fontSize: '15px',
            fontStyle: 'bold',
            color,
            stroke: '#1a0d06',
            strokeThickness: 4,
          })
          .setOrigin(0.5)
          .setDepth(12);

        this.tweens.add({
          targets: floatText,
          y: floatText.y - 34,
          alpha: 0,
          duration: 1150,
          ease: 'Cubic.easeOut',
          onComplete: () => floatText.destroy(),
        });
      }
    }

    // Gold/emerald spark burst at delta center
    const deltaSeal = this.seals.delta?.container;
    if (deltaSeal && this.textures.exists('gold_spark')) {
      const emitter = this.add
        .particles(deltaSeal.x, deltaSeal.y, 'gold_spark', {
          speed: { min: 45, max: 140 },
          scale: { start: 1.1, end: 0 },
          alpha: { start: 0.95, end: 0 },
          lifespan: 650,
          quantity: 18,
          blendMode: 'ADD',
          emitting: false,
        })
        .setDepth(11);
      emitter.explode(18);
      this.time.delayedCall(750, () => emitter.destroy());
    }
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.pulseTime += dt;

    // Warm animated lantern light flicker at top corners of the parchment
    const flicker = 0.55 + Math.sin(this.pulseTime * 2.4) * 0.08 + Math.sin(this.pulseTime * 5.1) * 0.04;
    const glowSize = Math.min(this.mapW, this.mapH) * 0.65;
    this.lanternLeft
      .setPosition(this.mapLeft + this.mapW * 0.05, this.mapTop + this.mapH * 0.07)
      .setDisplaySize(glowSize, glowSize)
      .setAlpha(flicker);
    this.lanternRight
      .setPosition(this.mapLeft + this.mapW * 0.95, this.mapTop + this.mapH * 0.07)
      .setDisplaySize(glowSize, glowSize)
      .setAlpha(flicker * 0.96);

    // Strike warning pulse over river delta if strike is active
    this.strikeGlow.clear();
    if (this.snapshot?.strikeActive && this.seals.delta) {
      const pulse = 0.22 + 0.16 * Math.sin(this.pulseTime * 5.2);
      const cx = this.seals.delta.container.x;
      const cy = this.seals.delta.container.y;
      this.strikeGlow.fillStyle(0xd93829, pulse);
      this.strikeGlow.fillCircle(cx, cy, this.seals.delta.baseScale * 220);
    }

    // Animate drifting river rice barges (pause during dockworkers' strike!)
    const speedFactor = this.snapshot?.strikeActive ? 0.06 : 0.65 + (this.snapshot?.meters.ports ?? 50) / 100;
    for (const b of this.barges) {
      if (!b.sprite.visible) continue;
      b.progress = (b.progress + b.speed * speedFactor * dt) % 1;
      const segCount = b.path.length - 1;
      const scaled = b.progress * segCount;
      const idx = Math.min(segCount - 1, Math.floor(scaled));
      const localT = scaled - idx;
      const p0 = b.path[idx];
      const p1 = b.path[idx + 1];

      const u = Phaser.Math.Linear(p0.u, p1.u, localT);
      const v = Phaser.Math.Linear(p0.v, p1.v, localT);
      const x = this.mapLeft + u * this.mapW;
      const y = this.mapTop + v * this.mapH;
      const angle = Math.atan2((p1.v - p0.v) * this.mapH, (p1.u - p0.u) * this.mapW);

      b.sprite.setPosition(x, y).setRotation(angle);
    }
  }
}

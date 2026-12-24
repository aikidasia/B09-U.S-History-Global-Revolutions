import Phaser from 'phaser';
import { SETTLEMENT_POS, WARD_CONFIGS } from '../data';
import { Simulation } from '../simulation';
import { FloatingFeedback, GameSnapshot, WardState } from '../types';

const BG_W = 2048;
const BG_H = 1024;

interface WardVisual {
  id: string;
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Graphics;
  alertGlow: Phaser.GameObjects.Image;
  labelBg: Phaser.GameObjects.Graphics;
  labelText: Phaser.GameObjects.Text;
  statusDot: Phaser.GameObjects.Arc;
  worldX: number;
  worldY: number;
}

export class NeighborhoodScene extends Phaser.Scene {
  private sim!: Simulation;
  private bgImage!: Phaser.GameObjects.Image;
  private houseSprite!: Phaser.GameObjects.Image;
  private houseGlow!: Phaser.GameObjects.Image;
  private streetcar!: Phaser.GameObjects.Image;
  private streetcarLight!: Phaser.GameObjects.Image;
  private streetcarDir = 1;
  private streetcarPause = 0;

  private wardVisuals = new Map<string, WardVisual>();
  private lampGlows: Phaser.GameObjects.Image[] = [];
  private smokePuffs: Array<{ sprite: Phaser.GameObjects.Arc; vx: number; vy: number; life: number; maxLife: number }> = [];
  private smokeTimer = 0;
  private pulseTime = 0;

  private boundOnState?: (snap: GameSnapshot) => void;
  private boundOnFeedback?: (fb: FloatingFeedback) => void;
  private boundOnResize?: () => void;

  constructor() {
    super({ key: 'NeighborhoodScene' });
  }

  public setSimulation(sim: Simulation): void {
    this.sim = sim;
  }

  public preload(): void {
    this.load.image('neighborhood_bg', 'assets/backgrounds/neighborhood_bg.png');
    this.load.image('settlement_house', 'assets/sprites/settlement_house.png');
    this.load.image('tenement_a', 'assets/sprites/tenement_a.png');
    this.load.image('tenement_b', 'assets/sprites/tenement_b.png');
    this.load.image('tenement_c', 'assets/sprites/tenement_c.png');
    this.load.image('streetcar', 'assets/sprites/streetcar.png');
    this.load.image('service_badge', 'assets/sprites/service_badge.png');
  }

  public create(): void {
    this.wardVisuals.clear();
    this.lampGlows = [];
    this.smokePuffs = [];
    this.pulseTime = 0;
    this.streetcarDir = 1;
    this.streetcarPause = 0;

    // 1. Background 1900s Neighborhood Map
    this.bgImage = this.add.image(BG_W / 2, BG_H / 2, 'neighborhood_bg').setDepth(0);

    // Create soft radial glow texture once (persists across restarts)
    if (!this.textures.exists('soft_glow')) {
      const tex = this.textures.createCanvas('soft_glow', 128, 128);
      if (tex) {
        const ctx = tex.getContext();
        const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
        grad.addColorStop(0, 'rgba(255, 240, 200, 1)');
        grad.addColorStop(0.45, 'rgba(255, 205, 110, 0.42)');
        grad.addColorStop(1, 'rgba(255, 190, 90, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 128, 128);
        tex.refresh();
      }
    }

    // 2. Warm Gaslamp Halos along the cobblestone streets
    const lampCoords: Array<[number, number]> = [
      [0.305, 0.56],
      [0.435, 0.57],
      [0.575, 0.57],
      [0.73, 0.57],
      [0.105, 0.78],
      [0.92, 0.78],
    ];
    for (const [nx, ny] of lampCoords) {
      const glow = this.add
        .image(nx * BG_W, ny * BG_H, 'soft_glow')
        .setScale(1.1)
        .setAlpha(0.32)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(2);
      this.lampGlows.push(glow);
    }

    // 3. Central Hearth & Ward Settlement House
    const hx = SETTLEMENT_POS.mapX * BG_W;
    const hy = SETTLEMENT_POS.mapY * BG_H;

    this.houseGlow = this.add
      .image(hx, hy - 26, 'soft_glow')
      .setScale(2.8)
      .setAlpha(0.35)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setDepth(4);

    this.houseSprite = this.add
      .image(hx, hy, 'settlement_house')
      .setOrigin(0.5, 0.86)
      .setScale(SETTLEMENT_POS.scale)
      .setDepth(10)
      .setInteractive({ useHandCursor: true });

    // Diegetic brass plaque under Settlement House
    const plaque = this.add.graphics().setDepth(12);
    plaque.fillStyle(0x231b15, 0.88);
    plaque.lineStyle(2, 0xe0ad4f, 1);
    plaque.fillRoundedRect(hx - 108, hy + 6, 216, 30, 7);
    plaque.strokeRoundedRect(hx - 108, hy + 6, 216, 30, 7);

    this.add
      .text(hx, hy + 21, 'Hearth & Ward House', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#f8eed8',
      })
      .setOrigin(0.5, 0.5)
      .setDepth(13);

    this.houseSprite.on('pointerdown', () => {
      this.tweens.add({
        targets: this.houseSprite,
        scaleX: SETTLEMENT_POS.scale * 1.04,
        scaleY: SETTLEMENT_POS.scale * 1.04,
        duration: 90,
        yoyo: true,
      });
    });

    // 4. Five Interactive Tenement Wards
    for (const cfg of WARD_CONFIGS) {
      const wx = cfg.mapX * BG_W;
      const wy = cfg.mapY * BG_H;
      const container = this.add.container(wx, wy).setDepth(Math.round(wy / 10));

      const ring = this.add.graphics();
      const alertGlow = this.add
        .image(0, -56, 'soft_glow')
        .setScale(2.1)
        .setTint(0xe04242)
        .setAlpha(0)
        .setBlendMode(Phaser.BlendModes.ADD);

      const sprite = this.add
        .image(0, 0, cfg.spriteKey)
        .setOrigin(0.5, 0.86)
        .setScale(cfg.scale)
        .setInteractive({ useHandCursor: true });

      const labelBg = this.add.graphics();
      labelBg.fillStyle(0x231b15, 0.86);
      labelBg.lineStyle(1.5, 0xc89643, 0.95);
      labelBg.fillRoundedRect(-86, 4, 172, 28, 6);
      labelBg.strokeRoundedRect(-86, 4, 172, 28, 6);

      const statusDot = this.add.circle(-72, 18, 6, 0x3b7d6f, 1);

      const labelText = this.add
        .text(8, 18, cfg.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '16px',
          fontStyle: 'bold',
          color: '#faf1dd',
        })
        .setOrigin(0.5, 0.5);

      container.add([ring, alertGlow, sprite, labelBg, statusDot, labelText]);

      sprite.on('pointerdown', () => {
        if (this.sim) {
          this.sim.selectWard(cfg.id);
        }
        this.tweens.add({
          targets: sprite,
          scaleX: cfg.scale * 1.05,
          scaleY: cfg.scale * 1.05,
          duration: 90,
          yoyo: true,
        });
      });

      this.wardVisuals.set(cfg.id, {
        id: cfg.id,
        container,
        sprite,
        ring,
        alertGlow,
        labelBg,
        labelText,
        statusDot,
        worldX: wx,
        worldY: wy,
      });
    }

    // 5. Animated 1900s Streetcar gliding along the horizontal tram tracks
    const trackY = BG_H * 0.685;
    this.streetcarLight = this.add
      .image(260, trackY - 12, 'soft_glow')
      .setScale(1.1)
      .setAlpha(0.45)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setDepth(84);

    this.streetcar = this.add
      .image(200, trackY, 'streetcar')
      .setOrigin(0.5, 0.82)
      .setScale(0.52)
      .setDepth(85);

    // 6. Responsive Camera Framing
    this.fitCamera();
    this.boundOnResize = () => this.fitCamera();
    this.scale.on('resize', this.boundOnResize);

    // 7. Bind Simulation Events
    if (this.sim) {
      this.boundOnState = (snap) => this.syncFromState(snap);
      this.boundOnFeedback = (fb) => this.spawnFloatingFeedback(fb);
      this.sim.on('state', this.boundOnState);
      this.sim.on('feedback', this.boundOnFeedback);
      this.syncFromState(this.sim.getSnapshot());
    }

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      if (this.boundOnResize) {
        this.scale.off('resize', this.boundOnResize);
      }
      if (this.sim && this.boundOnState) {
        this.sim.off('state', this.boundOnState);
      }
      if (this.sim && this.boundOnFeedback) {
        this.sim.off('feedback', this.boundOnFeedback);
      }
    });
  }

  private fitCamera(): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const vw = this.scale.width || window.innerWidth;
    const vh = this.scale.height || window.innerHeight;
    const zoom = Math.max(vw / BG_W, vh / BG_H);
    cam.setZoom(zoom);
    cam.centerOn(BG_W / 2, BG_H * 0.51);
  }

  private syncFromState(snap: GameSnapshot): void {
    // Highlight selected ward and update outbreak/health indicators
    for (const ward of snap.wards) {
      const vis = this.wardVisuals.get(ward.id);
      if (!vis) continue;
      this.updateWardVisual(vis, ward, ward.id === snap.selectedWardId);
    }

    // Settlement house warm lantern glow intensifies when rooms are active
    const activeRooms = snap.rooms.filter((r) => r.mode !== 'idle').length;
    const hasRecovery = snap.recoveryWardsCount > 0;
    this.houseGlow.setTint(hasRecovery ? 0xe05848 : 0xffd078);
    this.houseGlow.setAlpha(0.24 + activeRooms * 0.08);
  }

  private updateWardVisual(vis: WardVisual, ward: WardState, isSelected: boolean): void {
    vis.ring.clear();
    if (isSelected) {
      vis.ring.lineStyle(5, 0xf2c45a, 0.95);
      vis.ring.strokeEllipse(0, 6, 152, 54);
      vis.ring.fillStyle(0xf2c45a, 0.16);
      vis.ring.fillEllipse(0, 6, 152, 54);
    }

    if (ward.hasOutbreak) {
      vis.statusDot.setFillStyle(0xd93636, 1);
      vis.sprite.setTint(0xffb5b5);
    } else if (ward.outbreakRisk >= 60) {
      vis.statusDot.setFillStyle(0xe09f3e, 1);
      vis.sprite.clearTint();
    } else {
      vis.statusDot.setFillStyle(0x3b8c75, 1);
      vis.sprite.clearTint();
    }
  }

  private spawnFloatingFeedback(fb: FloatingFeedback): void {
    let x = SETTLEMENT_POS.mapX * BG_W;
    let y = SETTLEMENT_POS.mapY * BG_H - 120;

    if (fb.targetId !== 'house') {
      const vis = this.wardVisuals.get(fb.targetId);
      if (vis) {
        x = vis.worldX;
        y = vis.worldY - 125;
      }
    }

    const txt = this.add
      .text(x, y, fb.text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '24px',
        fontStyle: 'bold',
        color: '#fff8e8',
        stroke: fb.color,
        strokeThickness: 6,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(120);

    this.tweens.add({
      targets: txt,
      y: y - 58,
      alpha: 0,
      duration: 1500,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.pulseTime += dt;

    // Advance simulation smoothly
    if (this.sim) {
      this.sim.step(dt);
    }

    // Animate 1900s Streetcar back and forth on the tracks
    if (this.streetcarPause > 0) {
      this.streetcarPause -= dt;
    } else {
      const speedPx = 115;
      this.streetcar.x += this.streetcarDir * speedPx * dt;
      this.streetcar.y = BG_H * 0.685 + Math.sin(this.pulseTime * 9) * 1.1;
      this.streetcar.setFlipX(this.streetcarDir < 0);

      this.streetcarLight.x = this.streetcar.x + this.streetcarDir * 68;
      this.streetcarLight.y = this.streetcar.y - 24;

      if (this.streetcar.x > BG_W + 140) {
        this.streetcarDir = -1;
        this.streetcarPause = 1.6;
      } else if (this.streetcar.x < -140) {
        this.streetcarDir = 1;
        this.streetcarPause = 1.6;
      }
    }

    // Flicker gaslamp halos softly
    for (let i = 0; i < this.lampGlows.length; i++) {
      const g = this.lampGlows[i];
      g.setAlpha(0.16 + Math.sin(this.pulseTime * 3.1 + i * 1.4) * 0.05);
    }

    // Pulse crimson aura on wards experiencing active outbreaks
    if (this.sim) {
      const snap = this.sim.getSnapshot();
      for (const ward of snap.wards) {
        const vis = this.wardVisuals.get(ward.id);
        if (!vis) continue;
        if (ward.hasOutbreak) {
          vis.alertGlow.setAlpha(0.24 + Math.sin(this.pulseTime * 5.2) * 0.14);
        } else {
          vis.alertGlow.setAlpha(0);
        }
      }
    }

    // Gentle chimney smoke wisps rising over the neighborhood
    this.smokeTimer -= dt;
    if (this.smokeTimer <= 0 && this.smokePuffs.length < 18) {
      this.smokeTimer = 0.65;
      const w = WARD_CONFIGS[Math.floor(this.pulseTime * 7) % WARD_CONFIGS.length];
      const puff = this.add
        .circle(w.mapX * BG_W + 10, w.mapY * BG_H - 155, 8, 0xe8dfd0, 0.28)
        .setDepth(90);
      this.smokePuffs.push({
        sprite: puff,
        vx: 14,
        vy: -22,
        life: 0,
        maxLife: 3.4,
      });
    }

    for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
      const p = this.smokePuffs[i];
      p.life += dt;
      p.sprite.x += p.vx * dt;
      p.sprite.y += p.vy * dt;
      const t = p.life / p.maxLife;
      p.sprite.setScale(1 + t * 2.1);
      p.sprite.setAlpha(Math.max(0, 0.26 * (1 - t)));
      if (p.life >= p.maxLife) {
        p.sprite.destroy();
        this.smokePuffs.splice(i, 1);
      }
    }
  }
}

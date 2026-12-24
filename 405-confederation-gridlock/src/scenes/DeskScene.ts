import Phaser from 'phaser';
import type { ConfederationSim } from '../game/simulation';

export class DeskScene extends Phaser.Scene {
  private sim!: ConfederationSim;
  private deskBg?: Phaser.GameObjects.Image;
  private clerkSprite?: Phaser.GameObjects.Image;
  private scalesSprite?: Phaser.GameObjects.Image;
  private chestSprite?: Phaser.GameObjects.Image;
  private sealSprite?: Phaser.GameObjects.Image;
  private candleGlow?: Phaser.GameObjects.Graphics;
  private dustParticles: Array<{
    dot: Phaser.GameObjects.Arc;
    vx: number;
    vy: number;
    phase: number;
  }> = [];

  private targetScaleAngle = 0;
  private elapsed = 0;
  private boundOnResize?: (gameSize: Phaser.Structs.Size) => void;
  private unsubSimListeners: Array<() => void> = [];

  constructor(sim?: ConfederationSim) {
    super({ key: 'DeskScene' });
    if (sim) this.sim = sim;
  }

  public init(data?: { sim?: ConfederationSim }): void {
    if (data?.sim) {
      this.sim = data.sim;
    }
    this.dustParticles = [];
    this.unsubSimListeners = [];
    this.elapsed = 0;
    this.targetScaleAngle = 0;
  }

  public preload(): void {
    this.load.image('desk_parchment', 'assets/backgrounds/desk_parchment.png');
    this.load.image('clerk', 'assets/sprites/clerk.png');
    this.load.image('brass_scales', 'assets/sprites/brass_scales.png');
    this.load.image('currency_chest', 'assets/sprites/currency_chest.png');
    this.load.image('wax_seal', 'assets/sprites/wax_seal.png');
  }

  public create(): void {
    this.deskBg = this.add.image(0, 0, 'desk_parchment').setOrigin(0.5, 0.5);

    // Subtle warm candlelight corner glow
    this.candleGlow = this.add.graphics();
    this.candleGlow.setDepth(2);

    // Desk centerpiece sprites
    this.clerkSprite = this.add.image(0, 0, 'clerk').setOrigin(0.5, 0.5).setDepth(4);
    this.scalesSprite = this.add.image(0, 0, 'brass_scales').setOrigin(0.5, 0.5).setDepth(4);
    this.chestSprite = this.add.image(0, 0, 'currency_chest').setOrigin(0.5, 0.5).setDepth(4);
    this.sealSprite = this.add
      .image(0, 0, 'wax_seal')
      .setOrigin(0.5, 0.5)
      .setDepth(6)
      .setAlpha(0);

    // Floating warm dust motes over the desk
    for (let i = 0; i < 18; i++) {
      const dot = this.add
        .circle(
          Phaser.Math.Between(0, this.scale.width),
          Phaser.Math.Between(0, this.scale.height),
          Phaser.Math.FloatBetween(1.2, 2.8),
          0xf7dca0,
          Phaser.Math.FloatBetween(0.12, 0.32)
        )
        .setDepth(5);
      this.dustParticles.push({
        dot,
        vx: Phaser.Math.FloatBetween(-6, 6),
        vy: Phaser.Math.FloatBetween(-10, -3),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }

    this.layoutScene(this.scale.width, this.scale.height);

    this.boundOnResize = (gameSize: Phaser.Structs.Size) => {
      this.layoutScene(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.boundOnResize);

    // Connect simulation events to juicy canvas animations
    const onState = () => this.syncBalanceAngle();
    const onReq = (p: { specieCount: number; paperCount: number; refusedCount: number }) => {
      this.pulseProp(this.chestSprite, 1.14);
      this.spawnBurst(
        this.chestSprite?.x ?? this.scale.width * 0.5,
        this.chestSprite?.y ?? this.scale.height * 0.5,
        p.refusedCount >= 3 ? 0x9b2222 : 0xe0bd72,
        14
      );
      if (p.refusedCount > 0) this.stampWaxSeal();
    };
    const onVote = (p: { passed: boolean }) => {
      this.pulseProp(this.scalesSprite, 1.12);
      if (p.passed) {
        this.spawnBurst(this.scale.width * 0.5, this.scale.height * 0.45, 0x3b8048, 18);
      } else {
        this.stampWaxSeal();
        this.cameras.main.shake(180, 0.004);
      }
    };
    const onAction = (p: { positive: boolean }) => {
      this.pulseProp(this.clerkSprite, 1.08);
      this.spawnBurst(
        this.clerkSprite?.x ?? this.scale.width * 0.4,
        this.clerkSprite?.y ?? this.scale.height * 0.46,
        p.positive ? 0xd9b05b : 0x9b2222,
        10
      );
    };
    const onQtr = (p: { unrestSpike: boolean }) => {
      this.syncBalanceAngle();
      if (p.unrestSpike) {
        this.cameras.main.shake(240, 0.006);
        this.stampWaxSeal();
      }
    };

    this.sim.events.on('stateChanged', onState);
    this.sim.events.on('fxRequisition', onReq);
    this.sim.events.on('fxBillVote', onVote);
    this.sim.events.on('fxAction', onAction);
    this.sim.events.on('fxQuarterAdvance', onQtr);

    this.unsubSimListeners.push(
      () => this.sim.events.off('stateChanged', onState),
      () => this.sim.events.off('fxRequisition', onReq),
      () => this.sim.events.off('fxBillVote', onVote),
      () => this.sim.events.off('fxAction', onAction),
      () => this.sim.events.off('fxQuarterAdvance', onQtr)
    );

    this.events.once('shutdown', () => {
      if (this.boundOnResize) {
        this.scale.off('resize', this.boundOnResize);
      }
      for (const unsub of this.unsubSimListeners) unsub();
      this.unsubSimListeners = [];
    });

    this.syncBalanceAngle();
  }

  private layoutScene(width: number, height: number): void {
    const cx = width * 0.5;
    const cy = height * 0.5;

    if (this.deskBg) {
      this.deskBg.setPosition(cx, cy);
      const scaleX = width / this.deskBg.width;
      const scaleY = height / this.deskBg.height;
      this.deskBg.setScale(Math.max(scaleX, scaleY));
    }

    // Center-stage desk props framed cleanly between left/right state columns and top/bottom HUD
    const centerY = height * 0.47;
    const propUnit = Math.min(width * 0.14, height * 0.24, 155);
    const spread = Math.min(width * 0.14, 150);

    if (this.clerkSprite) {
      this.clerkSprite.setPosition(cx - spread, centerY);
      this.clerkSprite.setScale(propUnit / 512);
    }

    if (this.scalesSprite) {
      this.scalesSprite.setPosition(cx, centerY + 4);
      this.scalesSprite.setScale((propUnit * 1.08) / 512);
    }

    if (this.chestSprite) {
      this.chestSprite.setPosition(cx + spread, centerY + 6);
      this.chestSprite.setScale(propUnit / 512);
    }

    if (this.sealSprite) {
      this.sealSprite.setPosition(cx, centerY);
      this.sealSprite.setScale((propUnit * 0.65) / 256);
    }

    this.drawCandleGlow(width, height, 0.14);
  }

  private drawCandleGlow(width: number, height: number, alpha: number): void {
    if (!this.candleGlow) return;
    this.candleGlow.clear();
    this.candleGlow.fillStyle(0xffc978, alpha);
    this.candleGlow.fillCircle(width * 0.5, height * 0.45, Math.max(width, height) * 0.34);
  }

  private syncBalanceAngle(): void {
    const s = this.sim.state;
    // Tilt brass scales toward distress as debt/unrest/gridlock rise
    const distress = (s.gridlock + s.frontierUnrest) / 200; // 0..1
    const relief = Math.min(1, s.treasury / 14);
    this.targetScaleAngle = Phaser.Math.Clamp((distress - relief * 0.45) * 16, -10, 14);
  }

  private pulseProp(sprite: Phaser.GameObjects.Image | undefined, factor: number): void {
    if (!sprite) return;
    const baseScale = sprite.scaleX;
    this.tweens.killTweensOf(sprite);
    this.tweens.add({
      targets: sprite,
      scaleX: baseScale * factor,
      scaleY: baseScale * factor,
      duration: 140,
      yoyo: true,
      ease: 'Quad.easeOut',
    });
  }

  private stampWaxSeal(): void {
    if (!this.sealSprite) return;
    const baseScale = Math.min(this.scale.width * 0.14, this.scale.height * 0.24, 155) * 0.65 / 256;
    this.tweens.killTweensOf(this.sealSprite);
    this.sealSprite.setAlpha(0.95).setScale(baseScale * 1.45).setAngle(Phaser.Math.Between(-14, 14));
    this.tweens.add({
      targets: this.sealSprite,
      scaleX: baseScale,
      scaleY: baseScale,
      duration: 160,
      ease: 'Back.easeOut',
      onComplete: () => {
        if (!this.sealSprite) return;
        this.tweens.add({
          targets: this.sealSprite,
          alpha: 0,
          delay: 480,
          duration: 380,
          ease: 'Sine.easeIn',
        });
      },
    });
  }

  private spawnBurst(x: number, y: number, color: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const p = this.add.circle(x, y, Phaser.Math.Between(3, 6), color, 0.9).setDepth(7);
      const angle = (Math.PI * 2 * i) / count + Phaser.Math.FloatBetween(-0.2, 0.2);
      const dist = Phaser.Math.FloatBetween(36, 92);
      this.tweens.add({
        targets: p,
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist,
        alpha: 0,
        scale: 0.25,
        duration: Phaser.Math.Between(420, 680),
        ease: 'Cubic.easeOut',
        onComplete: () => p.destroy(),
      });
    }
  }

  public update(_time: number, delta: number): void {
    const dt = delta / 1000;
    this.elapsed += dt;

    // Gentle weary breathing sway on the clerk
    if (this.clerkSprite) {
      this.clerkSprite.angle = Math.sin(this.elapsed * 1.3) * 1.4;
    }

    // Smoothly lerp brass scales tilt + subtle sway
    if (this.scalesSprite) {
      const sway = Math.sin(this.elapsed * 1.9) * 1.2;
      this.scalesSprite.angle = Phaser.Math.Linear(
        this.scalesSprite.angle,
        this.targetScaleAngle + sway,
        Math.min(1, dt * 4)
      );
    }

    // Subtle candlelight flicker
    if (Math.floor(this.elapsed * 8) !== Math.floor((this.elapsed - dt) * 8)) {
      const flicker = 0.11 + Math.sin(this.elapsed * 5.3) * 0.02 + Math.cos(this.elapsed * 11.7) * 0.01;
      this.drawCandleGlow(this.scale.width, this.scale.height, flicker);
    }

    // Drift dust motes
    for (const m of this.dustParticles) {
      m.dot.x += (m.vx + Math.sin(this.elapsed + m.phase) * 4) * dt;
      m.dot.y += m.vy * dt;
      if (m.dot.y < -10) {
        m.dot.y = this.scale.height + 10;
        m.dot.x = Phaser.Math.Between(0, this.scale.width);
      }
      if (m.dot.x < -10) m.dot.x = this.scale.width + 10;
      if (m.dot.x > this.scale.width + 10) m.dot.x = -10;
    }
  }
}

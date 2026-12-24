import Phaser from 'phaser';
import { RatificationEngine } from './engine';
import { PublishResult } from './types';

export function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as unknown as { renderNodes?: { getNode?: (k: string) => Record<string, unknown> } })
    ?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite') as
    | { _renderOptions?: { wrapFrame: boolean } }
    | undefined;
  const texturer = nodes?.getNode?.('TexturerTileSprite') as
    | {
        _hwRepeatPatched?: boolean;
        run: (ctx: unknown, go: { isCropped?: boolean }, el: unknown) => void;
        frame?: {
          source?: { glTexture?: { wrapS: number; wrapT: number } };
          u0: number;
          v0: number;
          u1: number;
          v1: number;
        };
        uvMatrix?: { quad: number[] };
      }
    | undefined;
  if (!submitter || !texturer || texturer._hwRepeatPatched) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (ctx: unknown, go: { isCropped?: boolean }, el: unknown) {
    origRun.call(this, ctx, go, el);
    const f = this.frame;
    const glTex = f?.source?.glTexture;
    const hwRepeat =
      !go.isCropped &&
      glTex?.wrapS === Phaser.Textures.WrapMode.REPEAT &&
      glTex?.wrapT === Phaser.Textures.WrapMode.REPEAT &&
      f?.u0 === 0 &&
      f?.v0 === 1 &&
      f?.u1 === 1 &&
      f?.v1 === 0;
    if (submitter._renderOptions) {
      submitter._renderOptions.wrapFrame = !hwRepeat;
    }
    if (hwRepeat && this.uvMatrix?.quad) {
      const q = this.uvMatrix.quad;
      q[1] = 1 - q[1];
      q[3] = 1 - q[3];
      q[5] = 1 - q[5];
      q[7] = 1 - q[7];
    }
  };
}

export class CounterScene extends Phaser.Scene {
  private engine: RatificationEngine;
  private woodBg?: Phaser.GameObjects.TileSprite;
  private vignette?: Phaser.GameObjects.Graphics;
  private candleGlow?: Phaser.GameObjects.Arc;
  private inkwell?: Phaser.GameObjects.Image;
  private typeTray?: Phaser.GameObjects.Image;
  private gavel?: Phaser.GameObjects.Image;
  private courierPouch?: Phaser.GameObjects.Image;
  private pressStamp?: Phaser.GameObjects.Image;
  private waxSeal?: Phaser.GameObjects.Image;
  private dustMotes: { obj: Phaser.GameObjects.Arc; vx: number; vy: number; phase: number }[] = [];
  private pressRestPos = { x: 0, y: 0 };
  private waxRestPos = { x: 0, y: 0 };
  private pressBedPos = { x: 0, y: 0 };
  private onResizeBound?: (gameSize: Phaser.Structs.Size) => void;
  private unsubscribers: (() => void)[] = [];
  private simTime = 0;

  constructor(engine: RatificationEngine) {
    super({ key: 'CounterScene' });
    this.engine = engine;
  }

  public preload(): void {
    this.load.image('counter_wood', 'assets/backgrounds/counter_wood.png');
    this.load.image('inkwell_quill', 'assets/sprites/inkwell_quill.png');
    this.load.image('press_stamp', 'assets/sprites/press_stamp.png');
    this.load.image('wax_seal', 'assets/sprites/wax_seal.png');
    this.load.image('type_tray', 'assets/sprites/type_tray.png');
    this.load.image('gavel', 'assets/sprites/gavel.png');
    this.load.image('courier_pouch', 'assets/sprites/courier_pouch.png');
  }

  public create(): void {
    this.dustMotes = [];
    this.unsubscribers = [];

    const w = this.scale.width;
    const h = this.scale.height;

    // Seamless wooden counter surface
    this.woodBg = this.add.tileSprite(w / 2, h / 2, w, h, 'counter_wood');
    this.woodBg.setOrigin(0.5, 0.5);
    this.woodBg.setDepth(0);

    // Subtle warm candlelight pool in upper-left/center
    this.candleGlow = this.add.circle(w * 0.45, h * 0.32, Math.max(w, h) * 0.48, 0xffd28a, 0.08);
    this.candleGlow.setBlendMode(Phaser.BlendModes.ADD);
    this.candleGlow.setDepth(1);

    // Edge vignette for cozy candlelit printshop depth
    this.vignette = this.add.graphics();
    this.vignette.setDepth(2);

    // Tactile top-down wooden counter props
    this.inkwell = this.add.image(0, 0, 'inkwell_quill').setDepth(4).setAlpha(0.95);
    this.typeTray = this.add.image(0, 0, 'type_tray').setDepth(4).setAlpha(0.95);
    this.gavel = this.add.image(0, 0, 'gavel').setDepth(4).setAlpha(0.92);
    this.courierPouch = this.add.image(0, 0, 'courier_pouch').setDepth(4).setAlpha(0.92);
    this.waxSeal = this.add.image(0, 0, 'wax_seal').setDepth(6).setAlpha(0.96);
    this.pressStamp = this.add.image(0, 0, 'press_stamp').setDepth(8).setAlpha(0.98);

    // Floating warm parchment dust motes
    for (let i = 0; i < 18; i++) {
      const mote = this.add.circle(
        Phaser.Math.Between(0, Math.max(1, Math.floor(w))),
        Phaser.Math.Between(0, Math.max(1, Math.floor(h))),
        Phaser.Math.FloatBetween(1.2, 2.8),
        0xf7e3b5,
        Phaser.Math.FloatBetween(0.12, 0.34)
      );
      mote.setDepth(3);
      this.dustMotes.push({
        obj: mote,
        vx: Phaser.Math.FloatBetween(-6, 8),
        vy: Phaser.Math.FloatBetween(-9, -3),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2)
      });
    }

    // Create simple 8x8 soft dot texture for particles (guard against texture reuse on restart)
    if (!this.textures.exists('ink_drop')) {
      const gfx = this.make.graphics({ x: 0, y: 0 });
      gfx.fillStyle(0xffffff, 1);
      gfx.fillCircle(6, 6, 5);
      gfx.generateTexture('ink_drop', 12, 12);
      gfx.destroy();
    }

    this.layoutProps(w, h);

    this.onResizeBound = (gameSize: Phaser.Structs.Size) => {
      this.layoutProps(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.onResizeBound);

    // Bind engine visual feedback events
    const onPublished = (result: PublishResult) => this.animatePressSlam(result);
    const onWax = (attached: boolean) => this.animateWaxSeal(attached);
    const onRatified = () => this.animateGavelCelebration();
    const onBacklash = () => this.animateBacklashShake();
    const onCourier = () => this.animateCourierArrival();

    this.engine.on('published', onPublished);
    this.engine.on('wax_toggled', onWax);
    this.engine.on('state_ratified', onRatified);
    this.engine.on('backlash', onBacklash);
    this.engine.on('courier_dispatched', onCourier);

    this.unsubscribers.push(
      () => this.engine.off('published', onPublished),
      () => this.engine.off('wax_toggled', onWax),
      () => this.engine.off('state_ratified', onRatified),
      () => this.engine.off('backlash', onBacklash),
      () => this.engine.off('courier_dispatched', onCourier)
    );

    this.events.once('shutdown', () => {
      if (this.onResizeBound) {
        this.scale.off('resize', this.onResizeBound);
      }
      this.unsubscribers.forEach((fn) => fn());
      this.unsubscribers = [];
    });
  }

  private layoutProps(w: number, h: number): void {
    if (this.woodBg) {
      this.woodBg.setPosition(w / 2, h / 2);
      this.woodBg.setSize(w, h);
    }

    if (this.candleGlow) {
      this.candleGlow.setPosition(w * 0.48, h * 0.34);
      this.candleGlow.setRadius(Math.max(w, h) * 0.45);
    }

    if (this.vignette) {
      this.vignette.clear();
      this.vignette.fillStyle(0x160c05, 0.36);
      this.vignette.fillRect(0, 0, w, Math.max(24, h * 0.06));
      this.vignette.fillRect(0, h - Math.max(24, h * 0.06), w, Math.max(24, h * 0.06));
      this.vignette.fillRect(0, 0, Math.max(20, w * 0.04), h);
      this.vignette.fillRect(w - Math.max(20, w * 0.04), 0, Math.max(20, w * 0.04), h);
    }

    const compact = h < 500 || w < 860;
    const propScale = compact ? 0.28 : 0.44;

    this.pressBedPos = { x: w * 0.67, y: h * 0.46 };

    // Position props neatly in the outer tabletop margins so they frame the workspace
    if (this.gavel) {
      this.gavel.setPosition(w * 0.055, h * 0.24).setScale(propScale * 0.92).setAngle(-18);
    }
    if (this.inkwell) {
      this.inkwell.setPosition(w * 0.055, h * 0.54).setScale(propScale * 0.95).setAngle(8);
    }
    if (this.typeTray) {
      this.typeTray.setPosition(w * 0.945, h * 0.23).setScale(propScale * 0.72).setAngle(90);
    }
    if (this.courierPouch) {
      this.courierPouch.setPosition(w * 0.945, h * 0.56).setScale(propScale * 0.88).setAngle(-12);
    }

    this.pressRestPos = { x: w * 0.935, y: h * 0.41 };
    if (this.pressStamp) {
      this.pressStamp.setPosition(this.pressRestPos.x, this.pressRestPos.y).setScale(propScale * 0.65).setAngle(4);
    }

    this.waxRestPos = { x: w * 0.055, y: h * 0.39 };
    if (this.waxSeal) {
      this.waxSeal.setPosition(this.waxRestPos.x, this.waxRestPos.y).setScale(propScale * 0.68).setAngle(-6);
    }
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta, 50) / 1000;
    this.stepVisuals(dt);
  }

  public stepVisuals(dt: number): void {
    this.simTime += dt;
    const w = this.scale.width;
    const h = this.scale.height;

    if (this.candleGlow) {
      this.candleGlow.setAlpha(0.075 + Math.sin(this.simTime * 3.1) * 0.015);
    }

    for (const m of this.dustMotes) {
      m.obj.x += (m.vx + Math.sin(this.simTime * 0.8 + m.phase) * 4) * dt;
      m.obj.y += m.vy * dt;
      if (m.obj.y < -6) {
        m.obj.y = h + 6;
        m.obj.x = Phaser.Math.Between(0, Math.max(1, Math.floor(w)));
      }
      if (m.obj.x < -6) m.obj.x = w + 6;
      if (m.obj.x > w + 6) m.obj.x = -6;
    }
  }

  private spawnBurst(x: number, y: number, tint: number, count: number, speed = 150): void {
    for (let i = 0; i < count; i++) {
      const p = this.add.image(x, y, 'ink_drop').setTint(tint).setDepth(12);
      const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
      const dist = Phaser.Math.FloatBetween(speed * 0.35, speed);
      const size = Phaser.Math.FloatBetween(0.45, 1.35);
      p.setScale(size);
      this.tweens.add({
        targets: p,
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist,
        alpha: 0,
        scale: 0.1,
        duration: Phaser.Math.Between(360, 680),
        ease: 'Cubic.easeOut',
        onComplete: () => p.destroy()
      });
    }
  }

  private animatePressSlam(result: PublishResult): void {
    if (!this.pressStamp) return;
    this.tweens.killTweensOf(this.pressStamp);
    const baseScale = this.pressStamp.scaleX;

    this.tweens.add({
      targets: this.pressStamp,
      x: this.pressBedPos.x,
      y: this.pressBedPos.y,
      scale: baseScale * 1.32,
      angle: 0,
      duration: 150,
      ease: 'Cubic.easeIn',
      onComplete: () => {
        if (!this.pressStamp) return;
        this.cameras.main.shake(140, result.outcome === 'backlash' ? 0.008 : 0.004);
        const tint =
          result.outcome === 'backlash'
            ? 0xa82424
            : result.usedBillOfRights
              ? 0xd4a438
              : 0x1d3557;
        this.spawnBurst(this.pressBedPos.x, this.pressBedPos.y, tint, 18, 170);

        this.tweens.add({
          targets: this.pressStamp,
          scale: baseScale * 0.92,
          duration: 75,
          yoyo: true,
          onComplete: () => {
            if (!this.pressStamp) return;
            this.tweens.add({
              targets: this.pressStamp,
              x: this.pressRestPos.x,
              y: this.pressRestPos.y,
              scale: baseScale,
              angle: 4,
              duration: 280,
              ease: 'Back.easeOut'
            });
          }
        });
      }
    });
  }

  private animateWaxSeal(attached: boolean): void {
    if (!this.waxSeal) return;
    this.tweens.killTweensOf(this.waxSeal);
    const baseScale = this.scale.height < 500 || this.scale.width < 860 ? 0.28 * 0.68 : 0.44 * 0.68;
    if (attached) {
      this.spawnBurst(this.waxRestPos.x, this.waxRestPos.y, 0xd43b3b, 10, 95);
      this.tweens.add({
        targets: this.waxSeal,
        scale: baseScale * 1.25,
        angle: 12,
        duration: 130,
        yoyo: true,
        ease: 'Quad.easeOut'
      });
    } else {
      this.waxSeal.setScale(baseScale).setAngle(-6);
    }
  }

  private animateGavelCelebration(): void {
    if (this.gavel) {
      this.tweens.killTweensOf(this.gavel);
      this.tweens.add({
        targets: this.gavel,
        angle: 16,
        scale: this.gavel.scaleX * 1.22,
        duration: 120,
        yoyo: true,
        repeat: 1,
        ease: 'Quad.easeInOut'
      });
    }
    this.spawnBurst(this.scale.width * 0.5, this.scale.height * 0.35, 0xe8b948, 28, 240);
  }

  private animateBacklashShake(): void {
    this.cameras.main.shake(220, 0.009);
    if (this.inkwell) {
      this.tweens.add({
        targets: this.inkwell,
        angle: 22,
        duration: 80,
        yoyo: true,
        repeat: 2
      });
    }
    if (this.typeTray) {
      this.tweens.add({
        targets: this.typeTray,
        angle: 98,
        duration: 80,
        yoyo: true,
        repeat: 2
      });
    }
  }

  private animateCourierArrival(): void {
    if (!this.courierPouch) return;
    this.tweens.killTweensOf(this.courierPouch);
    this.spawnBurst(this.courierPouch.x, this.courierPouch.y, 0xf2d179, 12, 110);
    this.tweens.add({
      targets: this.courierPouch,
      scale: this.courierPouch.scaleX * 1.25,
      angle: 6,
      duration: 150,
      yoyo: true,
      ease: 'Back.easeOut'
    });
  }
}

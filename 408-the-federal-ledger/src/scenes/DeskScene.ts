import Phaser from 'phaser';
import { getCreditTier } from '../data/chapters';
import { TreasuryMetrics } from '../types';

export interface DeskCallbacks {
  onBondTap?: () => void;
  onCoinTap?: () => void;
}

export class DeskScene extends Phaser.Scene {
  private bg!: Phaser.GameObjects.Image;
  private lampGlow!: Phaser.GameObjects.Arc;
  private ledger!: Phaser.GameObjects.Image;
  private ledgerSeals: Phaser.GameObjects.Image[] = [];

  private dialContainer!: Phaser.GameObjects.Container;
  private dialFace!: Phaser.GameObjects.Image;
  private dialNeedle!: Phaser.GameObjects.Graphics;
  private dialScoreText!: Phaser.GameObjects.Text;
  private dialTierText!: Phaser.GameObjects.Text;

  private coinContainer!: Phaser.GameObjects.Container;
  private coinSprites: Phaser.GameObjects.Image[] = [];
  private coinLabel!: Phaser.GameObjects.Text;

  private bondContainers: Phaser.GameObjects.Container[] = [];
  private bondSeals: Phaser.GameObjects.Image[] = [];

  private quill!: Phaser.GameObjects.Image;
  private stampSeal!: Phaser.GameObjects.Image;
  private stampGlow!: Phaser.GameObjects.Arc;
  private sparkEmitter?: Phaser.GameObjects.Particles.ParticleEmitter;
  private dustMotes: { sprite: Phaser.GameObjects.Arc; vx: number; vy: number; phase: number }[] = [];

  private currentCredit = 28;
  private displayedCredit = 28;
  private currentSilver = 12.0;
  private sealsEarned = 0;
  private simTime = 0;
  private isReady = false;
  private callbacks: DeskCallbacks = {};
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super('DeskScene');
  }

  setCallbacks(cb: DeskCallbacks): void {
    this.callbacks = cb;
  }

  init(): void {
    this.ledgerSeals = [];
    this.coinSprites = [];
    this.bondContainers = [];
    this.bondSeals = [];
    this.dustMotes = [];
    this.sealsEarned = 0;
    this.currentCredit = 28;
    this.displayedCredit = 28;
    this.currentSilver = 12.0;
    this.simTime = 0;
    this.isReady = false;
  }

  preload(): void {
    this.load.image('treasury_desk', 'assets/backgrounds/treasury_desk.png');
    this.load.image('ledger_book', 'assets/sprites/ledger_book.png');
    this.load.image('bond_certificate', 'assets/sprites/bond_certificate.png');
    this.load.image('credit_dial', 'assets/sprites/credit_dial.png');
    this.load.image('wax_seal', 'assets/sprites/wax_seal.png');
    this.load.image('silver_coins', 'assets/sprites/silver_coins.png');
    this.load.image('quill_inkwell', 'assets/sprites/quill_inkwell.png');
  }

  create(): void {
    // Procedural golden ink spark particle texture (guard across restarts)
    if (!this.textures.exists('gold_spark')) {
      const g = this.add.graphics();
      g.fillStyle(0xffe699, 1);
      g.fillCircle(8, 8, 7);
      g.fillStyle(0xffffff, 0.9);
      g.fillCircle(8, 8, 3);
      g.generateTexture('gold_spark', 16, 16);
      g.destroy();
    }

    // 1. Background desk
    this.bg = this.add.image(0, 0, 'treasury_desk').setOrigin(0.5);

    // Subtle warm candlelight glow
    this.lampGlow = this.add
      .circle(0, 0, 260, 0xffd27d, 0.1)
      .setBlendMode(Phaser.BlendModes.ADD);

    // 2. Open Emerald Treasury Ledger Book
    this.ledger = this.add.image(0, 0, 'ledger_book').setOrigin(0.5);

    // Pre-create 5 seal slots on the ledger pages (hidden until bills pass)
    for (let i = 0; i < 5; i++) {
      const s = this.add.image(0, 0, 'wax_seal').setOrigin(0.5).setAlpha(0).setDepth(12);
      this.ledgerSeals.push(s);
    }

    // 3. Fan of 3 Engraved War Bond Certificates (tappable)
    for (let i = 0; i < 3; i++) {
      const c = this.add.container(0, 0).setDepth(8 + i);
      const img = this.add
        .image(0, 0, 'bond_certificate')
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true });
      const miniSeal = this.add
        .image(42, 24, 'wax_seal')
        .setOrigin(0.5)
        .setScale(0.24)
        .setAlpha(0);
      c.add([img, miniSeal]);
      img.on('pointerdown', () => {
        this.flipBond(i);
        this.callbacks.onBondTap?.();
      });
      this.bondContainers.push(c);
      this.bondSeals.push(miniSeal);
    }

    // 4. Credit Rating Brass Dial with animated needle
    this.dialContainer = this.add.container(0, 0).setDepth(14);
    this.dialFace = this.add.image(0, 0, 'credit_dial').setOrigin(0.5);
    this.dialNeedle = this.add.graphics();
    this.dialScoreText = this.add
      .text(0, 38, '28', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '26px',
        fontStyle: 'bold',
        color: '#1b140d',
      })
      .setOrigin(0.5);
    this.dialTierText = this.add
      .text(0, 62, 'RUINED', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#7a2020',
      })
      .setOrigin(0.5);
    this.dialContainer.add([this.dialFace, this.dialNeedle, this.dialScoreText, this.dialTierText]);
    this.drawDialNeedle(this.displayedCredit);

    // 5. Silver Bullion Coin Stack (dynamic depth based on reserves)
    this.coinContainer = this.add.container(0, 0).setDepth(13);
    for (let i = 0; i < 4; i++) {
      const coin = this.add
        .image(i * 6 - 9, -i * 5 + 6, 'silver_coins')
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true });
      coin.on('pointerdown', () => {
        this.pulseCoins();
        this.callbacks.onCoinTap?.();
      });
      this.coinContainer.add(coin);
      this.coinSprites.push(coin);
    }
    this.coinLabel = this.add
      .text(0, 76, '$12.0M SILVER', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#f5ebd4',
        backgroundColor: '#0c271d',
        padding: { left: 7, right: 7, top: 3, bottom: 3 },
      })
      .setOrigin(0.5);
    this.coinContainer.add(this.coinLabel);

    // 6. Quill & Inkwell
    this.quill = this.add.image(0, 0, 'quill_inkwell').setOrigin(0.5).setDepth(15);

    // 7. Animated Golden Wax Seal Stamp & Glow
    this.stampGlow = this.add
      .circle(0, 0, 90, 0xffd978, 0)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setDepth(28);
    this.stampSeal = this.add
      .image(0, 0, 'wax_seal')
      .setOrigin(0.5)
      .setAlpha(0)
      .setDepth(30);

    // Particle emitter for golden ink burst
    this.sparkEmitter = this.add
      .particles(0, 0, 'gold_spark', {
        speed: { min: 70, max: 240 },
        angle: { min: 0, max: 360 },
        scale: { start: 0.9, end: 0 },
        alpha: { start: 1, end: 0 },
        lifespan: { min: 450, max: 900 },
        blendMode: 'ADD',
        emitting: false,
      })
      .setDepth(32);

    // 8. Ambient floating candlelight dust motes
    for (let i = 0; i < 18; i++) {
      const m = this.add
        .circle(
          Phaser.Math.Between(40, Math.max(200, this.scale.width - 40)),
          Phaser.Math.Between(40, Math.max(200, this.scale.height - 40)),
          Phaser.Math.FloatBetween(1.2, 2.8),
          0xffe6a3,
          Phaser.Math.FloatBetween(0.12, 0.34)
        )
        .setDepth(20)
        .setBlendMode(Phaser.BlendModes.ADD);
      this.dustMotes.push({
        sprite: m,
        vx: Phaser.Math.FloatBetween(-6, 8),
        vy: Phaser.Math.FloatBetween(-7, 4),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }

    // Initial layout & resize listener
    this.isReady = true;
    this.layout(this.scale.width, this.scale.height);
    this.updateSilverVisuals(this.currentSilver);

    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      if (!this.isReady) return;
      this.layout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
        this.resizeHandler = undefined;
      }
      this.isReady = false;
    });

    this.events.emit('desk-ready');
  }

  private layout(w: number, h: number): void {
    if (!this.bg) return;

    // Cover background
    const bgScale = Math.max(w / 2048, h / 1024);
    this.bg.setPosition(w * 0.5, h * 0.5).setScale(bgScale);

    this.lampGlow.setPosition(w * 0.14, h * 0.14);

    const isPortrait = h > w && w < 700;

    if (isPortrait) {
      // Top band above the bottom-docked Policy Folio
      const topY = Math.max(115, h * 0.21);
      const unit = Math.min(w / 420, 0.88);

      this.ledger.setPosition(w * 0.5, topY + 26).setScale(0.46 * unit);
      this.dialContainer.setPosition(w * 0.2, topY - 8).setScale(0.38 * unit);
      this.coinContainer.setPosition(w * 0.82, topY - 4).setScale(0.42 * unit);
      this.quill.setPosition(w * 0.78, topY + 70).setScale(0.36 * unit);

      for (let i = 0; i < this.bondContainers.length; i++) {
        this.bondContainers[i]
          .setPosition(w * 0.26 + i * 24, topY + 62 + i * 5)
          .setScale(0.32 * unit)
          .setAngle(-12 + i * 10);
      }
    } else {
      // Landscape / Desktop: Left half is the gleaming interactive Treasury Desk!
      const deskW = w * 0.49;
      const centerX = deskW * 0.51;
      const topPad = Math.max(66, h * 0.12);
      const usableH = h - topPad;
      const scale = Math.min(deskW / 620, usableH / 560, 1.08);

      // Open Emerald Ledger at lower-center of left half
      const ledgerX = centerX + 14 * scale;
      const ledgerY = topPad + usableH * 0.58;
      this.ledger.setPosition(ledgerX, ledgerY).setScale(0.88 * scale);

      // Credit Dial at upper-left of desk
      this.dialContainer
        .setPosition(centerX - 154 * scale, topPad + usableH * 0.20)
        .setScale(0.58 * scale);

      // Silver Coin Stack at upper-right of left half
      this.coinContainer
        .setPosition(centerX + 168 * scale, topPad + usableH * 0.19)
        .setScale(0.58 * scale);

      // Fan of 3 War Bond Certificates at bottom-left
      for (let i = 0; i < this.bondContainers.length; i++) {
        this.bondContainers[i]
          .setPosition(
            centerX - 155 * scale + i * 32 * scale,
            topPad + usableH * 0.80 + i * 8 * scale
          )
          .setScale(0.48 * scale)
          .setAngle(-14 + i * 11);
      }

      // Quill & Inkwell at bottom-right of left half
      this.quill
        .setPosition(centerX + 178 * scale, topPad + usableH * 0.82)
        .setScale(0.56 * scale)
        .setAngle(-8);
    }

    // Reposition earned seals on the ledger book
    this.positionLedgerSeals();
  }

  private positionLedgerSeals(): void {
    const lx = this.ledger.x;
    const ly = this.ledger.y;
    const ls = this.ledger.scaleX;
    const offsets = [
      { x: -92, y: -48 },
      { x: -92, y: 24 },
      { x: 88, y: -56 },
      { x: 88, y: 4 },
      { x: 88, y: 64 },
    ];
    for (let i = 0; i < this.ledgerSeals.length; i++) {
      const off = offsets[i];
      this.ledgerSeals[i]
        .setPosition(lx + off.x * ls, ly + off.y * ls)
        .setScale(0.24 * ls);
    }
  }

  private drawDialNeedle(creditValue: number): void {
    if (!this.dialNeedle) return;
    const clamped = Phaser.Math.Clamp(creditValue, 0, 100);
    // Upper semicircle arc from -145 deg (left/crimson) to +35 deg -> wait:
    // In Phaser angles: -90 deg is straight UP. Left arc is around -155 deg, right arc is -25 deg.
    const angleDeg = -158 + (clamped / 100) * 136;
    const rad = Phaser.Math.DegToRad(angleDeg);

    const g = this.dialNeedle;
    g.clear();

    // Drop shadow
    g.lineStyle(5, 0x000000, 0.35);
    g.beginPath();
    g.moveTo(2, 3);
    g.lineTo(Math.cos(rad) * 112 + 2, Math.sin(rad) * 112 + 3);
    g.strokePath();

    // Main antique brass/crimson pointer
    g.lineStyle(4, 0x7a1a1a, 1);
    g.beginPath();
    g.moveTo(Math.cos(rad + Math.PI) * 24, Math.sin(rad + Math.PI) * 24);
    g.lineTo(Math.cos(rad) * 112, Math.sin(rad) * 112);
    g.strokePath();

    // Gold highlight along spine
    g.lineStyle(1.5, 0xf2c96d, 0.9);
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(Math.cos(rad) * 105, Math.sin(rad) * 105);
    g.strokePath();

    // Center brass cap
    g.fillStyle(0xd9a845, 1);
    g.fillCircle(0, 0, 11);
    g.lineStyle(2, 0x2b1e0c, 1);
    g.strokeCircle(0, 0, 11);

    const scoreInt = Math.round(clamped);
    this.dialScoreText.setText(`${scoreInt}`);
    const tier = getCreditTier(scoreInt).replace(' Credit', '').toUpperCase();
    this.dialTierText.setText(tier);
    if (scoreInt >= 70) {
      this.dialTierText.setColor('#115c3a');
    } else if (scoreInt >= 45) {
      this.dialTierText.setColor('#7a5311');
    } else {
      this.dialTierText.setColor('#8c1e1e');
    }
  }

  private updateSilverVisuals(silver: number): void {
    this.currentSilver = silver;
    const visibleStacks = silver <= 0 ? 0 : silver < 6 ? 1 : silver < 11 ? 2 : silver < 16 ? 3 : 4;
    for (let i = 0; i < this.coinSprites.length; i++) {
      this.coinSprites[i].setVisible(i < visibleStacks);
    }
    this.coinLabel.setText(`$${silver.toFixed(1)}M SILVER`);
  }

  syncMetrics(metrics: TreasuryMetrics, animate = true): void {
    this.currentCredit = metrics.creditRating;
    this.updateSilverVisuals(metrics.silverReserves);

    if (!animate) {
      this.displayedCredit = metrics.creditRating;
      this.drawDialNeedle(this.displayedCredit);
      return;
    }

    const proxy = { val: this.displayedCredit };
    this.tweens.add({
      targets: proxy,
      val: metrics.creditRating,
      duration: 680,
      ease: 'Back.easeOut',
      onUpdate: () => {
        this.displayedCredit = proxy.val;
        this.drawDialNeedle(this.displayedCredit);
      },
    });
    this.pulseCoins();
  }

  nudgeQuill(): void {
    if (!this.quill) return;
    this.tweens.killTweensOf(this.quill);
    this.tweens.add({
      targets: this.quill,
      angle: { from: -16, to: -4 },
      duration: 180,
      yoyo: true,
      ease: 'Sine.easeInOut',
    });
  }

  pulseCoins(): void {
    if (!this.coinContainer) return;
    const baseScale = this.coinContainer.scaleX;
    this.tweens.add({
      targets: this.coinContainer,
      scaleX: baseScale * 1.08,
      scaleY: baseScale * 1.08,
      duration: 120,
      yoyo: true,
      ease: 'Quad.easeOut',
    });
  }

  flipBond(index: number, showSeal = false): void {
    const c = this.bondContainers[index % this.bondContainers.length];
    if (!c) return;
    const baseScale = c.scaleY;
    this.tweens.add({
      targets: c,
      scaleX: 0.04,
      duration: 140,
      ease: 'Quad.easeIn',
      onComplete: () => {
        if (showSeal) {
          const seal = this.bondSeals[index % this.bondSeals.length];
          seal?.setAlpha(1);
        }
        this.tweens.add({
          targets: c,
          scaleX: baseScale,
          duration: 180,
          ease: 'Back.easeOut',
        });
      },
    });
  }

  playSealStamp(chapterIndex: number, passed: boolean): void {
    if (!this.ledger || !this.stampSeal) return;

    const targetIdx = Phaser.Math.Clamp(chapterIndex - 1, 0, 4);
    const slot = this.ledgerSeals[targetIdx];
    const tx = slot ? slot.x : this.ledger.x;
    const ty = slot ? slot.y : this.ledger.y;

    this.stampSeal
      .setPosition(tx, ty - 70)
      .setScale(1.15)
      .setAlpha(1)
      .setAngle(Phaser.Math.Between(-14, 14));

    if (!passed) {
      this.stampSeal.setTint(0xc45a5a);
    } else {
      this.stampSeal.clearTint();
    }

    // Slam down onto ledger!
    this.tweens.add({
      targets: this.stampSeal,
      y: ty,
      scale: 0.56 * this.ledger.scaleX,
      duration: 210,
      ease: 'Cubic.easeIn',
      onComplete: () => {
        // Tactile camera micro-shake
        this.cameras.main.shake(170, 0.0038);

        // Glowing golden wax ink ring
        this.stampGlow
          .setPosition(tx, ty)
          .setScale(0.35)
          .setAlpha(0.75)
          .setFillStyle(passed ? 0xffd978 : 0xd96060, 0.75);
        this.tweens.add({
          targets: this.stampGlow,
          scale: 1.85,
          alpha: 0,
          duration: 520,
          ease: 'Quad.easeOut',
        });

        // Golden ink sparks burst
        this.sparkEmitter?.explode(passed ? 26 : 12, tx, ty);

        // Keep permanent small seal on ledger page
        if (slot) {
          slot.setAlpha(1);
          if (!passed) slot.setTint(0xc45a5a);
          else slot.clearTint();
        }
        this.sealsEarned = Math.max(this.sealsEarned, chapterIndex);

        // Flip & stamp corresponding bond certificate
        this.flipBond(targetIdx % 3, passed);

        // Fade out hero stamp overlay after brief hold
        this.tweens.add({
          targets: this.stampSeal,
          alpha: 0,
          delay: 320,
          duration: 300,
        });
      },
    });
  }

  resetDesk(): void {
    this.sealsEarned = 0;
    for (const s of this.ledgerSeals) {
      s.setAlpha(0).clearTint();
    }
    for (const bs of this.bondSeals) {
      bs.setAlpha(0);
    }
    this.stampSeal?.setAlpha(0);
    this.syncMetrics(
      { creditRating: 28, silverReserves: 12.0, agrarianSupport: 55, frontierStability: 74 },
      false
    );
  }

  stepSimulation(dtSec: number): void {
    this.simTime += dtSec;
    if (this.lampGlow) {
      this.lampGlow.setAlpha(0.08 + Math.sin(this.simTime * 1.4) * 0.025);
    }
    const w = this.scale.width;
    const h = this.scale.height;
    for (const m of this.dustMotes) {
      m.sprite.x += m.vx * dtSec;
      m.sprite.y += m.vy * dtSec;
      m.sprite.alpha = 0.14 + Math.sin(this.simTime * 1.6 + m.phase) * 0.1;
      if (m.sprite.x < -10) m.sprite.x = w + 10;
      if (m.sprite.x > w + 10) m.sprite.x = -10;
      if (m.sprite.y < -10) m.sprite.y = h + 10;
      if (m.sprite.y > h + 10) m.sprite.y = -10;
    }
  }

  update(_time: number, delta: number): void {
    this.stepSimulation(Math.min(delta, 50) / 1000);
  }
}

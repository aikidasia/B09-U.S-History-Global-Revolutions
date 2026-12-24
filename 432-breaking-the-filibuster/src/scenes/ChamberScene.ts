import Phaser from 'phaser';
import type { LegislativeSim } from '../game/simulation';
import type { GameAudio } from '../game/audio';
import type { FloorEvent, GameSnapshot, SeatStatus, SenateBlocId } from '../types';

interface SeatVisual {
  seatId: number;
  blocId: SenateBlocId;
  x: number;
  y: number;
  radius: number;
  circle: Phaser.GameObjects.Arc;
  glow: Phaser.GameObjects.Arc;
}

const STATUS_COLORS: Record<SeatStatus, number> = {
  coalition: 0x38d399,
  undecided: 0xf2b84b,
  filibuster: 0xe55959,
};

const ROW_COUNTS = [18, 23, 27, 32];

export class ChamberScene extends Phaser.Scene {
  private sim!: LegislativeSim;
  private audio!: GameAudio;

  private bgImage?: Phaser.GameObjects.Image;
  private chamberGraphics?: Phaser.GameObjects.Graphics;
  private highlightGraphics?: Phaser.GameObjects.Graphics;
  private fxGraphics?: Phaser.GameObjects.Graphics;
  private gavelSprite?: Phaser.GameObjects.Image;
  private clotureText?: Phaser.GameObjects.Text;
  private clotureSubText?: Phaser.GameObjects.Text;
  private clotureLineLabel?: Phaser.GameObjects.Text;
  private activeBanner?: Phaser.GameObjects.Text;
  private blocLabels: Partial<Record<SenateBlocId, Phaser.GameObjects.Text>> = {};
  private seatVisuals: SeatVisual[] = [];

  private centerX = 640;
  private centerY = 500;
  private outerRadius = 250;
  private innerRadius = 110;
  private pulseTime = 0;

  private onResizeBound?: (size: Phaser.Structs.Size) => void;
  private onSimUpdateBound?: (snap: GameSnapshot) => void;
  private onSeatsFlippedBound?: (ids: number[], toStatus: SeatStatus, reason: string) => void;
  private onPressFlashBound?: (gain: number, countered: boolean) => void;
  private onCrisisBound?: (ev: FloorEvent) => void;
  private onGavelBound?: (major: boolean) => void;

  constructor() {
    super({ key: 'ChamberScene' });
  }

  public init(data: { sim: LegislativeSim; audio: GameAudio }): void {
    this.sim = data.sim;
    this.audio = data.audio;
  }

  public preload(): void {
    this.load.image('capitol_bg', 'assets/backgrounds/capitol_blueprint_bg.png');
    this.load.image('gavel_emblem', 'assets/sprites/gavel_emblem.png');
    this.load.image('capitol_seal', 'assets/sprites/capitol_dome_seal.png');
  }

  public create(): void {
    // 1. Background Capitol blueprint
    this.bgImage = this.add.image(0, 0, 'capitol_bg').setOrigin(0.5, 0.5).setDepth(0);

    // 2. Architectural floor graphics & highlight arcs
    this.chamberGraphics = this.add.graphics().setDepth(2);
    this.highlightGraphics = this.add.graphics().setDepth(3);
    this.fxGraphics = this.add.graphics().setDepth(8);

    // 3. Presiding Dais Gavel Emblem
    this.gavelSprite = this.add
      .image(0, 0, 'gavel_emblem')
      .setOrigin(0.5, 0.5)
      .setDepth(6)
      .setInteractive({ useHandCursor: true });

    this.gavelSprite.on('pointerdown', () => {
      this.audio.unlockAndStartBgm();
      const snap = this.sim.getSnapshot();
      if (snap.screen === 'playing' && snap.coalitionVotes >= snap.clotureTarget && snap.enforcement >= snap.minEnforcement) {
        this.sim.callCloture();
      } else {
        this.audio.play('gavel', { volume: 0.5 });
        this.animateGavelStrike(false);
      }
    });

    // 4. Chamber center Cloture Tally readout
    this.clotureText = this.add
      .text(0, 0, '56 / 67', {
        fontFamily: 'Space Mono, monospace',
        fontSize: '26px',
        fontStyle: 'bold',
        color: '#f0e8d5',
        stroke: '#09131f',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(6);

    this.clotureSubText = this.add
      .text(0, 0, 'DAY 1 OF 60', {
        fontFamily: 'Space Mono, monospace',
        fontSize: '10px',
        color: '#d4af37',
      })
      .setOrigin(0.5, 0.5)
      .setDepth(6);

    this.clotureLineLabel = this.add
      .text(0, 0, '67 CLOTURE', {
        fontFamily: 'Space Mono, monospace',
        fontSize: '9px',
        fontStyle: 'bold',
        color: '#ffe388',
        backgroundColor: 'rgba(9, 19, 31, 0.85)',
        padding: { x: 4, y: 1 },
      })
      .setOrigin(0.5, 0.5)
      .setDepth(7);

    // 5. Create 100 interactive Senate seats
    this.seatVisuals = [];
    for (const seat of this.sim.seats) {
      const glow = this.add
        .circle(0, 0, 10, STATUS_COLORS[seat.status], 0.22)
        .setDepth(4);
      const circle = this.add
        .circle(0, 0, 6, STATUS_COLORS[seat.status], 1)
        .setStrokeStyle(1.2, 0x09131f, 0.9)
        .setDepth(5)
        .setInteractive({ useHandCursor: true });

      circle.on('pointerdown', () => {
        this.audio.unlockAndStartBgm();
        this.audio.play('click', { volume: 0.45 });
        this.sim.selectBloc(seat.blocId);
      });

      this.seatVisuals.push({
        seatId: seat.id,
        blocId: seat.blocId,
        x: 0,
        y: 0,
        radius: 6,
        circle,
        glow,
      });
    }

    // 6. Bloc labels around the outer blueprint rim
    const blocIds: SenateBlocId[] = ['northern', 'northeast', 'midwest', 'western', 'border', 'filibuster'];
    this.blocLabels = {};
    for (const id of blocIds) {
      const lbl = this.add
        .text(0, 0, this.sim.blocs[id].shortName.toUpperCase(), {
          fontFamily: 'Space Mono, monospace',
          fontSize: '11px',
          fontStyle: 'bold',
          color: '#f0e8d5',
          backgroundColor: 'rgba(9, 19, 31, 0.78)',
          padding: { x: 5, y: 2 },
        })
        .setOrigin(0.5, 0.5)
        .setDepth(7)
        .setInteractive({ useHandCursor: true });

      lbl.on('pointerdown', () => {
        this.audio.unlockAndStartBgm();
        this.audio.play('click', { volume: 0.45 });
        this.sim.selectBloc(id);
      });

      this.blocLabels[id] = lbl;
    }

    // 7. Wire simulation events & resize
    this.onSimUpdateBound = (snap) => this.syncFromSnapshot(snap);
    this.onSeatsFlippedBound = (ids, toStatus) => this.animateSeatsFlipped(ids, toStatus);
    this.onPressFlashBound = (gain, countered) => this.animatePressFlash(gain, countered);
    this.onCrisisBound = (ev) => this.animateCrisis(ev);
    this.onGavelBound = (major) => this.animateGavelStrike(major);

    this.sim.on('update', this.onSimUpdateBound);
    this.sim.on('seatsFlipped', this.onSeatsFlippedBound);
    this.sim.on('pressFlash', this.onPressFlashBound);
    this.sim.on('crisisTriggered', this.onCrisisBound);
    this.sim.on('gavelStrike', this.onGavelBound);

    this.onResizeBound = (size: Phaser.Structs.Size) => this.layout(size.width, size.height);
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      if (this.onResizeBound) this.scale.off('resize', this.onResizeBound);
      if (this.onSimUpdateBound) this.sim.off('update', this.onSimUpdateBound);
      if (this.onSeatsFlippedBound) this.sim.off('seatsFlipped', this.onSeatsFlippedBound);
      if (this.onPressFlashBound) this.sim.off('pressFlash', this.onPressFlashBound);
      if (this.onCrisisBound) this.sim.off('crisisTriggered', this.onCrisisBound);
      if (this.onGavelBound) this.sim.off('gavelStrike', this.onGavelBound);
    });

    this.layout(this.scale.width, this.scale.height);
    this.syncFromSnapshot(this.sim.getSnapshot());
  }

  public update(_time: number, delta: number): void {
    this.pulseTime += delta * 0.003;
    const pulse = 0.85 + Math.sin(this.pulseTime * 2.2) * 0.25;
    const selectedBloc = this.sim.selectedBlocId;

    for (let i = 0; i < this.seatVisuals.length; i++) {
      const sv = this.seatVisuals[i];
      const seat = this.sim.seats[sv.seatId];
      if (seat.status === 'undecided' && sv.blocId === selectedBloc) {
        sv.glow.setScale(pulse * 1.25);
        sv.glow.setAlpha(0.38);
      } else if (sv.blocId === selectedBloc) {
        sv.glow.setScale(1.1);
        sv.glow.setAlpha(0.28);
      } else {
        sv.glow.setScale(0.95);
        sv.glow.setAlpha(seat.status === 'coalition' ? 0.2 : 0.14);
      }
    }
  }

  private layout(w: number, h: number): void {
    if (!this.bgImage) return;

    // Cover viewport with Capitol blueprint background
    this.bgImage.setPosition(w * 0.5, h * 0.5);
    const scaleX = w / this.bgImage.width;
    const scaleY = h / this.bgImage.height;
    this.bgImage.setScale(Math.max(scaleX, scaleY));

    // Calculate open center chamber region between HUD panels
    const compact = w < 960 || h < 520;
    const leftPad = w < 680 ? 18 : compact ? 210 : 258;
    const rightPad = compact ? 245 : 300;
    const topPad = compact ? 92 : 118;
    const bottomPad = compact ? 58 : 74;

    const availW = Math.max(240, w - leftPad - rightPad);
    const availH = Math.max(170, h - topPad - bottomPad);

    this.centerX = leftPad + availW * 0.5;
    this.outerRadius = Math.min(availW * 0.44, availH * 0.72, 275);
    this.innerRadius = this.outerRadius * 0.49;
    this.centerY = topPad + availH * 0.80;

    // Draw architectural blueprint arcs & Senate floor rings
    this.drawChamberArchitecture();

    // Position 100 seats in 4 concentric semicircular rows
    const seatRadius = Phaser.Math.Clamp(this.outerRadius * 0.030, 4.0, 7.8);
    const rowStep = (this.outerRadius - this.innerRadius) / (ROW_COUNTS.length - 1);

    for (const sv of this.seatVisuals) {
      const seat = this.sim.seats[sv.seatId];
      const countInRow = ROW_COUNTS[seat.row];
      const frac = (seat.indexInRow + 0.5) / countInRow; // 0 (left) -> 1 (right)
      const angle = Math.PI + frac * Math.PI; // PI (left) -> 2*PI (right)
      const r = this.innerRadius + seat.row * rowStep;

      sv.x = this.centerX + Math.cos(angle) * r;
      sv.y = this.centerY + Math.sin(angle) * r;
      sv.radius = seatRadius;

      sv.circle.setPosition(sv.x, sv.y).setRadius(seatRadius);
      sv.glow.setPosition(sv.x, sv.y).setRadius(seatRadius * 1.75);
    }

    // Position Presiding Dais Gavel & Roll-Call Readout
    if (this.gavelSprite) {
      const gavelSize = Phaser.Math.Clamp(this.innerRadius * 0.54, 40, 72);
      this.gavelSprite.setPosition(this.centerX, this.centerY - this.innerRadius * 0.06);
      this.gavelSprite.setDisplaySize(gavelSize, gavelSize);
    }

    if (this.clotureText && this.clotureSubText) {
      this.clotureText
        .setPosition(this.centerX, this.centerY - this.innerRadius * 0.62)
        .setFontSize(`${Math.round(Phaser.Math.Clamp(this.outerRadius * 0.105, 17, 26))}px`);
      this.clotureSubText
        .setPosition(this.centerX, this.centerY - this.innerRadius * 0.43)
        .setFontSize(`${Math.round(Phaser.Math.Clamp(this.outerRadius * 0.038, 8, 10))}px`);
    }

    if (this.clotureLineLabel) {
      const clotureAngle = Math.PI + 0.67 * Math.PI;
      const rLbl = this.outerRadius + Phaser.Math.Clamp(this.outerRadius * 0.08, 14, 20);
      this.clotureLineLabel.setPosition(
        this.centerX + Math.cos(clotureAngle) * rLbl,
        this.centerY + Math.sin(clotureAngle) * rLbl
      );
    }

    // Position bloc labels around outer perimeter
    const labelRadius = this.outerRadius + Phaser.Math.Clamp(this.outerRadius * 0.14, 22, 36);
    const blocIds: SenateBlocId[] = ['northern', 'northeast', 'midwest', 'western', 'border', 'filibuster'];
    for (const id of blocIds) {
      const lbl = this.blocLabels[id];
      const bloc = this.sim.blocs[id];
      if (!lbl || !bloc || bloc.seatIds.length === 0) continue;

      let sumAngle = 0;
      for (const sid of bloc.seatIds) {
        const seat = this.sim.seats[sid];
        const frac = (seat.indexInRow + 0.5) / ROW_COUNTS[seat.row];
        sumAngle += Math.PI + frac * Math.PI;
      }
      const avgAngle = sumAngle / bloc.seatIds.length;
      lbl.setPosition(
        this.centerX + Math.cos(avgAngle) * labelRadius,
        this.centerY + Math.sin(avgAngle) * labelRadius
      );
    }

    this.drawSelectedBlocHighlight();
  }

  private drawChamberArchitecture(): void {
    const g = this.chamberGraphics;
    if (!g) return;
    g.clear();

    // Subtle dark blueprint floor plate behind the hemicycle for high contrast
    g.fillStyle(0x091422, 0.72);
    g.slice(this.centerX, this.centerY + 12, this.outerRadius + 16, Math.PI, Math.PI * 2, false);
    g.fillPath();

    // Concentric brass drafting arcs
    const rowStep = (this.outerRadius - this.innerRadius) / (ROW_COUNTS.length - 1);
    for (let r = 0; r < ROW_COUNTS.length; r++) {
      const rad = this.innerRadius + r * rowStep;
      g.lineStyle(1, 0xd4af37, 0.22);
      g.beginPath();
      g.arc(this.centerX, this.centerY, rad, Math.PI, Math.PI * 2, false);
      g.strokePath();
    }

    // Outer architectural rim
    g.lineStyle(2, 0xd4af37, 0.48);
    g.beginPath();
    g.arc(this.centerX, this.centerY, this.outerRadius + 14, Math.PI, Math.PI * 2, false);
    g.strokePath();

    // Cloture 67% threshold radial guide line (at 67% from left to right)
    const clotureAngle = Math.PI + 0.67 * Math.PI;
    g.lineStyle(1.8, 0xf2d06b, 0.7);
    g.beginPath();
    g.moveTo(
      this.centerX + Math.cos(clotureAngle) * (this.innerRadius - 12),
      this.centerY + Math.sin(clotureAngle) * (this.innerRadius - 12)
    );
    g.lineTo(
      this.centerX + Math.cos(clotureAngle) * (this.outerRadius + 18),
      this.centerY + Math.sin(clotureAngle) * (this.outerRadius + 18)
    );
    g.strokePath();

    // Presiding Dais semicircle platform
    g.fillStyle(0x13263d, 0.92);
    g.lineStyle(1.5, 0xd4af37, 0.65);
    g.fillCircle(this.centerX, this.centerY - this.innerRadius * 0.08, this.innerRadius * 0.36);
    g.strokeCircle(this.centerX, this.centerY - this.innerRadius * 0.08, this.innerRadius * 0.36);
  }

  private drawSelectedBlocHighlight(): void {
    const g = this.highlightGraphics;
    if (!g) return;
    g.clear();

    const bloc = this.sim.blocs[this.sim.selectedBlocId];
    if (!bloc || bloc.seatIds.length === 0) return;

    let minAngle = Infinity;
    let maxAngle = -Infinity;
    for (const sid of bloc.seatIds) {
      const seat = this.sim.seats[sid];
      const frac = (seat.indexInRow + 0.5) / ROW_COUNTS[seat.row];
      const ang = Math.PI + frac * Math.PI;
      if (ang < minAngle) minAngle = ang;
      if (ang > maxAngle) maxAngle = ang;
    }

    const pad = 0.035;
    const a0 = Math.max(Math.PI, minAngle - pad);
    const a1 = Math.min(Math.PI * 2, maxAngle + pad);

    g.fillStyle(0xd4af37, 0.11);
    g.beginPath();
    g.arc(this.centerX, this.centerY, this.outerRadius + 10, a0, a1, false);
    g.arc(this.centerX, this.centerY, this.innerRadius - 10, a1, a0, true);
    g.closePath();
    g.fillPath();

    g.lineStyle(2, 0xf2d06b, 0.85);
    g.beginPath();
    g.arc(this.centerX, this.centerY, this.outerRadius + 10, a0, a1, false);
    g.strokePath();

    // Highlight active bloc label
    const blocIds: SenateBlocId[] = ['northern', 'northeast', 'midwest', 'western', 'border', 'filibuster'];
    for (const id of blocIds) {
      const lbl = this.blocLabels[id];
      if (!lbl) continue;
      if (id === this.sim.selectedBlocId) {
        lbl.setColor('#ffe388');
        lbl.setScale(1.08);
      } else {
        lbl.setColor('#b8c2cc');
        lbl.setScale(0.95);
      }
    }
  }

  private syncFromSnapshot(snap: GameSnapshot): void {
    for (const sv of this.seatVisuals) {
      const seat = this.sim.seats[sv.seatId];
      const col = STATUS_COLORS[seat.status];
      sv.circle.setFillStyle(col, 1);
      sv.glow.setFillStyle(col, 0.25);
    }

    if (this.clotureText && this.clotureSubText) {
      this.clotureText.setText(`${snap.coalitionVotes} / ${snap.clotureTarget}`);
      const ready = snap.coalitionVotes >= snap.clotureTarget && snap.enforcement >= snap.minEnforcement;
      this.clotureText.setColor(ready ? '#38d399' : '#f0e8d5');
      this.clotureSubText.setText(
        ready ? 'CLOTURE READY • GAVEL' : `ROLL CALL • DAY ${snap.day}/${snap.maxDays}`
      );
    }

    this.drawSelectedBlocHighlight();
  }

  private animateSeatsFlipped(seatIds: number[], toStatus: SeatStatus): void {
    const color = STATUS_COLORS[toStatus];
    seatIds.forEach((id, idx) => {
      const sv = this.seatVisuals[id];
      if (!sv) return;

      this.time.delayedCall(idx * 90, () => {
        if (toStatus === 'coalition') {
          this.audio.play('tally', { volume: 0.65, rate: 1 + idx * 0.08 });
        }

        const ring = this.add
          .circle(sv.x, sv.y, sv.radius, color, 0)
          .setStrokeStyle(2.5, color, 1)
          .setDepth(9);

        this.tweens.add({
          targets: ring,
          scale: 3.4,
          alpha: 0,
          duration: 520,
          ease: 'Cubic.easeOut',
          onComplete: () => ring.destroy(),
        });

        this.tweens.add({
          targets: sv.circle,
          scale: 1.55,
          duration: 140,
          yoyo: true,
          ease: 'Back.easeOut',
        });
      });
    });
  }

  private animatePressFlash(gain: number, countered: boolean): void {
    this.audio.play('press', { volume: 0.72 });

    const flash = this.add
      .rectangle(this.scale.width * 0.5, this.scale.height * 0.5, this.scale.width, this.scale.height, 0xfef8e6, 0.24)
      .setDepth(12);
    this.tweens.add({
      targets: flash,
      alpha: 0,
      duration: 380,
      ease: 'Quad.easeOut',
      onComplete: () => flash.destroy(),
    });

    const msg = countered ? `AMENDMENT COUNTERED! +${gain}% OPINION` : `PRIME-TIME PRESS: +${gain}% OPINION`;
    this.spawnFloatingBanner(msg, '#38d399');
  }

  private animateCrisis(ev: FloorEvent): void {
    if (ev.type === 'positive') {
      this.audio.play('tally', { volume: 0.78 });
      this.spawnFloatingBanner(`${ev.headline.toUpperCase()}`, '#38d399');
    } else {
      this.audio.play('crisis', { volume: 0.75 });
      this.spawnFloatingBanner(`FLOOR ALERT: ${ev.headline.toUpperCase()}`, '#e55959');
    }
  }

  private animateGavelStrike(major: boolean): void {
    if (!this.gavelSprite) return;
    this.audio.play(major ? 'fanfare' : 'gavel', { volume: major ? 0.85 : 0.62 });

    this.tweens.add({
      targets: this.gavelSprite,
      angle: -18,
      scaleX: this.gavelSprite.scaleX * 1.15,
      scaleY: this.gavelSprite.scaleY * 1.15,
      duration: 90,
      yoyo: true,
      ease: 'Cubic.easeInOut',
    });

    const ring = this.add
      .circle(this.gavelSprite.x, this.gavelSprite.y, 18, 0xd4af37, 0)
      .setStrokeStyle(major ? 3.5 : 2, major ? 0x38d399 : 0xf2d06b, 0.9)
      .setDepth(9);

    this.tweens.add({
      targets: ring,
      scale: major ? 8 : 4.2,
      alpha: 0,
      duration: major ? 750 : 450,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    });
  }

  private spawnFloatingBanner(text: string, color: string): void {
    if (this.activeBanner) {
      this.tweens.killTweensOf(this.activeBanner);
      this.activeBanner.destroy();
      this.activeBanner = undefined;
    }

    const t = this.add
      .text(this.centerX, this.centerY - this.outerRadius * 0.55, text, {
        fontFamily: 'Space Mono, monospace',
        fontSize: '12px',
        fontStyle: 'bold',
        color,
        backgroundColor: 'rgba(9, 19, 31, 0.92)',
        padding: { x: 10, y: 5 },
      })
      .setOrigin(0.5, 0.5)
      .setDepth(15);

    this.activeBanner = t;

    this.tweens.add({
      targets: t,
      y: t.y - 34,
      alpha: 0,
      duration: 1450,
      delay: 450,
      ease: 'Cubic.easeOut',
      onComplete: () => {
        if (this.activeBanner === t) {
          this.activeBanner = undefined;
        }
        t.destroy();
      },
    });
  }
}

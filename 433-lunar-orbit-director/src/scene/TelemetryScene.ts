import Phaser from 'phaser';
import { ProgramSim } from '../simulation';
import { LaunchTelemetryState, ProgramState } from '../types';

interface StarDot {
  x: number;
  y: number;
  r: number;
  phase: number;
}

export class TelemetryScene extends Phaser.Scene {
  private sim!: ProgramSim;
  private bg!: Phaser.GameObjects.Image;
  private earth!: Phaser.GameObjects.Image;
  private moon!: Phaser.GameObjects.Image;
  private craft!: Phaser.GameObjects.Image;
  private lander!: Phaser.GameObjects.Image;
  private targetReticle!: Phaser.GameObjects.Graphics;
  private orbitGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;
  private starsGfx!: Phaser.GameObjects.Graphics;
  private earthLabel!: Phaser.GameObjects.Text;
  private moonLabel!: Phaser.GameObjects.Text;
  private blueprintLabel!: Phaser.GameObjects.Text;

  private stars: StarDot[] = [];
  private animTime = 0;
  private earthPos = new Phaser.Math.Vector2(300, 260);
  private moonPos = new Phaser.Math.Vector2(960, 220);
  private earthRadius = 64;
  private moonRadius = 38;
  private boundOnResize!: (gameSize: Phaser.Structs.Size) => void;
  private boundOnStateChange!: (state: ProgramState) => void;

  constructor() {
    super({ key: 'TelemetryScene' });
  }

  init(data: { sim: ProgramSim }): void {
    this.sim = data.sim;
    this.animTime = 0;
  }

  preload(): void {
    this.load.image('mission_control_bg', 'assets/backgrounds/mission_control_bg.png');
    this.load.image('mercury_rocket', 'assets/sprites/mercury_rocket.png');
    this.load.image('gemini_capsule', 'assets/sprites/gemini_capsule.png');
    this.load.image('saturn_v', 'assets/sprites/saturn_v.png');
    this.load.image('lunar_module', 'assets/sprites/lunar_module.png');
    this.load.image('earth_globe', 'assets/sprites/earth_globe.png');
    this.load.image('moon_globe', 'assets/sprites/moon_globe.png');
  }

  create(): void {
    this.stars = [];
    for (let i = 0; i < 65; i++) {
      this.stars.push({
        x: Math.random(),
        y: Math.random(),
        r: Math.random() * 1.4 + 0.5,
        phase: Math.random() * Math.PI * 2,
      });
    }

    this.bg = this.add.image(0, 0, 'mission_control_bg').setOrigin(0.5, 0.5).setDepth(0);
    this.starsGfx = this.add.graphics().setDepth(1);
    this.orbitGfx = this.add.graphics().setDepth(2);

    // earth_globe.png has its opaque globe centered at y ~ 0.68 of the 512px canvas
    this.earth = this.add.image(0, 0, 'earth_globe').setOrigin(0.5, 0.68).setDepth(3);
    this.moon = this.add.image(0, 0, 'moon_globe').setOrigin(0.5, 0.5).setDepth(3);

    this.targetReticle = this.add.graphics().setDepth(4);
    this.craft = this.add.image(0, 0, 'mercury_rocket').setOrigin(0.5, 0.5).setDepth(5);
    this.lander = this.add.image(0, 0, 'lunar_module').setOrigin(0.5, 0.5).setDepth(6).setVisible(false);
    this.fxGfx = this.add.graphics().setDepth(7);

    const labelStyle: Phaser.Types.GameObjects.Text.TextStyle = {
      fontFamily: 'SpaceMono, monospace',
      fontSize: '11px',
      color: '#33ff66',
      backgroundColor: 'rgba(6, 12, 20, 0.72)',
      padding: { x: 6, y: 2 },
    };
    this.earthLabel = this.add.text(0, 0, 'EARTH • CAPE CANAVERAL', labelStyle).setOrigin(0.5, 0).setDepth(8);
    this.moonLabel = this.add.text(0, 0, 'MOON • 384,400 KM', labelStyle).setOrigin(0.5, 0).setDepth(8);
    this.blueprintLabel = this.add
      .text(0, 0, 'VEHICLE SCHEMATIC', {
        ...labelStyle,
        color: '#ffb833',
      })
      .setOrigin(0.5, 0)
      .setDepth(8);

    this.relayout(this.scale.width, this.scale.height);

    this.boundOnResize = (gameSize: Phaser.Structs.Size) => {
      this.relayout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.boundOnResize);

    this.boundOnStateChange = () => {
      this.syncCraftTexture();
    };
    this.sim.on('change', this.boundOnStateChange);

    this.events.once('shutdown', () => {
      this.scale.off('resize', this.boundOnResize);
      this.sim.off('change', this.boundOnStateChange);
    });

    this.syncCraftTexture();
  }

  private syncCraftTexture(): void {
    const mission = this.sim.getCurrentMission();
    if (this.textures.exists(mission.spriteKey)) {
      this.craft.setTexture(mission.spriteKey);
    }
    this.blueprintLabel.setText(`${mission.name.toUpperCase()} • ${mission.subtitle.toUpperCase()}`);
  }

  private relayout(w: number, h: number): void {
    // Cover background cleanly
    const scaleX = w / this.bg.width;
    const scaleY = h / this.bg.height;
    this.bg.setPosition(w / 2, h / 2).setScale(Math.max(scaleX, scaleY));

    const compact = h < 480;
    const topSafe = compact ? 52 : 76;
    const bottomReserve = compact ? 155 : 230;
    const stageCenterY = topSafe + Math.max(85, (h - topSafe - bottomReserve) * 0.52);

    this.earthPos.set(w * 0.25, stageCenterY + (compact ? 4 : 12));
    this.moonPos.set(w * 0.77, stageCenterY - (compact ? 6 : 16));

    const unit = Math.min(w, h);
    const earthTargetDiam = Phaser.Math.Clamp(unit * (compact ? 0.28 : 0.24), 76, 170);
    // earth_globe opaque diameter is ~318px out of 512px
    const earthScale = earthTargetDiam / 318;
    this.earth.setPosition(this.earthPos.x, this.earthPos.y).setScale(earthScale);
    this.earthRadius = earthTargetDiam * 0.5;

    const moonTargetDiam = Phaser.Math.Clamp(unit * (compact ? 0.17 : 0.145), 48, 108);
    const moonScale = moonTargetDiam / 248;
    this.moon.setPosition(this.moonPos.x, this.moonPos.y).setScale(moonScale);
    this.moonRadius = moonTargetDiam * 0.5;

    this.earthLabel.setPosition(this.earthPos.x, this.earthPos.y + this.earthRadius + 8);
    this.moonLabel.setPosition(this.moonPos.x, this.moonPos.y + this.moonRadius + 8);
    this.blueprintLabel.setPosition(w * 0.5, topSafe + 4);
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.animTime += dt;
    this.sim.step(dt);

    this.drawStars();
    this.drawOrbitalDisplay();
  }

  private drawStars(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    this.starsGfx.clear();
    for (const s of this.stars) {
      const alpha = 0.22 + 0.38 * (0.5 + 0.5 * Math.sin(this.animTime * 1.6 + s.phase));
      this.starsGfx.fillStyle(0xc8f7dc, alpha);
      this.starsGfx.fillCircle(s.x * w, s.y * h, s.r);
    }
  }

  private drawOrbitalDisplay(): void {
    const g = this.orbitGfx;
    const fx = this.fxGfx;
    const ret = this.targetReticle;
    g.clear();
    fx.clear();
    ret.clear();

    const ex = this.earthPos.x;
    const ey = this.earthPos.y;
    const mx = this.moonPos.x;
    const my = this.moonPos.y;

    // Rotating phosphor telemetry rings around Earth & Moon
    g.lineStyle(1, 0x33ff66, 0.28);
    g.strokeCircle(ex, ey, this.earthRadius + 14);
    g.strokeCircle(mx, my, this.moonRadius + 12);

    const sweepAngle = this.animTime * 0.65;
    g.lineStyle(2, 0x33ff66, 0.55);
    g.beginPath();
    g.arc(ex, ey, this.earthRadius + 14, sweepAngle, sweepAngle + 0.8);
    g.strokePath();
    g.beginPath();
    g.arc(mx, my, this.moonRadius + 12, -sweepAngle, -sweepAngle + 0.9);
    g.strokePath();

    // Subtle distance chord between Earth and Moon
    g.lineStyle(1, 0x33ff66, 0.14);
    g.lineBetween(ex + this.earthRadius + 18, ey, mx - this.moonRadius - 16, my);

    const state = this.sim.state;
    const mission = this.sim.getCurrentMission();
    const profile = state.launch ? state.launch.profile : mission.flightProfile;

    // Draw trajectory arc for current mission profile
    const activeLaunch = state.screen === 'launching' ? state.launch : null;
    const arcAlpha = activeLaunch ? 0.9 : 0.42;

    if (profile === 'suborbital') {
      this.drawSuborbitalArc(g, ex, ey, arcAlpha);
    } else if (profile === 'leo') {
      this.drawLeoOrbit(g, ex, ey, arcAlpha);
    } else if (profile === 'rendezvous' || profile === 'docking') {
      this.drawGeminiDockingOrbits(g, ret, ex, ey, arcAlpha, activeLaunch);
    } else {
      this.drawLunarTransferArc(g, ex, ey, mx, my, arcAlpha);
    }

    // Position spacecraft
    if (activeLaunch) {
      this.positionCraftOnLaunch(activeLaunch, fx, ret);
    } else {
      this.positionCraftPreview(mission.spriteKey);
    }
  }

  private drawSuborbitalArc(g: Phaser.GameObjects.Graphics, ex: number, ey: number, alpha: number): void {
    const curve = this.getSuborbitalCurve(ex, ey);
    g.lineStyle(2, 0x33ff66, alpha);
    curve.draw(g, 36);
  }

  private getSuborbitalCurve(ex: number, ey: number): Phaser.Curves.QuadraticBezier {
    const start = new Phaser.Math.Vector2(ex + this.earthRadius * 0.25, ey - this.earthRadius * 0.96);
    const ctrl = new Phaser.Math.Vector2(ex + this.earthRadius * 1.45, ey - this.earthRadius * 2.1);
    const end = new Phaser.Math.Vector2(ex + this.earthRadius * 0.96, ey - this.earthRadius * 0.2);
    return new Phaser.Curves.QuadraticBezier(start, ctrl, end);
  }

  private drawLeoOrbit(g: Phaser.GameObjects.Graphics, ex: number, ey: number, alpha: number): void {
    g.lineStyle(2, 0x33ff66, alpha);
    g.strokeCircle(ex, ey, this.earthRadius + 36);
  }

  private drawGeminiDockingOrbits(
    g: Phaser.GameObjects.Graphics,
    ret: Phaser.GameObjects.Graphics,
    ex: number,
    ey: number,
    alpha: number,
    launch: LaunchTelemetryState | null
  ): void {
    const rInner = this.earthRadius + 28;
    const rOuter = this.earthRadius + 52;
    g.lineStyle(1.5, 0x33ff66, alpha * 0.85);
    g.strokeCircle(ex, ey, rInner);
    g.lineStyle(2, 0xffb833, alpha * 0.7);
    g.strokeCircle(ex, ey, rOuter);

    // Agena target reticle moving on outer ring
    const tAngle = launch ? -Math.PI * 0.4 + launch.progress * Math.PI * 1.5 : -Math.PI * 0.25 + this.animTime * 0.55;
    const tx = ex + Math.cos(tAngle) * rOuter;
    const ty = ey + Math.sin(tAngle) * rOuter;
    ret.lineStyle(2, 0xffb833, 0.95);
    ret.strokeCircle(tx, ty, 9);
    ret.lineBetween(tx - 14, ty, tx - 6, ty);
    ret.lineBetween(tx + 6, ty, tx + 14, ty);
    ret.lineBetween(tx, ty - 14, tx, ty - 6);
    ret.lineBetween(tx, ty + 6, tx, ty + 14);
  }

  private getLunarTransferCurves(ex: number, ey: number, mx: number, my: number): {
    outbound: Phaser.Curves.CubicBezier;
    inbound: Phaser.Curves.CubicBezier;
  } {
    const p0 = new Phaser.Math.Vector2(ex + this.earthRadius + 16, ey - 10);
    const p1 = new Phaser.Math.Vector2(ex + (mx - ex) * 0.35, Math.min(ey, my) - 96);
    const p2 = new Phaser.Math.Vector2(ex + (mx - ex) * 0.72, Math.min(ey, my) - 72);
    const p3 = new Phaser.Math.Vector2(mx, my - this.moonRadius - 18);

    const r0 = new Phaser.Math.Vector2(mx, my + this.moonRadius + 18);
    const r1 = new Phaser.Math.Vector2(ex + (mx - ex) * 0.68, Math.max(ey, my) + 74);
    const r2 = new Phaser.Math.Vector2(ex + (mx - ex) * 0.32, Math.max(ey, my) + 86);
    const r3 = new Phaser.Math.Vector2(ex + this.earthRadius + 14, ey + 14);

    return {
      outbound: new Phaser.Curves.CubicBezier(p0, p1, p2, p3),
      inbound: new Phaser.Curves.CubicBezier(r0, r1, r2, r3),
    };
  }

  private drawLunarTransferArc(
    g: Phaser.GameObjects.Graphics,
    ex: number,
    ey: number,
    mx: number,
    my: number,
    alpha: number
  ): void {
    const { outbound, inbound } = this.getLunarTransferCurves(ex, ey, mx, my);
    g.lineStyle(2, 0x33ff66, alpha);
    outbound.draw(g, 44);
    g.lineStyle(1.5, 0x62d4ff, alpha * 0.72);
    inbound.draw(g, 44);
    g.lineStyle(2, 0x33ff66, alpha * 0.85);
    g.strokeCircle(mx, my, this.moonRadius + 18);
  }

  private positionCraftPreview(spriteKey: string): void {
    this.lander.setVisible(false);
    const w = this.scale.width;
    const compact = this.scale.height < 480;
    const midX = w * 0.51;
    const midY = (this.earthPos.y + this.moonPos.y) * 0.5 + Math.sin(this.animTime * 2.0) * 5;

    const targetH = spriteKey === 'saturn_v' ? (compact ? 105 : 148) : compact ? 86 : 122;
    const scale = targetH / Math.max(128, this.craft.height);
    this.craft.setVisible(true).setPosition(midX, midY).setScale(scale).setRotation(0);

    // Subtle blueprint reticle box behind preview craft
    const fx = this.fxGfx;
    const boxW = compact ? 52 : 70;
    const boxH = targetH + 18;
    fx.lineStyle(1, 0x33ff66, 0.28);
    fx.strokeRect(midX - boxW / 2, midY - boxH / 2, boxW, boxH);
  }

  private positionCraftOnLaunch(
    l: LaunchTelemetryState,
    fx: Phaser.GameObjects.Graphics,
    ret: Phaser.GameObjects.Graphics
  ): void {
    const ex = this.earthPos.x;
    const ey = this.earthPos.y;
    const mx = this.moonPos.x;
    const my = this.moonPos.y;
    const p = l.progress;

    const pos = new Phaser.Math.Vector2();
    let angle = 0;
    this.lander.setVisible(false);

    if (l.profile === 'suborbital') {
      const curve = this.getSuborbitalCurve(ex, ey);
      curve.getPoint(p, pos);
      const tan = curve.getTangent(p);
      angle = Math.atan2(tan.y, tan.x) + Math.PI / 2;
    } else if (l.profile === 'leo') {
      const a = -Math.PI * 0.5 + p * Math.PI * 2.5;
      const r = this.earthRadius + 36;
      pos.set(ex + Math.cos(a) * r, ey + Math.sin(a) * r);
      angle = a + Math.PI;
    } else if (l.profile === 'rendezvous' || l.profile === 'docking') {
      const a = -Math.PI * 0.75 + p * Math.PI * 1.85;
      const r = Phaser.Math.Linear(this.earthRadius + 28, this.earthRadius + 52, Math.min(1, p * 1.35));
      pos.set(ex + Math.cos(a) * r, ey + Math.sin(a) * r);
      angle = a + Math.PI;
      if (p > 0.68 && l.willSucceed) {
        ret.lineStyle(2, 0x33ff66, 0.95);
        ret.strokeCircle(pos.x, pos.y, 18 + Math.sin(this.animTime * 12) * 3);
      }
    } else {
      const { outbound, inbound } = this.getLunarTransferCurves(ex, ey, mx, my);
      if (p < 0.48) {
        const t = p / 0.48;
        outbound.getPoint(t, pos);
        const tan = outbound.getTangent(t);
        angle = Math.atan2(tan.y, tan.x) + Math.PI / 2;
      } else if (p < 0.76) {
        const t = (p - 0.48) / 0.28;
        const a = -Math.PI / 2 + t * Math.PI;
        pos.set(mx + Math.cos(a) * (this.moonRadius + 18), my + Math.sin(a) * (this.moonRadius + 18));
        angle = a + Math.PI;

        // Apollo 11 Lunar Module descent animation!
        if (l.profile === 'lunar_landing' && l.willSucceed) {
          const descentT = Math.sin(t * Math.PI);
          const lmDist = Phaser.Math.Linear(this.moonRadius + 16, this.moonRadius + 2, descentT);
          const lmX = mx + Math.cos(0) * lmDist;
          const lmY = my;
          this.lander.setVisible(true).setPosition(lmX, lmY).setScale(0.16);
          fx.lineStyle(2, 0xffb833, 0.9);
          fx.lineBetween(lmX - 4, lmY, mx + this.moonRadius * 0.85, my);
          if (descentT > 0.85) {
            fx.fillStyle(0x33ff66, 0.45);
            fx.fillCircle(mx + this.moonRadius, my, 12);
          }
        }
      } else {
        const t = (p - 0.76) / 0.24;
        inbound.getPoint(t, pos);
        const tan = inbound.getTangent(t);
        angle = Math.atan2(tan.y, tan.x) + Math.PI / 2;
      }
    }

    const craftScale = 54 / Math.max(128, this.craft.height);
    this.craft.setVisible(true).setPosition(pos.x, pos.y).setScale(craftScale).setRotation(angle);

    // Exhaust plume & telemetry beacon pulse
    const flameColor = l.willSucceed || p < l.failAtProgress - 0.08 ? 0x33ff66 : 0xff4d4d;
    fx.fillStyle(flameColor, 0.35);
    fx.fillCircle(pos.x, pos.y, 14 + Math.sin(this.animTime * 18) * 3);
    fx.lineStyle(1.5, flameColor, 0.85);
    fx.strokeCircle(pos.x, pos.y, 20);
  }
}

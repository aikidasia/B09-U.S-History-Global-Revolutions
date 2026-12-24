import Phaser from 'phaser';
import type { TrailSimulation } from '../systems/simulation';
import type { TrailState } from '../types';

export function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as unknown as { renderNodes?: { getNode?: (k: string) => unknown } })
    ?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite') as
    | { _renderOptions: { wrapFrame: boolean } }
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
        uvMatrix: { quad: number[] };
      }
    | undefined;
  if (!submitter || !texturer || texturer._hwRepeatPatched) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (ctx, go, el) {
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
    submitter._renderOptions.wrapFrame = !hwRepeat;
    if (hwRepeat) {
      const q = this.uvMatrix.quad;
      q[1] = 1 - q[1];
      q[3] = 1 - q[3];
      q[5] = 1 - q[5];
      q[7] = 1 - q[7];
    }
  };
}

interface WeatherDrop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

interface DustPuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
}

export class TrailScene extends Phaser.Scene {
  private sim!: TrailSimulation;

  private bgPrairie!: Phaser.GameObjects.TileSprite;
  private bgMountains!: Phaser.GameObjects.TileSprite;
  private bgTrail!: Phaser.GameObjects.TileSprite;

  private riverGraphics!: Phaser.GameObjects.Graphics;
  private propLandmark!: Phaser.GameObjects.Image;
  private propSettlement!: Phaser.GameObjects.Image;
  private propBison!: Phaser.GameObjects.Image;
  private wagonSprite!: Phaser.GameObjects.Image;

  private fxGraphics!: Phaser.GameObjects.Graphics;
  private overlayGraphics!: Phaser.GameObjects.Graphics;
  private overlayBannerText!: Phaser.GameObjects.Text;
  private overlaySubText!: Phaser.GameObjects.Text;

  private scrollDist = 0;
  private animTime = 0;
  private weatherDrops: WeatherDrop[] = [];
  private dustPuffs: DustPuff[] = [];

  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'TrailScene' });
  }

  public bindSimulation(sim: TrailSimulation): void {
    this.sim = sim;
  }

  public preload(): void {
    this.load.image('bg_prairie', 'assets/backgrounds/bg_prairie.png');
    this.load.image('bg_mountains', 'assets/backgrounds/bg_mountains.png');
    this.load.image('bg_trail', 'assets/backgrounds/bg_foreground_trail.png');
    this.load.image('wagon', 'assets/sprites/wagon.png');
    this.load.image('bison_herd', 'assets/sprites/bison_herd.png');
    this.load.image('settlement', 'assets/sprites/settlement.png');
    this.load.image('landmark_rock', 'assets/sprites/landmark_rock.png');
  }

  public create(): void {
    this.scrollDist = 0;
    this.animTime = 0;
    this.weatherDrops = [];
    this.dustPuffs = [];

    const w = this.scale.width;
    const h = this.scale.height;

    // Parallax layers
    this.bgPrairie = this.add.tileSprite(0, 0, w, h, 'bg_prairie').setOrigin(0, 0).setDepth(1);
    this.bgMountains = this.add.tileSprite(0, 0, w, h, 'bg_mountains').setOrigin(0, 0).setDepth(2);

    // Midground river shimmer band
    this.riverGraphics = this.add.graphics().setDepth(3);

    // Midground scenic props (landmark, Indigenous encampment, bison herd)
    this.propLandmark = this.add
      .image(w * 0.85, h * 0.56, 'landmark_rock')
      .setOrigin(0.5, 1)
      .setDepth(4)
      .setVisible(false);

    this.propSettlement = this.add
      .image(w * 0.78, h * 0.64, 'settlement')
      .setOrigin(0.5, 1)
      .setDepth(5)
      .setVisible(false);

    this.propBison = this.add
      .image(w * 0.7, h * 0.66, 'bison_herd')
      .setOrigin(0.5, 1)
      .setDepth(6)
      .setVisible(false);

    // Foreground wildflower trail
    this.bgTrail = this.add.tileSprite(0, 0, w, h, 'bg_trail').setOrigin(0, 0).setDepth(7);

    // Hero covered wagon & oxen
    this.wagonSprite = this.add
      .image(w * 0.28, h * 0.74, 'wagon')
      .setOrigin(0.5, 0.92)
      .setDepth(8);

    // Dust & weather particle graphics
    this.fxGraphics = this.add.graphics().setDepth(9);

    // In-world Ecological & Diplomatic Overlay layer
    this.overlayGraphics = this.add.graphics().setDepth(10);
    this.overlayBannerText = this.add
      .text(w * 0.5, h * 0.22, '', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#fdf3dc',
        stroke: '#1d2c34',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(11)
      .setVisible(false);

    this.overlaySubText = this.add
      .text(w * 0.5, h * 0.27, '', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        color: '#f3d492',
        stroke: '#1d2c34',
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(11)
      .setVisible(false);

    // Seed weather drops
    for (let i = 0; i < 65; i++) {
      this.weatherDrops.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: -40 - Math.random() * 50,
        vy: 140 + Math.random() * 140,
        size: 1.5 + Math.random() * 2.5,
        alpha: 0.35 + Math.random() * 0.45,
      });
    }

    this.layoutScene(w, h);

    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layoutScene(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
        this.resizeHandler = undefined;
      }
    });
  }

  private layoutScene(w: number, h: number): void {
    const skyScale = Math.max(w / 2048, h / 1024);
    this.bgPrairie.setPosition(0, 0).setSize(w, h).setTileScale(skyScale, skyScale);

    // Mountains sit across the middle horizon
    const mScale = Math.max(w / 2048, (h * 0.72) / 1024);
    const mHeight = 1024 * mScale;
    this.bgMountains
      .setPosition(0, Math.round(h * 0.68 - mHeight * 0.72))
      .setSize(w, Math.round(mHeight))
      .setTileScale(mScale, mScale);

    // Foreground trail anchored along the bottom half so the dirt track sits around 72% height
    const tScale = Math.max(w / 2048, (h * 0.64) / 1024);
    const tHeight = 1024 * tScale;
    this.bgTrail
      .setPosition(0, Math.round(h - tHeight * 0.86))
      .setSize(w, Math.round(tHeight))
      .setTileScale(tScale, tScale);

    // Responsive wagon & prop sizing
    const wagonScale = Math.max(0.32, Math.min(0.68, h / 860));
    this.wagonSprite.setScale(wagonScale);
    this.wagonSprite.setPosition(w * 0.28, h * 0.78);

    const propScale = wagonScale * 0.92;
    this.propLandmark.setScale(propScale * 1.15);
    this.propSettlement.setScale(propScale * 0.85);
    this.propBison.setScale(propScale * 0.68);

    this.overlayBannerText.setPosition(w * 0.5, Math.max(92, h * 0.2));
    this.overlaySubText.setPosition(w * 0.5, Math.max(114, h * 0.25));
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.animTime += dt;

    if (this.sim) {
      this.sim.step(dt);
    }

    const st = this.sim?.state;
    const w = this.scale.width;
    const h = this.scale.height;

    const isTitleRolling = !st || st.screen === 'title' || st.screen === 'outfitting';
    const isMoving =
      isTitleRolling ||
      (st.screen === 'playing' && !st.paused && !st.activeEncounter && st.pace !== 'halt');

    const speed = isTitleRolling
      ? 52
      : !isMoving
        ? 0
        : st.pace === 'grueling'
          ? 112
          : 72;

    this.scrollDist += speed * dt;

    // Scroll parallax layers
    this.bgPrairie.tilePositionX = this.scrollDist * 0.12;
    this.bgMountains.tilePositionX = this.scrollDist * 0.34;
    this.bgTrail.tilePositionX = this.scrollDist * 1.05;

    // Raise mountain prominence as elevation climbs!
    if (st) {
      const elevNorm = Math.max(0, Math.min(1, (st.player.elevation - 800) / 7400));
      const mScale = Math.max(w / 2048, (h * 0.72) / 1024);
      const mHeight = 1024 * mScale;
      const targetY = Math.round(h * (0.72 - elevNorm * 0.16) - mHeight * 0.72);
      this.bgMountains.y = Phaser.Math.Linear(this.bgMountains.y, targetY, 0.05);
      this.applySeasonalTint(st);
    }

    // Gentle wagon suspension bob when moving
    const baseWagonY = h * 0.78;
    if (isMoving) {
      const bobFreq = st?.pace === 'grueling' ? 11 : 7.5;
      this.wagonSprite.y = baseWagonY + Math.sin(this.animTime * bobFreq) * 2.5;
      this.wagonSprite.rotation = Math.sin(this.animTime * (bobFreq * 0.5)) * 0.012;
      if (Math.random() < 0.35) {
        this.dustPuffs.push({
          x: this.wagonSprite.x - this.wagonSprite.displayWidth * 0.24,
          y: baseWagonY - 4 + (Math.random() - 0.5) * 8,
          vx: -speed * 0.65 - Math.random() * 20,
          vy: -12 - Math.random() * 16,
          r: 4 + Math.random() * 5,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.35,
        });
      }
    } else {
      this.wagonSprite.y = Phaser.Math.Linear(this.wagonSprite.y, baseWagonY, 0.15);
      this.wagonSprite.rotation = Phaser.Math.Linear(this.wagonSprite.rotation, 0, 0.15);
    }

    this.updateScenicProps(st, w, h);
    this.drawRiverBand(st, w, h);
    this.drawFx(st, dt, w, h);
    this.drawEcologicalOverlay(st, w, h);
  }

  private applySeasonalTint(st: TrailState): void {
    let skyTint = 0xffffff;
    if (st.weather === 'October Snow') {
      skyTint = 0xc5d8ea;
    } else if (st.weather === 'Autumn Chill') {
      skyTint = 0xf2dfc6;
    } else if (st.weather === 'Summer Heat' || st.weather === 'Dust Squall') {
      skyTint = 0xfff0d4;
    } else if (st.weather === 'Spring Rain') {
      skyTint = 0xd7e4ea;
    }
    this.bgPrairie.setTint(skyTint);
    this.bgMountains.setTint(st.weather === 'October Snow' ? 0xd9e8f5 : skyTint);
  }

  private updateScenicProps(st: TrailState | undefined, w: number, h: number): void {
    if (!st || st.screen === 'title' || st.screen === 'outfitting') {
      // Decorative distant bison herd on title panorama
      this.propBison.setVisible(true);
      const bx = ((w * 1.2 - (this.scrollDist * 0.42) % (w * 1.5)) + w * 1.5) % (w * 1.5) - w * 0.2;
      this.propBison.setPosition(bx, h * 0.64);
      this.propLandmark.setVisible(false);
      this.propSettlement.setVisible(false);
      return;
    }

    // Bison herd scrolling in midground when in bison territory
    if (st.bisonNearby) {
      this.propBison.setVisible(true);
      const bx = ((w * 1.15 - (this.scrollDist * 0.45) % (w * 1.45)) + w * 1.45) % (w * 1.45) - w * 0.15;
      this.propBison.setPosition(bx, h * 0.635 + Math.sin(this.animTime * 2) * 1.5);
    } else {
      this.propBison.setVisible(false);
    }

    // Indigenous encampment when near diplomatic milestone
    if (st.settlementNearby) {
      this.propSettlement.setVisible(true);
      this.propSettlement.setPosition(w * 0.74, h * 0.63);
    } else {
      this.propSettlement.setVisible(false);
    }

    // Sandstone landmark when near Chimney / Independence Rock
    if (st.landmarkNearby) {
      this.propLandmark.setVisible(true);
      this.propLandmark.setPosition(w * 0.66, h * 0.58);
    } else {
      this.propLandmark.setVisible(false);
    }
  }

  private drawRiverBand(st: TrailState | undefined, w: number, h: number): void {
    this.riverGraphics.clear();
    if (!st || !st.riverApproaching) return;

    const ry = h * 0.64;
    this.riverGraphics.fillStyle(0x3b7699, 0.72);
    this.riverGraphics.fillRect(0, ry, w, h * 0.055);

    this.riverGraphics.lineStyle(2, 0xc9e8f5, 0.55);
    for (let i = 0; i < 10; i++) {
      const rx = ((i * 170 - this.animTime * 55) % (w + 120) + w + 120) % (w + 120) - 60;
      const wy = ry + 6 + (i % 3) * 8;
      this.riverGraphics.beginPath();
      this.riverGraphics.moveTo(rx, wy);
      this.riverGraphics.lineTo(rx + 46, wy);
      this.riverGraphics.strokePath();
    }
  }

  private drawFx(st: TrailState | undefined, dt: number, w: number, h: number): void {
    this.fxGraphics.clear();

    // Wagon dust puffs
    for (let i = this.dustPuffs.length - 1; i >= 0; i--) {
      const p = this.dustPuffs[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.dustPuffs.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const alpha = (1 - p.life / p.maxLife) * 0.35;
      this.fxGraphics.fillStyle(0xd9c29c, alpha);
      this.fxGraphics.fillCircle(p.x, p.y, p.r * (1 + p.life * 1.4));
    }

    if (!st) return;

    // Seasonal weather particles
    const weather = st.weather;
    if (weather === 'Spring Rain' || weather === 'October Snow' || weather === 'Dust Squall') {
      for (const d of this.weatherDrops) {
        if (weather === 'Spring Rain') {
          d.x += d.vx * 1.4 * dt;
          d.y += d.vy * 2.1 * dt;
          this.fxGraphics.lineStyle(1.3, 0xc7dfee, d.alpha);
          this.fxGraphics.beginPath();
          this.fxGraphics.moveTo(d.x, d.y);
          this.fxGraphics.lineTo(d.x - 5, d.y + 13);
          this.fxGraphics.strokePath();
        } else if (weather === 'October Snow') {
          d.x += (d.vx * 0.6 + Math.sin(this.animTime * 2 + d.y * 0.02) * 24) * dt;
          d.y += d.vy * 0.55 * dt;
          this.fxGraphics.fillStyle(0xffffff, d.alpha + 0.2);
          this.fxGraphics.fillCircle(d.x, d.y, d.size + 0.6);
        } else if (weather === 'Dust Squall') {
          d.x += -220 * dt;
          d.y += Math.sin(this.animTime * 3 + d.x * 0.01) * 18 * dt;
          this.fxGraphics.fillStyle(0xcda671, d.alpha * 0.7);
          this.fxGraphics.fillCircle(d.x, d.y, d.size * 1.1);
        }

        if (d.y > h) {
          d.y = -10;
          d.x = Math.random() * (w + 120);
        }
        if (d.x < -20) {
          d.x = w + 15;
          d.y = Math.random() * h;
        }
      }
    }
  }

  private drawEcologicalOverlay(st: TrailState | undefined, w: number, h: number): void {
    this.overlayGraphics.clear();
    if (!st || !st.overlayEnabled || st.screen !== 'playing') {
      this.overlayBannerText.setVisible(false);
      this.overlaySubText.setVisible(false);
      return;
    }

    // Subtle cartographic teal wash over the world
    this.overlayGraphics.fillStyle(0x162b36, 0.24);
    this.overlayGraphics.fillRect(0, 0, w, h);

    // Cartographic longitude survey lines
    this.overlayGraphics.lineStyle(1, 0xf3c878, 0.22);
    const gridSpacing = 120;
    const offset = -(this.scrollDist * 0.5) % gridSpacing;
    for (let x = offset; x < w; x += gridSpacing) {
      this.overlayGraphics.beginPath();
      this.overlayGraphics.moveTo(x, 60);
      this.overlayGraphics.lineTo(x, h - 110);
      this.overlayGraphics.strokePath();
    }

    // Treaty boundary beacon line rising from the horizon
    const treatyX = w * 0.62;
    this.overlayGraphics.lineStyle(2.5, 0xf3c878, 0.85);
    this.overlayGraphics.beginPath();
    this.overlayGraphics.moveTo(treatyX, h * 0.32);
    this.overlayGraphics.lineTo(treatyX, h * 0.78);
    this.overlayGraphics.strokePath();
    this.overlayGraphics.fillStyle(0xf3c878, 0.9);
    this.overlayGraphics.fillCircle(treatyX, h * 0.32, 6);

    // Bison migration corridor curved dashed arcs across the plains
    if (st.territory.bisonDensity >= 0.25) {
      const corridorColor = st.impact.bisonDisruption > 55 ? 0xe06d53 : 0x7dd49b;
      this.overlayGraphics.lineStyle(2.5, corridorColor, 0.78);
      const yMid = h * 0.56;
      for (let seg = 0; seg < 10; seg++) {
        const sx = w * 0.14 + seg * (w * 0.075);
        const sy = yMid + Math.sin(seg * 0.6 + this.animTime * 1.8) * 14;
        this.overlayGraphics.beginPath();
        this.overlayGraphics.moveTo(sx, sy);
        this.overlayGraphics.lineTo(sx + w * 0.04, sy + Math.cos(seg * 0.6) * 5);
        this.overlayGraphics.strokePath();
      }
    }

    // Grazing footprint indicator strip along the dirt trail
    const grazingColor =
      st.impact.grazingFootprint < 35
        ? 0x62c484
        : st.impact.grazingFootprint < 68
          ? 0xe8b24a
          : 0xd9534f;
    this.overlayGraphics.fillStyle(grazingColor, 0.32);
    this.overlayGraphics.fillRect(0, h * 0.72, w, 16);

    // Territory header directly on the panoramic map
    const logged = st.impact.loggedTerritories.includes(st.territory.id);
    this.overlayBannerText
      .setText(`${st.territory.name.toUpperCase()}  ${logged ? '✓ SURVEYED' : '• UNLOGGED'}`)
      .setVisible(true);
    this.overlaySubText
      .setText(`${st.territory.nations}  |  Bison Corridor Density: ${Math.round(st.territory.bisonDensity * 100)}%`)
      .setVisible(true);
  }
}

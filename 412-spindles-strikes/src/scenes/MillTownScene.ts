import Phaser from 'phaser';
import type { MillSimulation } from '../sim/simulation';

interface WorkerAgent {
  sprite: Phaser.GameObjects.Image;
  homeX: number;
  homeY: number;
  workX: number;
  workY: number;
  protestX: number;
  protestY: number;
  phase: number;
  speed: number;
  baseScale: number;
}

interface RippleMote {
  gfx: Phaser.GameObjects.Ellipse;
  t: number;
  speed: number;
  lane: 'river' | 'canal';
}

interface SmokePuff {
  gfx: Phaser.GameObjects.Arc;
  x: number;
  y: number;
  vy: number;
  vx: number;
  life: number;
  maxLife: number;
}

const WORLD_W = 2048;
const WORLD_H = 1024;

export class MillTownScene extends Phaser.Scene {
  private sim!: MillSimulation;
  private onHighlightCard?: (cardId: string) => void;

  private waterwheel!: Phaser.GameObjects.Image;
  private looms: Phaser.GameObjects.Image[] = [];
  private loomBaseY: number[] = [];
  private boardinghouses: Phaser.GameObjects.Image[] = [];
  private workers: WorkerAgent[] = [];
  private ripples: RippleMote[] = [];
  private smokePuffs: SmokePuff[] = [];
  private protestBanner!: Phaser.GameObjects.Container;
  private protestBannerText!: Phaser.GameObjects.Text;
  private duskOverlay!: Phaser.GameObjects.Rectangle;
  private floatingTexts: Array<{ text: Phaser.GameObjects.Text; vy: number; life: number }> = [];

  private simTime = 0;
  private smokeTimer = 0;
  private loomSfxTimer = 0;
  private resizeHandler?: () => void;

  constructor() {
    super('MillTownScene');
  }

  public bindSimulation(sim: MillSimulation, onHighlightCard?: (cardId: string) => void): void {
    this.sim = sim;
    this.onHighlightCard = onHighlightCard;
  }

  public preload(): void {
    this.load.image('bg_town', 'assets/backgrounds/mill_town_bg.png');
    this.load.image('mill_building', 'assets/sprites/mill_building.png');
    this.load.image('waterwheel', 'assets/sprites/waterwheel.png');
    this.load.image('loom', 'assets/sprites/loom.png');
    this.load.image('boardinghouse', 'assets/sprites/boardinghouse.png');
    this.load.image('worker', 'assets/sprites/worker.png');
    this.load.image('worker_protest', 'assets/sprites/worker_protest.png');
  }

  public create(): void {
    this.looms = [];
    this.loomBaseY = [];
    this.boardinghouses = [];
    this.workers = [];
    this.ripples = [];
    this.smokePuffs = [];
    this.floatingTexts = [];
    this.simTime = 0;
    this.smokeTimer = 0;
    this.loomSfxTimer = 0;

    // 1. Background terrain map
    const bg = this.add.image(WORLD_W / 2, WORLD_H / 2, 'bg_town').setOrigin(0.5);
    bg.setDisplaySize(WORLD_W, WORLD_H);
    bg.setDepth(0);

    // 2. Animated river & canal water ripples
    for (let i = 0; i < 28; i++) {
      const lane = i < 18 ? 'river' : 'canal';
      const w = lane === 'river' ? Phaser.Math.Between(16, 36) : Phaser.Math.Between(10, 20);
      const h = lane === 'river' ? 5 : 4;
      const gfx = this.add.ellipse(0, 0, w, h, 0xdff1f7, lane === 'river' ? 0.36 : 0.48);
      gfx.setRotation(-1.12);
      gfx.setDepth(2);
      this.ripples.push({
        gfx,
        t: Math.random(),
        speed: 0.08 + Math.random() * 0.06,
        lane,
      });
    }

    // 3. Waterwheel mounted in the stone millrace canal beside the sluice gate
    this.waterwheel = this.add
      .image(555, 558, 'waterwheel')
      .setOrigin(0.5)
      .setScale(0.72)
      .setDepth(12)
      .setInteractive({ useHandCursor: true });

    this.waterwheel.on('pointerdown', () => {
      this.pulseSprite(this.waterwheel);
      this.onHighlightCard?.('card-flow');
    });

    // 4. Red Brick Mill Building (cutaway interior) right next to the canal
    const mill = this.add
      .image(880, 485, 'mill_building')
      .setOrigin(0.5)
      .setScale(0.95)
      .setDepth(10)
      .setInteractive({ useHandCursor: true });

    mill.on('pointerdown', () => {
      this.pulseSprite(mill);
      this.onHighlightCard?.('card-hours');
    });

    // 5. Six Power Looms inside the cutaway oak mill floor
    const loomPositions: Array<[number, number]> = [
      [795, 455],
      [885, 435],
      [975, 415],
      [815, 555],
      [905, 535],
      [995, 515],
    ];
    for (const [lx, ly] of loomPositions) {
      const loom = this.add
        .image(lx, ly, 'loom')
        .setOrigin(0.5, 0.7)
        .setScale(0.32)
        .setDepth(14 + Math.round(ly / 50))
        .setInteractive({ useHandCursor: true });
      loom.on('pointerdown', () => {
        this.pulseSprite(loom);
        this.onHighlightCard?.('card-flow');
      });
      this.looms.push(loom);
      this.loomBaseY.push(ly);
    }

    // 6. Three Worker Boardinghouses neatly placed on the 3 right-side grass plots
    const housePositions: Array<[number, number]> = [
      [1650, 275],
      [1655, 520],
      [1655, 765],
    ];
    for (const [hx, hy] of housePositions) {
      const house = this.add
        .image(hx, hy, 'boardinghouse')
        .setOrigin(0.5, 0.65)
        .setScale(0.72)
        .setDepth(15 + Math.round(hy / 60))
        .setInteractive({ useHandCursor: true });
      house.on('pointerdown', () => {
        this.pulseSprite(house);
        this.onHighlightCard?.('card-housing');
      });
      this.boardinghouses.push(house);
    }

    // 7. Ten Mill Workers walking between boardinghouses, looms, and courtyard protests
    const protestSpots: Array<[number, number]> = [
      [1155, 450],
      [1215, 495],
      [1175, 550],
      [1245, 540],
      [1130, 600],
      [1200, 625],
      [1265, 600],
      [1310, 520],
      [1285, 455],
      [1225, 420],
    ];
    const workSpots: Array<[number, number]> = [
      [815, 480],
      [905, 460],
      [995, 440],
      [835, 580],
      [925, 560],
      [1015, 540],
      [1070, 515],
      [1110, 575],
      [760, 525],
      [1045, 470],
    ];

    for (let i = 0; i < 10; i++) {
      const house = housePositions[i % housePositions.length];
      const homeX = house[0] - 115 + (i % 3) * 26;
      const homeY = house[1] + 55 + ((i * 17) % 36);
      const baseScale = 0.34;
      const sprite = this.add
        .image(homeX, homeY, 'worker')
        .setOrigin(0.5, 0.92)
        .setScale(baseScale)
        .setDepth(30);

      this.workers.push({
        sprite,
        homeX,
        homeY,
        workX: workSpots[i][0],
        workY: workSpots[i][1],
        protestX: protestSpots[i][0],
        protestY: protestSpots[i][1],
        phase: i * 0.7,
        speed: 95 + (i % 4) * 14,
        baseScale,
      });
    }

    // 8. Courtyard Protest Banner (visible during Turn-Out or Rent Strike)
    const bannerBg = this.add.rectangle(0, 0, 260, 42, 0x8f3524, 0.94).setStrokeStyle(3, 0xdfba6a);
    this.protestBannerText = this.add
      .text(0, 0, 'TURN-OUT: 10 HOURS!', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '20px',
        fontStyle: 'bold',
        color: '#fff6e8',
      })
      .setOrigin(0.5);
    this.protestBanner = this.add.container(1215, 375, [bannerBg, this.protestBannerText]);
    this.protestBanner.setDepth(55);
    this.protestBanner.setVisible(false);

    // 9. Subtle warm dawn/dusk lighting tint over the town
    this.duskOverlay = this.add
      .rectangle(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, 0x2a1c36, 0)
      .setDepth(60);

    // Listen to cloth bolt events for floating +1 Bolt / +$ callouts
    if (this.sim) {
      this.sim.on('bolt-woven', this.onBoltWoven, this);
    }

    // Responsive camera framing
    this.fitCamera();
    this.resizeHandler = () => this.fitCamera();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
      if (this.sim) {
        this.sim.off('bolt-woven', this.onBoltWoven, this);
      }
    });
  }

  private fitCamera(): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const vw = this.scale.width || window.innerWidth;
    const vh = this.scale.height || window.innerHeight;
    // Cover-fit slightly zoomed so the full town courtyard, canal, and boardinghouses stay framed cleanly
    const scaleX = vw / WORLD_W;
    const scaleY = vh / WORLD_H;
    const zoom = Math.max(scaleX, scaleY);
    cam.setZoom(zoom);
    cam.centerOn(WORLD_W * 0.52, WORLD_H * 0.51);
  }

  private pulseSprite(target: Phaser.GameObjects.Image): void {
    const sx = target.scaleX;
    const sy = target.scaleY;
    this.tweens.add({
      targets: target,
      scaleX: sx * 1.05,
      scaleY: sy * 1.05,
      duration: 90,
      yoyo: true,
      ease: 'Quad.easeOut',
    });
  }

  private onBoltWoven(count: number): void {
    if (!this.scene.isActive()) return;
    const x = 900 + Phaser.Math.Between(-75, 75);
    const y = 430 + Phaser.Math.Between(-25, 25);
    const price = Math.round(count * this.sim.getSnapshot().clothPrice);
    const txt = this.add
      .text(x, y, `+${count} Bolt · +$${price}`, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '22px',
        fontStyle: 'bold',
        color: '#fff6de',
        stroke: '#3a2210',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(70);
    this.floatingTexts.push({ text: txt, vy: -38, life: 1.1 });
  }

  public update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 0.1);
    this.simTime += dt;

    // Step simulation if active
    if (this.sim) {
      this.sim.step(dt);
    }

    const snap = this.sim?.getSnapshot();
    const isPlaying = snap?.screen === 'playing';
    const effFlow = snap ? snap.effectiveWaterFlow : 1;
    const inShift = snap ? snap.inShift : true;
    const protesting = snap ? snap.strikeActive || snap.rentStrikeActive : false;
    const loomsRunning = (!snap || (inShift && !snap.strikeActive)) && (!snap || !snap.paused);
    const flowFactor = [0.55, 1.0, 1.55, 2.15][effFlow] ?? 1.0;

    // 1. Animate river & canal ripples flowing top-right to bottom-left along the diagonal channel
    for (const r of this.ripples) {
      const rate = r.speed * (r.lane === 'canal' ? flowFactor : 0.85 + flowFactor * 0.25);
      r.t = (r.t + dt * rate) % 1;
      if (r.lane === 'river') {
        const baseX = 530 - r.t * 430;
        const baseY = 20 + r.t * 980;
        const jitter = Math.sin(r.t * 14 + r.speed * 40) * 48;
        r.gfx.setPosition(baseX + jitter, baseY);
      } else {
        const baseX = 765 - r.t * 420;
        const baseY = 20 + r.t * 980;
        r.gfx.setPosition(baseX, baseY);
      }
      r.gfx.setAlpha(snap && snap.droughtDaysLeft > 0 ? 0.18 : r.lane === 'canal' ? 0.5 : 0.34);
    }

    // 2. Rotate waterwheel smoothly
    if (this.waterwheel && (!snap || !snap.paused)) {
      const wheelSpeed = (snap?.droughtDaysLeft ? 0.45 : 1.0) * flowFactor * 1.15;
      this.waterwheel.rotation += dt * wheelSpeed;
    }

    // 3. Animate looms (rhythmic shuttle clack vibration)
    for (let i = 0; i < this.looms.length; i++) {
      const loom = this.looms[i];
      if (loomsRunning) {
        const freq = 9 + effFlow * 5;
        const amp = 1.6 + effFlow * 0.8;
        loom.y = this.loomBaseY[i] + Math.sin(this.simTime * freq + i * 1.4) * amp;
        if (snap && snap.loomWear >= 65) {
          loom.setTint(0xffbfa3);
        } else {
          loom.clearTint();
        }
      } else {
        loom.y = this.loomBaseY[i];
        loom.clearTint();
      }
    }

    // Subtle periodic loom clack audio when playing and running
    if (isPlaying && loomsRunning && !snap.activeModal) {
      this.loomSfxTimer += dt * flowFactor;
      if (this.loomSfxTimer >= 2.2) {
        this.loomSfxTimer = 0;
        this.sim.emit('sfx', 'loom');
      }
    }

    // 4. Smoke puffs from boardinghouse chimneys (cozy white when well-kept) & hot looms (dark gray when worn)
    this.smokeTimer += dt;
    if (this.smokeTimer >= 0.35) {
      this.smokeTimer = 0;
      const housingGood = !snap || snap.housingTier >= 1;
      if (housingGood && this.boardinghouses.length > 0) {
        const bh = this.boardinghouses[Math.floor(Math.random() * this.boardinghouses.length)];
        const puff = this.add.circle(bh.x - 18, bh.y - 110, 7, 0xf6f0e4, 0.42).setDepth(45);
        this.smokePuffs.push({
          gfx: puff,
          x: puff.x,
          y: puff.y,
          vx: 10 + Math.random() * 8,
          vy: -22 - Math.random() * 10,
          life: 0,
          maxLife: 2.2,
        });
      }
      if (snap && snap.loomWear >= 55 && loomsRunning) {
        const l = this.looms[Math.floor(Math.random() * this.looms.length)];
        const puff = this.add.circle(l.x, l.y - 25, 6, 0x5c4a3e, 0.5).setDepth(45);
        this.smokePuffs.push({
          gfx: puff,
          x: puff.x,
          y: puff.y,
          vx: (Math.random() - 0.5) * 14,
          vy: -28,
          life: 0,
          maxLife: 1.4,
        });
      }
    }

    for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
      const p = this.smokePuffs[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.gfx.destroy();
        this.smokePuffs.splice(i, 1);
      } else {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const frac = p.life / p.maxLife;
        p.gfx.setPosition(p.x, p.y);
        p.gfx.setScale(1 + frac * 1.4);
        p.gfx.setAlpha(0.45 * (1 - frac));
      }
    }

    // 5. Move mill workers between boardinghouses, mill looms, and courtyard protests
    const wantProtest = protesting;
    const wantWork = !wantProtest && inShift;

    for (const w of this.workers) {
      const targetX = wantProtest ? w.protestX : wantWork ? w.workX : w.homeX;
      const targetY = wantProtest ? w.protestY : wantWork ? w.workY : w.homeY;

      const dx = targetX - w.sprite.x;
      const dy = targetY - w.sprite.y;
      const dist = Math.hypot(dx, dy);

      const desiredTex = wantProtest ? 'worker_protest' : 'worker';
      if (w.sprite.texture.key !== desiredTex) {
        w.sprite.setTexture(desiredTex);
      }

      if (dist > 4) {
        const step = Math.min(dist, w.speed * dt * (snap?.speedMultiplier ?? 1));
        w.sprite.x += (dx / dist) * step;
        w.sprite.y += (dy / dist) * step;
        w.sprite.setFlipX(dx < -2);
        const bob = Math.abs(Math.sin(this.simTime * 8 + w.phase)) * 3;
        w.sprite.setScale(w.baseScale, w.baseScale * (1 + bob * 0.012));
      } else {
        if (wantProtest) {
          const chantBob = Math.abs(Math.sin(this.simTime * 5.5 + w.phase)) * 0.04;
          w.sprite.setScale(w.baseScale, w.baseScale * (1 + chantBob));
        } else {
          w.sprite.setScale(w.baseScale);
        }
      }
      w.sprite.setDepth(20 + Math.round(w.sprite.y / 25));
    }

    // 6. Protest banner visibility
    if (this.protestBanner) {
      this.protestBanner.setVisible(wantProtest);
      if (wantProtest) {
        this.protestBannerText.setText(
          snap?.rentStrikeActive ? 'RENT STRIKE · SIT-IN!' : 'TURN-OUT: 10 HOURS!'
        );
        this.protestBanner.y = 375 + Math.sin(this.simTime * 3.5) * 4;
      }
    }

    // 7. Dusk / dawn warm tint tied to clockwork hour
    if (this.duskOverlay && snap) {
      const h = snap.hour;
      let alpha = 0;
      if (h < 6) alpha = (6 - h) * 0.045;
      else if (h > 18) alpha = Math.min(0.28, (h - 18) * 0.045);
      this.duskOverlay.setAlpha(alpha);
    }

    // 8. Floating cloth bolt popups
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life -= dt;
      if (ft.life <= 0) {
        ft.text.destroy();
        this.floatingTexts.splice(i, 1);
      } else {
        ft.text.y += ft.vy * dt;
        ft.text.setAlpha(Math.min(1, ft.life * 1.4));
      }
    }
  }
}

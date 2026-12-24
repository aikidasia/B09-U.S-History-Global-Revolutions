import Phaser from 'phaser';
import type { CampaignSim } from '../systems/simulation';
import type { MarchAudio } from '../systems/audio';

interface AnimMeta {
  origin: [number, number];
  cycleSeconds: number;
  strideHeights: number;
}

interface CompanionActor {
  sprite: Phaser.GameObjects.Sprite;
  kind: 'marcher' | 'woman';
  offsetX: number;
  offsetY: number;
  minCoalition: number;
  currentState: 'walk' | 'idle';
}

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
}

export class MarchScene extends Phaser.Scene {
  private sim!: CampaignSim;
  private audio!: MarchAudio;
  private onReadyCallback?: () => void;

  private skyFar!: Phaser.GameObjects.TileSprite;
  private dandiSea!: Phaser.GameObjects.TileSprite;
  private villagesMid!: Phaser.GameObjects.TileSprite;
  private roadGround!: Phaser.GameObjects.TileSprite;

  private organizer!: Phaser.GameObjects.Sprite;
  private organizerState: 'walk' | 'idle' = 'walk';
  private companions: CompanionActor[] = [];

  private blockadeGroup!: Phaser.GameObjects.Container;
  private barricadeSprite!: Phaser.GameObjects.Image;
  private constableA!: Phaser.GameObjects.Sprite;
  private constableB!: Phaser.GameObjects.Sprite;

  private weatherOverlay!: Phaser.GameObjects.Rectangle;
  private rainGraphics!: Phaser.GameObjects.Graphics;
  private campGlow!: Phaser.GameObjects.Arc;
  private dustGraphics!: Phaser.GameObjects.Graphics;
  private khadiBadges: Phaser.GameObjects.Image[] = [];

  private rainDrops: RainDrop[] = [];
  private dustParticles: Array<{ x: number; y: number; vx: number; vy: number; life: number; maxLife: number }> = [];
  private dustTimer = 0;
  private worldScroll = 0;
  private animMetas: Record<string, AnimMeta> = {};
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MarchScene' });
  }

  public bindSystems(sim: CampaignSim, audio: MarchAudio, onReady: () => void): void {
    this.sim = sim;
    this.audio = audio;
    this.onReadyCallback = onReady;
  }

  public preload(): void {
    const startBtn = document.getElementById('btn-start-game') as HTMLButtonElement | null;
    this.load.on('progress', (val: number) => {
      if (startBtn && startBtn.disabled) {
        startBtn.textContent = `Preparing the Road… ${Math.round(val * 100)}%`;
      }
    });

    this.load.image('gujarat_sky_far', 'assets/backgrounds/gujarat_sky_far.png');
    this.load.image('gujarat_villages_mid', 'assets/backgrounds/gujarat_villages_mid.png');
    this.load.image('gujarat_road_ground', 'assets/backgrounds/gujarat_road_ground.png');
    this.load.image('dandi_seashore_bg', 'assets/backgrounds/dandi_seashore_bg.png');
    this.load.image('charkha_wheel', 'assets/sprites/charkha_wheel.png');
    this.load.image('barricade', 'assets/sprites/barricade.png');

    // Load animated character packs
    this.load.pack('organizer_walk_pack', 'assets/organizer_walk/pack.json');
    this.load.pack('organizer_idle_pack', 'assets/organizer_idle/pack.json');
    this.load.pack('marcher_walk_pack', 'assets/marcher_walk/pack.json');
    this.load.pack('marcher_idle_pack', 'assets/marcher_idle/pack.json');
    this.load.pack('woman_walk_pack', 'assets/woman_walk/pack.json');
    this.load.pack('constable_idle_pack', 'assets/constable_idle/pack.json');
  }

  public create(): void {
    this.readAnimMetadata();

    const w = this.scale.width;
    const h = this.scale.height;

    // 1. Parallax Background Layers
    this.skyFar = this.add.tileSprite(0, 0, w, h, 'gujarat_sky_far').setOrigin(0, 0).setDepth(0);
    this.dandiSea = this.add.tileSprite(0, 0, w, h, 'dandi_seashore_bg').setOrigin(0, 0).setDepth(1).setAlpha(0);
    this.villagesMid = this.add.tileSprite(0, 0, w, h, 'gujarat_villages_mid').setOrigin(0, 0).setDepth(2);
    this.roadGround = this.add.tileSprite(0, 0, w, h, 'gujarat_road_ground').setOrigin(0, 0).setDepth(3);

    // Subtle floating charkha badges along passing village layer
    this.khadiBadges = [];
    for (let i = 0; i < 4; i++) {
      const badge = this.add.image(0, 0, 'charkha_wheel').setDepth(4).setAlpha(0);
      this.khadiBadges.push(badge);
    }

    // Warm campfire dusk glow (visible only during Camp & Rest)
    this.campGlow = this.add.circle(w * 0.44, h * 0.72, 90, 0xf2a141, 0).setDepth(4);

    // 2. Dust particles beneath sandals
    this.dustGraphics = this.add.graphics().setDepth(5);

    // 3. Marching Column (Companions + Lead Organizer)
    this.companions = [];
    const companionSpecs: Array<{ kind: 'marcher' | 'woman'; dx: number; dy: number; minCoalition: number }> = [
      { kind: 'woman', dx: -82, dy: -6, minCoalition: 0 },
      { kind: 'marcher', dx: -148, dy: 4, minCoalition: 0 },
      { kind: 'woman', dx: -218, dy: -8, minCoalition: 110 },
      { kind: 'marcher', dx: -282, dy: 6, minCoalition: 155 },
      { kind: 'woman', dx: -348, dy: -4, minCoalition: 210 },
      { kind: 'marcher', dx: -412, dy: 5, minCoalition: 270 },
    ];

    for (const spec of companionSpecs) {
      const initAnim = spec.kind === 'woman' ? 'woman_walk' : 'marcher_walk';
      const spr = this.add.sprite(0, 0, `${initAnim}__f000`).setDepth(6 + (spec.dy > 0 ? 1 : 0));
      this.applyAnim(spr, initAnim);
      this.companions.push({
        sprite: spr,
        kind: spec.kind,
        offsetX: spec.dx,
        offsetY: spec.dy,
        minCoalition: spec.minCoalition,
        currentState: 'walk',
      });
    }

    this.organizer = this.add.sprite(0, 0, 'organizer_walk__f000').setDepth(8);
    this.organizerState = 'walk';
    this.applyAnim(this.organizer, 'organizer_walk');

    // 4. Police Blockade (Timber Barricade + 2 Constables facing left)
    this.blockadeGroup = this.add.container(w + 220, 0).setDepth(9);
    this.barricadeSprite = this.add.image(-32, 0, 'barricade').setOrigin(0.5, 0.92).setScale(0.54);
    this.constableA = this.add.sprite(36, 4, 'constable_idle__f000');
    this.applyAnim(this.constableA, 'constable_idle');
    this.constableB = this.add.sprite(96, -8, 'constable_idle__f000');
    this.applyAnim(this.constableB, 'constable_idle');
    this.blockadeGroup.add([this.barricadeSprite, this.constableB, this.constableA]);

    // 5. Weather Atmosphere Tint & Monsoon Rain Layer
    this.weatherOverlay = this.add
      .rectangle(0, 0, w, h, 0x1d314a, 0)
      .setOrigin(0, 0)
      .setDepth(12);
    this.rainGraphics = this.add.graphics().setDepth(13);

    this.initRainDrops(w, h);

    // Direct canvas tap interaction: gentle khadi spin pulse on click/tap
    this.input.on('pointerdown', () => {
      if (this.sim.state.screen === 'playing') {
        this.audio.unlockAndStartBgm();
        this.sim.spinWheel();
      }
    });

    // Listen for spinPulse to sparkle a khadi icon above the organizer
    this.sim.on('spinPulse', this.onSpinPulse, this);

    this.handleResize(this.scale.gameSize);
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => this.handleResize(gameSize);
    this.scale.on('resize', this.resizeHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
      this.sim.off('spinPulse', this.onSpinPulse, this);
    });

    if (this.onReadyCallback) {
      this.onReadyCallback();
    }
  }

  private readAnimMetadata(): void {
    const keys = [
      'organizer_walk',
      'organizer_idle',
      'marcher_walk',
      'marcher_idle',
      'woman_walk',
      'constable_idle',
    ];
    for (const k of keys) {
      const json = this.cache.json.get(`${k}__anims`) as
        | { origin?: [number, number]; cycleSeconds?: number; strideHeights?: number }
        | undefined;
      this.animMetas[k] = {
        origin: json?.origin ?? [0.5, 0.96],
        cycleSeconds: json?.cycleSeconds ?? 0.95,
        strideHeights: json?.strideHeights ?? 0.9,
      };
    }
  }

  private applyAnim(sprite: Phaser.GameObjects.Sprite, key: string): void {
    const meta = this.animMetas[key] ?? { origin: [0.5, 0.96], cycleSeconds: 0.95, strideHeights: 0.9 };
    sprite.setOrigin(meta.origin[0], meta.origin[1]);
    if (this.anims.exists(key)) {
      sprite.play(key, true);
    }
  }

  private initRainDrops(w: number, h: number): void {
    this.rainDrops = [];
    for (let i = 0; i < 95; i++) {
      this.rainDrops.push({
        x: Math.random() * (w + 160),
        y: Math.random() * h,
        len: 14 + Math.random() * 14,
        speed: 440 + Math.random() * 240,
      });
    }
  }

  private onSpinPulse(): void {
    if (!this.organizer) return;
    const pulse = this.add
      .image(this.organizer.x + 12, this.organizer.y - 125 * this.organizer.scaleY, 'charkha_wheel')
      .setDepth(14)
      .setScale(0.18)
      .setAlpha(0.95);
    this.tweens.add({
      targets: pulse,
      y: pulse.y - 42,
      angle: 140,
      alpha: 0,
      duration: 620,
      ease: 'Cubic.Out',
      onComplete: () => pulse.destroy(),
    });
  }

  private handleResize(gameSize: Phaser.Structs.Size): void {
    const w = Math.max(320, gameSize.width);
    const h = Math.max(240, gameSize.height);

    // Scale backgrounds so 1024px-tall textures fill viewport height cleanly
    const bgScale = h / 1024;
    const tileW = Math.ceil(w / bgScale) + 2;

    this.skyFar.setPosition(0, 0).setSize(tileW, 1024).setScale(bgScale);
    this.dandiSea.setPosition(0, 0).setSize(tileW, 1024).setScale(bgScale);
    this.villagesMid.setPosition(0, 0).setSize(tileW, 1024).setScale(bgScale);
    this.roadGround.setPosition(0, 0).setSize(tileW, 1024).setScale(bgScale);

    this.weatherOverlay.setPosition(0, 0).setSize(w, h);

    // Road walking baseline sits squarely on the ochre country road above the bottom dock
    const isShort = h < 440;
    const roadY = isShort ? h * 0.77 : h * 0.815;
    const charScale = Phaser.Math.Clamp(h / 760, 0.56, 1.05);

    const orgX = w * 0.56;
    this.organizer.setPosition(orgX, roadY).setScale(charScale);

    for (const c of this.companions) {
      c.sprite
        .setPosition(orgX + c.offsetX * charScale, roadY + c.offsetY * charScale)
        .setScale(charScale * 0.96);
    }

    this.blockadeGroup.setScale(charScale);
    this.blockadeGroup.y = roadY;
    this.campGlow.setPosition(orgX - 55 * charScale, roadY - 26 * charScale);

    this.initRainDrops(w, h);
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    const s = this.sim.state;

    // Advance simulation & ambient audio
    this.sim.step(dt);
    this.audio.updateAmbient(dt, s);

    // Determine scroll speed
    let scrollSpeed = 0;
    if (s.screen === 'title') {
      scrollSpeed = 48; // Live strolling world behind title
    } else if (s.screen === 'playing') {
      if (s.pace === 'steady') scrollSpeed = 76;
      else if (s.pace === 'brisk') scrollSpeed = 122;
      else scrollSpeed = 0;
      if (s.weather === 'monsoon') scrollSpeed *= 0.72;
    }

    const isWalking = scrollSpeed > 1;
    this.worldScroll += scrollSpeed * dt;

    // Parallax scrolling
    const bgScale = this.scale.height / 1024;
    const invScale = 1 / Math.max(0.2, bgScale);
    this.skyFar.tilePositionX = this.worldScroll * 0.12 * invScale;
    this.dandiSea.tilePositionX = this.worldScroll * 0.16 * invScale;
    this.villagesMid.tilePositionX = this.worldScroll * 0.45 * invScale;
    this.roadGround.tilePositionX = this.worldScroll * 1.0 * invScale;

    // Smoothly transition to Dandi Seashore backdrop from Mile 212 to 240
    const dandiAlpha = Phaser.Math.Clamp((s.miles - 212) / 26, 0, 1);
    this.dandiSea.setAlpha(dandiAlpha);
    this.villagesMid.setAlpha(1 - dandiAlpha * 0.85);
    this.roadGround.setAlpha(1 - dandiAlpha * 0.45);

    // Update Organizer animation & gait timeScale
    const targetOrgState: 'walk' | 'idle' = isWalking ? 'walk' : 'idle';
    if (this.organizerState !== targetOrgState) {
      this.organizerState = targetOrgState;
      this.applyAnim(this.organizer, targetOrgState === 'walk' ? 'organizer_walk' : 'organizer_idle');
    }
    if (targetOrgState === 'walk') {
      const meta = this.animMetas['organizer_walk'];
      const onScreenH = 200 * this.organizer.scaleY;
      const rate = (scrollSpeed * meta.cycleSeconds) / (meta.strideHeights * Math.max(80, onScreenH));
      this.organizer.anims.timeScale = Phaser.Math.Clamp(rate * 1.45, 0.75, 1.8);
    } else {
      this.organizer.anims.timeScale = 1;
    }

    // Update Companion Marchers visibility & animation
    for (const c of this.companions) {
      const visible = s.screen === 'title' ? c.minCoalition === 0 : s.coalition >= c.minCoalition;
      c.sprite.setVisible(visible);
      if (!visible) continue;

      const desired: 'walk' | 'idle' = isWalking ? 'walk' : 'idle';
      if (c.currentState !== desired) {
        c.currentState = desired;
        if (c.kind === 'marcher') {
          this.applyAnim(c.sprite, desired === 'walk' ? 'marcher_walk' : 'marcher_idle');
        } else {
          // Woman marcher pauses gracefully on frame 0 when idle
          if (desired === 'walk') {
            this.applyAnim(c.sprite, 'woman_walk');
          } else {
            c.sprite.anims.pause(c.sprite.anims.currentAnim?.frames[0]);
          }
        }
      }
      if (desired === 'walk') {
        c.sprite.anims.timeScale = this.organizer.anims.timeScale * 0.96;
      } else {
        c.sprite.anims.timeScale = 1;
      }
    }

    // Floating spinning-wheel icons over passing villages when circles > 1
    const w = this.scale.width;
    const h = this.scale.height;
    const activeBadges = Math.min(this.khadiBadges.length, Math.max(0, s.spinningCircles - 1));
    for (let i = 0; i < this.khadiBadges.length; i++) {
      const b = this.khadiBadges[i];
      if (i < activeBadges && s.screen !== 'title' && dandiAlpha < 0.7) {
        const span = w + 260;
        const bx = w + 120 - ((this.worldScroll * 0.45 + i * (span / activeBadges)) % span);
        b.setPosition(bx, h * 0.56 + Math.sin(this.worldScroll * 0.02 + i) * 4);
        b.setScale(0.16 * (h / 720));
        b.setAngle(s.wheelAngle * 1.2);
        b.setAlpha(0.86 * (1 - dandiAlpha));
      } else {
        b.setAlpha(0);
      }
    }

    // Police Blockade slide-in when blockade encounter is active
    const targetBlockX = s.blockadeVisible ? this.organizer.x + 150 * this.organizer.scaleX : w + 260;
    this.blockadeGroup.x = Phaser.Math.Linear(this.blockadeGroup.x, targetBlockX, Math.min(1, dt * 7));

    // Campfire glow & Weather tint
    let targetTintColor = 0x1d314a;
    let targetTintAlpha = 0;
    if (s.weather === 'monsoon') {
      targetTintColor = 0x182b44;
      targetTintAlpha = 0.28;
    } else if (s.pace === 'camp' && s.screen === 'playing') {
      targetTintColor = 0x3b2210;
      targetTintAlpha = 0.22;
    } else if (s.weather === 'heat') {
      targetTintColor = 0xd98a2b;
      targetTintAlpha = 0.09;
    }
    this.weatherOverlay.setFillStyle(targetTintColor, Phaser.Math.Linear(this.weatherOverlay.fillAlpha, targetTintAlpha, dt * 3));

    const campAlpha = s.pace === 'camp' && s.screen === 'playing' ? 0.22 + Math.sin(this.time.now * 0.008) * 0.05 : 0;
    this.campGlow.setAlpha(campAlpha);

    // Monsoon Rain Drawing
    this.rainGraphics.clear();
    if (s.weather === 'monsoon') {
      this.rainGraphics.lineStyle(1.6, 0xdbe8f5, 0.52);
      for (const drop of this.rainDrops) {
        drop.x -= drop.speed * 0.26 * dt;
        drop.y += drop.speed * dt;
        if (drop.y > h + 20) {
          drop.y = -20;
          drop.x = Math.random() * (w + 180);
        }
        this.rainGraphics.beginPath();
        this.rainGraphics.moveTo(drop.x, drop.y);
        this.rainGraphics.lineTo(drop.x - drop.len * 0.26, drop.y + drop.len);
        this.rainGraphics.strokePath();
      }
    }

    // Road Dust Puffs behind sandals while walking
    this.dustGraphics.clear();
    if (isWalking && s.weather !== 'monsoon') {
      this.dustTimer += dt;
      if (this.dustTimer >= 0.16) {
        this.dustTimer = 0;
        this.dustParticles.push({
          x: this.organizer.x - 16 * this.organizer.scaleX,
          y: this.organizer.y - 4,
          vx: -scrollSpeed * 0.55 - Math.random() * 18,
          vy: -12 - Math.random() * 14,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.25,
        });
      }
    }
    for (let i = this.dustParticles.length - 1; i >= 0; i--) {
      const p = this.dustParticles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.dustParticles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const t = p.life / p.maxLife;
      this.dustGraphics.fillStyle(0xd9b382, (1 - t) * 0.42);
      this.dustGraphics.fillCircle(p.x, p.y, 4 + t * 8);
    }
  }
}

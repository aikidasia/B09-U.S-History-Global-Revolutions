import Phaser from 'phaser';
import { CITY_NODES, ROUTE_DEFINITIONS } from '../data';
import type { HarlemGameState } from '../gameState';
import type { HarlemAudio } from '../audio';
import type { CityNode, RailCorridor } from '../types';

interface TrainAgent {
  sprite: Phaser.GameObjects.Image;
  corridorIds: string[];
  segIndex: number;
  t: number;
  speed: number;
  isFeatured: boolean;
}

interface NodeVisual {
  city: CityNode;
  container: Phaser.GameObjects.Container;
  halo: Phaser.GameObjects.Arc;
  label: Phaser.GameObjects.Text;
  labelBg: Phaser.GameObjects.Rectangle;
}

interface CorridorHit {
  corridor: RailCorridor;
  hitZone: Phaser.GameObjects.Zone;
  badgeContainer: Phaser.GameObjects.Container;
  badgeBg: Phaser.GameObjects.Polygon;
  badgeText: Phaser.GameObjects.Text;
}

export class MapScene extends Phaser.Scene {
  private gameState!: HarlemGameState;
  private audio!: HarlemAudio;
  private onOpenTerminal?: () => void;

  private bgImage!: Phaser.GameObjects.Image;
  private railGraphics!: Phaser.GameObjects.Graphics;
  private pulseGraphics!: Phaser.GameObjects.Graphics;
  private reticleGraphics!: Phaser.GameObjects.Graphics;

  private nodeVisuals = new Map<string, NodeVisual>();
  private corridorHits = new Map<string, CorridorHit>();
  private trains: TrainAgent[] = [];
  private dustMotes: { x: number; y: number; vx: number; vy: number; r: number; alpha: number }[] = [];

  private mapRect = { x: 0, y: 0, w: 1280, h: 720 };
  private animTime = 0;
  private steamTimer = 0;

  private boundStateChanged!: () => void;
  private boundMapCallout!: (cityId: string, text: string, color: string) => void;
  private boundTrainArrived!: (originCityId: string) => void;
  private boundResize!: () => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  configure(state: HarlemGameState, audio: HarlemAudio, onOpenTerminal: () => void): void {
    this.gameState = state;
    this.audio = audio;
    this.onOpenTerminal = onOpenTerminal;
  }

  preload(): void {
    this.load.image('migration_map', 'assets/backgrounds/migration_map.png');
    this.load.image('harlem_hub', 'assets/sprites/harlem_hub.png');
    this.load.image('train_locomotive', 'assets/sprites/train_locomotive.png');
  }

  create(): void {
    this.nodeVisuals.clear();
    this.corridorHits.clear();
    this.trains = [];
    this.dustMotes = [];
    this.animTime = 0;

    // Background map image
    this.bgImage = this.add.image(0, 0, 'migration_map').setOrigin(0.5, 0.5).setDepth(0);

    // Rail graphics layers
    this.railGraphics = this.add.graphics().setDepth(2);
    this.pulseGraphics = this.add.graphics().setDepth(3);
    this.reticleGraphics = this.add.graphics().setDepth(6);

    // Ambient warm golden dust motes
    for (let i = 0; i < 28; i++) {
      this.dustMotes.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.008,
        vy: -0.006 - Math.random() * 0.01,
        r: 1.2 + Math.random() * 1.8,
        alpha: 0.18 + Math.random() * 0.35,
      });
    }

    // Build corridor hit zones & blockade badges
    for (const corr of this.gameState.corridors) {
      const hitZone = this.add
        .zone(0, 0, 56, 36)
        .setDepth(5)
        .setInteractive({ useHandCursor: true });

      hitZone.on('pointerdown', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playClick();
        const latest = this.gameState.getCorridorById(corr.id);
        if (latest) {
          this.gameState.selectCorridor(latest.id);
        }
      });

      const badgeContainer = this.add.container(0, 0).setDepth(8).setVisible(false);
      const diamond = this.add
        .polygon(0, 0, [0, -14, 18, 0, 0, 14, -18, 0], 0xc94a38, 0.96)
        .setStrokeStyle(1.8, 0xf5ce78);
      const badgeText = this.add
        .text(0, 0, '!', {
          fontFamily: '"Chakra Petch", sans-serif',
          fontSize: '14px',
          fontStyle: 'bold',
          color: '#FFF6E5',
        })
        .setOrigin(0.5);
      badgeContainer.add([diamond, badgeText]);

      this.corridorHits.set(corr.id, {
        corridor: corr,
        hitZone,
        badgeContainer,
        badgeBg: diamond,
        badgeText,
      });
    }

    // Build interactive city nodes
    for (const city of CITY_NODES) {
      const container = this.add.container(0, 0).setDepth(7);

      const haloColor =
        city.kind === 'harlem'
          ? 0xf5ce78
          : city.kind === 'pull'
          ? 0xe0b04f
          : city.kind === 'push'
          ? 0xd9653b
          : 0xb8863c;

      const halo = this.add.circle(0, 0, city.kind === 'harlem' ? 32 : 16, haloColor, 0.22);
      container.add(halo);

      if (city.kind === 'harlem') {
        const hubImg = this.add.image(0, -4, 'harlem_hub').setDisplaySize(58, 58);
        container.add(hubImg);
      } else if (city.kind === 'pull') {
        const outer = this.add.circle(0, 0, 11, 0x141115, 0.95).setStrokeStyle(2.5, 0xf5ce78);
        const inner = this.add.circle(0, 0, 5, 0xe0b04f, 1);
        container.add([outer, inner]);
      } else if (city.kind === 'corridor') {
        const hex = this.add
          .polygon(0, 0, [0, -10, 9, -5, 9, 5, 0, 10, -9, 5, -9, -5], 0x261a16, 0.96)
          .setStrokeStyle(2, 0xe0b04f);
        const core = this.add.circle(0, 0, 3.5, 0xf5ce78, 1);
        container.add([hex, core]);
      } else {
        const dia = this.add
          .polygon(0, 0, [0, -11, 11, 0, 0, 11, -11, 0], 0x2a1814, 0.96)
          .setStrokeStyle(2, 0xf08a5d);
        const core = this.add.circle(0, 0, 3.5, 0xf08a5d, 1);
        container.add([dia, core]);
      }

      const labelY = city.kind === 'harlem' ? 34 : 21;
      const labelText = city.kind === 'harlem' ? 'HARLEM · NY' : city.name.toUpperCase();
      const label = this.add
        .text(0, labelY, labelText, {
          fontFamily: '"Chakra Petch", sans-serif',
          fontSize: city.kind === 'harlem' ? '12px' : '10.5px',
          fontStyle: 'bold',
          color: city.kind === 'harlem' ? '#F5CE78' : '#F4EBD9',
          letterSpacing: 1,
        })
        .setOrigin(0.5);

      const padX = 6;
      const labelBg = this.add
        .rectangle(0, labelY, label.width + padX * 2, label.height + 4, 0x141115, 0.86)
        .setStrokeStyle(1, city.kind === 'harlem' ? 0xe0b04f : 0x8c4a1c);
      container.add([labelBg, label]);

      const hitRadius = city.kind === 'harlem' ? 36 : 22;
      const hit = this.add
        .circle(0, 0, hitRadius, 0xffffff, 0.001)
        .setInteractive({ useHandCursor: true });
      hit.on('pointerdown', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playClick();
        this.gameState.selectCity(city.id);
        if (city.kind === 'harlem' && this.gameState.screen === 'playing' && this.gameState.terminalArrivals.length > 0) {
          // Clicking Harlem inspects it and gently pulses the hub
          this.tweens.add({
            targets: halo,
            scale: { from: 1.0, to: 1.4 },
            alpha: { from: 0.45, to: 0.16 },
            duration: 360,
            yoyo: true,
          });
        }
      });
      container.add(hit);

      this.nodeVisuals.set(city.id, { city, container, halo, label, labelBg });
    }

    // Create 3 animated locomotives steaming northbound
    this.spawnTrain(['ms-mem', 'mem-chi', 'chi-det', 'det-har'], 0.25, 0.22, false);
    this.spawnTrain(['al-ga', 'ga-car', 'car-dc', 'dc-har'], 0.65, 0.24, true);
    this.spawnTrain(['al-mem', 'mem-chi', 'chi-det', 'det-har'], 0.1, 0.19, false);

    // Event bindings (cleaned up on shutdown)
    this.boundStateChanged = () => this.drawStaticRails();
    this.boundMapCallout = (cityId, text, color) => this.spawnCallout(cityId, text, color);
    this.boundTrainArrived = () => this.triggerTrainArrivalPulse();
    this.boundResize = () => this.handleLayout();

    this.gameState.on('stateChanged', this.boundStateChanged);
    this.gameState.on('mapCallout', this.boundMapCallout);
    this.gameState.on('trainArrived', this.boundTrainArrived);
    this.scale.on('resize', this.boundResize);

    this.events.once('shutdown', () => {
      this.gameState.off('stateChanged', this.boundStateChanged);
      this.gameState.off('mapCallout', this.boundMapCallout);
      this.gameState.off('trainArrived', this.boundTrainArrived);
      this.scale.off('resize', this.boundResize);
    });

    this.handleLayout();
  }

  private spawnTrain(corridorIds: string[], initialT: number, speed: number, isFeatured: boolean): void {
    const sprite = this.add
      .image(0, 0, 'train_locomotive')
      .setDisplaySize(isFeatured ? 44 : 36, isFeatured ? 22 : 18)
      .setDepth(9)
      .setInteractive({ useHandCursor: true });

    sprite.on('pointerdown', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playTrainWhistle();
      if (this.gameState.screen === 'playing' && this.onOpenTerminal) {
        this.onOpenTerminal();
      }
    });

    this.trains.push({
      sprite,
      corridorIds,
      segIndex: Math.floor(initialT * corridorIds.length) % corridorIds.length,
      t: (initialT * corridorIds.length) % 1,
      speed,
      isFeatured,
    });
  }

  private toWorld(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.mapRect.x + nx * this.mapRect.w,
      y: this.mapRect.y + ny * this.mapRect.h,
    };
  }

  private handleLayout(): void {
    const w = this.scale.width;
    const h = this.scale.height;

    // Fit map cleanly while leaving breathing room for top HUD and right desk on desktop
    const imgAspect = 2048 / 1024; // 2:1
    const viewAspect = w / Math.max(1, h);

    let drawW: number;
    let drawH: number;
    if (viewAspect > imgAspect) {
      drawW = w;
      drawH = w / imgAspect;
    } else {
      drawH = h;
      drawW = h * imgAspect;
    }

    // Center slightly left on wide desktop so the right desk drawer doesn't cover Harlem
    const deskOffset = w >= 880 ? -110 : 0;
    const centerX = w * 0.5 + deskOffset;
    const centerY = h * 0.52;

    this.bgImage.setPosition(centerX, centerY).setDisplaySize(drawW, drawH);
    this.mapRect = {
      x: centerX - drawW * 0.5,
      y: centerY - drawH * 0.5,
      w: drawW,
      h: drawH,
    };

    // Position all city nodes
    for (const nv of this.nodeVisuals.values()) {
      const pos = this.toWorld(nv.city.nx, nv.city.ny);
      nv.container.setPosition(pos.x, pos.y);
    }

    // Position corridor hit zones & badges
    for (const ch of this.corridorHits.values()) {
      const fromCity = this.gameState.getCityById(ch.corridor.from);
      const toCity = this.gameState.getCityById(ch.corridor.to);
      if (!fromCity || !toCity) continue;
      const a = this.toWorld(fromCity.nx, fromCity.ny);
      const b = this.toWorld(toCity.nx, toCity.ny);
      const mx = (a.x + b.x) * 0.5;
      const my = (a.y + b.y) * 0.5;
      ch.hitZone.setPosition(mx, my);
      ch.badgeContainer.setPosition(mx, my);
    }

    this.drawStaticRails();
  }

  private drawStaticRails(): void {
    this.railGraphics.clear();
    const activeIds = new Set(ROUTE_DEFINITIONS[this.gameState.activeRouteOption].corridors);

    for (const corr of this.gameState.corridors) {
      const fromCity = this.gameState.getCityById(corr.from);
      const toCity = this.gameState.getCityById(corr.to);
      if (!fromCity || !toCity) continue;
      const a = this.toWorld(fromCity.nx, fromCity.ny);
      const b = this.toWorld(toCity.nx, toCity.ny);

      const isActive = activeIds.has(corr.id);
      const isSelected = this.gameState.selectedCorridorId === corr.id;

      // Outer shadow sleeper line
      this.railGraphics.lineStyle(isActive ? 7 : 5, 0x141115, 0.85);
      this.railGraphics.beginPath();
      this.railGraphics.moveTo(a.x, a.y);
      this.railGraphics.lineTo(b.x, b.y);
      this.railGraphics.strokePath();

      // Main rail color
      const railColor = corr.blocked
        ? 0xc94a38
        : isSelected
        ? 0xfff0c2
        : isActive
        ? 0xf5ce78
        : 0x9e7233;
      const railWidth = corr.blocked ? 3.5 : isActive ? 3.2 : 2.0;
      const railAlpha = corr.blocked ? 0.95 : isActive ? 0.95 : 0.65;

      this.railGraphics.lineStyle(railWidth, railColor, railAlpha);
      this.railGraphics.beginPath();
      this.railGraphics.moveTo(a.x, a.y);
      this.railGraphics.lineTo(b.x, b.y);
      this.railGraphics.strokePath();

      // Update blockade badge visibility
      const hitObj = this.corridorHits.get(corr.id);
      if (hitObj) {
        hitObj.badgeContainer.setVisible(corr.blocked);
      }
    }
  }

  private triggerTrainArrivalPulse(): void {
    const harlem = this.nodeVisuals.get('harlem');
    if (!harlem) return;
    const pos = this.toWorld(harlem.city.nx, harlem.city.ny);
    const ring = this.add.circle(pos.x, pos.y, 18, 0xf5ce78, 0).setStrokeStyle(3, 0xf5ce78, 0.95).setDepth(10);
    this.tweens.add({
      targets: ring,
      radius: 64,
      alpha: 0,
      duration: 850,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    });
  }

  private spawnCallout(cityId: string, text: string, color: string): void {
    const city = this.gameState.getCityById(cityId);
    if (!city) return;
    const pos = this.toWorld(city.nx, city.ny);
    const callout = this.add
      .text(pos.x, pos.y - 34, text, {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color,
        stroke: '#141115',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(20);

    this.tweens.add({
      targets: callout,
      y: pos.y - 74,
      alpha: 0,
      duration: 1550,
      ease: 'Cubic.easeOut',
      onComplete: () => callout.destroy(),
    });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.animTime += dt;
    this.steamTimer += dt;

    // Animated northbound pulse dots on active route & ambient dust motes
    this.pulseGraphics.clear();
    const activeIds = ROUTE_DEFINITIONS[this.gameState.activeRouteOption].corridors;

    for (const id of activeIds) {
      const corr = this.gameState.getCorridorById(id);
      if (!corr) continue;
      const fromCity = this.gameState.getCityById(corr.from);
      const toCity = this.gameState.getCityById(corr.to);
      if (!fromCity || !toCity) continue;
      const a = this.toWorld(fromCity.nx, fromCity.ny);
      const b = this.toWorld(toCity.nx, toCity.ny);

      const dotColor = corr.blocked ? 0xff7b6b : 0xfff2ce;
      for (let i = 0; i < 3; i++) {
        const prog = (this.animTime * 0.45 + i / 3) % 1;
        const px = Phaser.Math.Linear(a.x, b.x, prog);
        const py = Phaser.Math.Linear(a.y, b.y, prog);
        this.pulseGraphics.fillStyle(dotColor, 0.85);
        this.pulseGraphics.fillCircle(px, py, corr.blocked ? 2.5 : 3.0);
      }
    }

    // Gentle golden dust motes
    const w = this.scale.width;
    const h = this.scale.height;
    for (const m of this.dustMotes) {
      m.x = (m.x + m.vx * dt + 1) % 1;
      m.y = (m.y + m.vy * dt + 1) % 1;
      this.pulseGraphics.fillStyle(0xf5ce78, m.alpha * (0.65 + 0.35 * Math.sin(this.animTime * 2 + m.x * 10)));
      this.pulseGraphics.fillCircle(m.x * w, m.y * h, m.r);
    }

    // Pulse blockade warning badges
    const pulseScale = 1 + 0.12 * Math.sin(this.animTime * 5.2);
    for (const ch of this.corridorHits.values()) {
      if (ch.badgeContainer.visible) {
        ch.badgeContainer.setScale(pulseScale);
      }
    }

    // Selected city reticle
    this.reticleGraphics.clear();
    if (this.gameState.selectedCityId) {
      const nv = this.nodeVisuals.get(this.gameState.selectedCityId);
      if (nv) {
        const r = nv.city.kind === 'harlem' ? 40 : 21;
        const rot = this.animTime * 0.8;
        this.reticleGraphics.lineStyle(2, 0xf5ce78, 0.9);
        for (let i = 0; i < 4; i++) {
          const ang = rot + (i * Math.PI) / 2;
          const x1 = nv.container.x + Math.cos(ang - 0.32) * r;
          const y1 = nv.container.y + Math.sin(ang - 0.32) * r;
          const x2 = nv.container.x + Math.cos(ang + 0.32) * r;
          const y2 = nv.container.y + Math.sin(ang + 0.32) * r;
          this.reticleGraphics.beginPath();
          this.reticleGraphics.moveTo(x1, y1);
          this.reticleGraphics.lineTo(x2, y2);
          this.reticleGraphics.strokePath();
        }
      }
    }

    // Move locomotives along corridors
    const spawnSteam = this.steamTimer >= 0.24;
    if (spawnSteam) this.steamTimer = 0;

    for (const train of this.trains) {
      const corrId = train.corridorIds[train.segIndex];
      const corr = this.gameState.getCorridorById(corrId);
      if (!corr) continue;
      const fromCity = this.gameState.getCityById(corr.from);
      const toCity = this.gameState.getCityById(corr.to);
      if (!fromCity || !toCity) continue;

      // Slow trains down slightly on blocked lines
      const mult = corr.blocked ? 0.25 : 1.0;
      train.t += train.speed * mult * dt;
      if (train.t >= 1) {
        train.t -= 1;
        train.segIndex = (train.segIndex + 1) % train.corridorIds.length;
      }

      const curCorr = this.gameState.getCorridorById(train.corridorIds[train.segIndex]) ?? corr;
      const cA = this.gameState.getCityById(curCorr.from)!;
      const cB = this.gameState.getCityById(curCorr.to)!;
      const pA = this.toWorld(cA.nx, cA.ny);
      const pB = this.toWorld(cB.nx, cB.ny);

      const tx = Phaser.Math.Linear(pA.x, pB.x, train.t);
      const ty = Phaser.Math.Linear(pA.y, pB.y, train.t);
      const angle = Phaser.Math.Angle.Between(pA.x, pA.y, pB.x, pB.y);

      train.sprite.setPosition(tx, ty);
      train.sprite.setRotation(angle);

      if (spawnSteam) {
        const puff = this.add.circle(tx, ty, 3, 0xf4ebd9, 0.42).setDepth(8);
        this.tweens.add({
          targets: puff,
          scale: 2.2,
          alpha: 0,
          y: ty - 10,
          duration: 600,
          onComplete: () => puff.destroy(),
        });
      }
    }
  }
}

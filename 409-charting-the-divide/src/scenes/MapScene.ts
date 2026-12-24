import Phaser from 'phaser';
import { EXPEDITION_STAGES, SNOW_DEADLINE_DAY } from '../data/expeditionData';
import type { ExpeditionState } from '../types';

export interface MapSceneCallbacks {
  onSelectStage: (stageIndex: number) => void;
  onMinigameHit: (kind: 'crate' | 'insect' | 'rodent') => void;
  onReady: () => void;
}

export class MapScene extends Phaser.Scene {
  private callbacks!: MapSceneCallbacks;
  private mapBg!: Phaser.GameObjects.Image;
  private routeGraphics!: Phaser.GameObjects.Graphics;
  private rippleGraphics!: Phaser.GameObjects.Graphics;
  private partySprite!: Phaser.GameObjects.Image;
  private compassSprite!: Phaser.GameObjects.Image;
  private waypointMarkers: Array<{
    container: Phaser.GameObjects.Container;
    ring: Phaser.GameObjects.Arc;
    dot: Phaser.GameObjects.Arc;
    label: Phaser.GameObjects.Text;
    index: number;
  }> = [];

  private floodOverlay!: Phaser.GameObjects.Rectangle;
  private interactiveGroup!: Phaser.GameObjects.Container;
  private snowParticles: Array<{ x: number; y: number; vx: number; vy: number; r: number }> = [];
  private snowGraphics!: Phaser.GameObjects.Graphics;

  private currentState: ExpeditionState | null = null;
  private pulseTime = 0;
  private activeMinigameType: string | null = null;
  private minigameSpawnTimer = 0;
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  // Map logical bounds match watershed_map.png (2048x1024)
  private readonly MAP_W = 2048;
  private readonly MAP_H = 1024;

  constructor() {
    super({ key: 'MapScene' });
  }

  init(data?: { callbacks?: MapSceneCallbacks }): void {
    if (data?.callbacks) {
      this.callbacks = data.callbacks;
    }
    this.waypointMarkers = [];
    this.snowParticles = [];
    this.pulseTime = 0;
    this.activeMinigameType = null;
    this.minigameSpawnTimer = 0;
  }

  preload(): void {
    this.load.image('watershed_map', 'assets/backgrounds/watershed_map.png');
    this.load.image('canoe_party', 'assets/sprites/canoe_party.png');
    this.load.image('horse_party', 'assets/sprites/horse_party.png');
    this.load.image('compass_rose', 'assets/sprites/compass_rose.png');
    this.load.image('prairie_dog', 'assets/sprites/prairie_dog.png');
    this.load.image('supply_crate', 'assets/sprites/supply_crate.png');
    this.load.image('campfire', 'assets/sprites/campfire.png');
  }

  create(): void {
    // Full watershed watercolor map
    this.mapBg = this.add.image(this.MAP_W / 2, this.MAP_H / 2, 'watershed_map');
    this.mapBg.setDepth(0);

    // Subtle animated ink route & ripples layer
    this.routeGraphics = this.add.graphics().setDepth(2);
    this.rippleGraphics = this.add.graphics().setDepth(3);

    // Flood tint overlay (hidden unless flood event active)
    this.floodOverlay = this.add
      .rectangle(this.MAP_W / 2, this.MAP_H / 2, this.MAP_W, this.MAP_H, 0x3b6070, 0)
      .setDepth(4);

    // Create waypoint medallions along the watershed
    this.createWaypoints();

    // Expedition party token (starts at St. Louis)
    const startStage = EXPEDITION_STAGES[0];
    this.partySprite = this.add
      .image(startStage.x, startStage.y, 'canoe_party')
      .setDepth(8)
      .setScale(0.36);

    // Interactive on-map minigame objects container (crates, insects, prairie dogs)
    this.interactiveGroup = this.add.container(0, 0).setDepth(12);

    // Decorative watercolor compass rose pinned in bottom-left of screen (scrollFactor 0)
    this.compassSprite = this.add
      .image(88, this.scale.height - 88, 'compass_rose')
      .setScrollFactor(0)
      .setDepth(18)
      .setScale(0.38)
      .setAlpha(0.85);

    // Snow/weather overlay graphics in screen space
    this.snowGraphics = this.add.graphics().setScrollFactor(0).setDepth(16);
    for (let i = 0; i < 45; i++) {
      this.snowParticles.push({
        x: Math.random() * 1400,
        y: Math.random() * 900,
        vx: -18 - Math.random() * 24,
        vy: 28 + Math.random() * 38,
        r: 1.5 + Math.random() * 2.5,
      });
    }

    // Camera bounds & initial layout
    this.cameras.main.setBounds(0, 0, this.MAP_W, this.MAP_H);
    this.layoutCamera(this.scale.width, this.scale.height);

    // Safe resize listener with shutdown cleanup
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layoutCamera(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });

    this.drawRoutes();
    this.callbacks?.onReady();
  }

  private createWaypoints(): void {
    EXPEDITION_STAGES.forEach((stage) => {
      const container = this.add.container(stage.x, stage.y).setDepth(5);

      const ring = this.add.circle(0, 0, 22, 0xf7ecd5, 0.9);
      ring.setStrokeStyle(3, 0x5c3d24, 0.9);

      const dot = this.add.circle(0, 0, 9, 0x8b4513, 1);

      const shortLabel =
        stage.id === 'three_forks'
          ? 'Three Forks'
          : stage.id === 'st_louis'
          ? 'St. Louis'
          : stage.name;
      const labelOffsetY = stage.index % 2 === 0 ? 34 : -34;
      const label = this.add
        .text(0, labelOffsetY, shortLabel, {
          fontFamily: '"Spectral", Georgia, serif',
          fontSize: '17px',
          fontStyle: 'bold',
          color: '#2b1d12',
          backgroundColor: 'rgba(247, 236, 213, 0.9)',
          padding: { x: 7, y: 2 },
        })
        .setOrigin(0.5);

      container.add([ring, dot, label]);

      ring.setInteractive({ useHandCursor: true });
      ring.on('pointerdown', () => {
        this.callbacks?.onSelectStage(stage.index);
      });

      this.waypointMarkers.push({ container, ring, dot, label, index: stage.index });
    });
  }

  private layoutCamera(width: number, height: number): void {
    if (!this.cameras?.main) return;
    // Zoom so the map fills the viewport nicely with room for exploration
    const coverZoom = Math.max(width / this.MAP_W, height / this.MAP_H);
    const targetZoom = Math.max(coverZoom * 1.12, width < 900 ? 0.62 : 0.84);
    this.cameras.main.setZoom(targetZoom);

    if (this.compassSprite) {
      const compact = height < 460 || width < 880;
      this.compassSprite.setScale(compact ? 0.22 : 0.34);
      this.compassSprite.setPosition(compact ? 48 : 80, height - (compact ? 48 : 80));
    }

    if (this.currentState && this.currentState.screen === 'playing') {
      const stage = EXPEDITION_STAGES[this.currentState.stageIndex] ?? EXPEDITION_STAGES[0];
      this.cameras.main.centerOn(stage.x + 120, stage.y + 80);
    } else {
      // Title screen framing: show Missouri to Mountains
      this.cameras.main.centerOn(1220, 510);
    }
  }

  syncState(state: ExpeditionState): void {
    const prevStageIdx = this.currentState?.stageIndex ?? 0;
    this.currentState = state;

    const stage = EXPEDITION_STAGES[state.stageIndex] ?? EXPEDITION_STAGES[0];

    // Swap canoe vs horse sprite based on transport
    const desiredKey = state.transport === 'horse' ? 'horse_party' : 'canoe_party';
    if (this.partySprite && this.partySprite.texture.key !== desiredKey) {
      this.partySprite.setTexture(desiredKey);
      this.partySprite.setScale(desiredKey === 'horse_party' ? 0.32 : 0.36);
    }

    // Smoothly move party & pan camera when stage changes
    if (this.partySprite) {
      if (prevStageIdx !== state.stageIndex) {
        this.tweens.add({
          targets: this.partySprite,
          x: stage.x,
          y: stage.y - 12,
          duration: 850,
          ease: 'Sine.easeInOut',
        });
      } else if (!state.traveling) {
        this.partySprite.setPosition(stage.x, stage.y - 12);
      }
    }

    if (this.cameras?.main && state.screen === 'playing') {
      const focusX = Phaser.Math.Clamp(stage.x + 120, 320, this.MAP_W - 320);
      const focusY = Phaser.Math.Clamp(stage.y + 80, 220, this.MAP_H - 220);
      this.cameras.main.pan(focusX, focusY, 750, 'Sine.easeInOut', true);
    }

    // Update waypoint styles
    this.waypointMarkers.forEach((m) => {
      const isCurrent = m.index === state.stageIndex;
      const isNext = m.index === state.stageIndex + 1 && state.stageCompleted;
      const isCharted = m.index <= state.stageIndex;

      if (isCurrent) {
        m.ring.setFillStyle(0xffe7a8, 0.96);
        m.ring.setStrokeStyle(4, 0x8a3316, 1);
        m.dot.setFillStyle(0x8a3316, 1);
      } else if (isNext) {
        m.ring.setFillStyle(0xd9f0d0, 0.95);
        m.ring.setStrokeStyle(4, 0x2c6b3f, 1);
        m.dot.setFillStyle(0x2c6b3f, 1);
      } else if (isCharted) {
        m.ring.setFillStyle(0xefe0c2, 0.9);
        m.ring.setStrokeStyle(3, 0x5c3d24, 0.9);
        m.dot.setFillStyle(0x5c3d24, 1);
      } else {
        m.ring.setFillStyle(0xf5ebd6, 0.68);
        m.ring.setStrokeStyle(2, 0x7b634a, 0.7);
        m.dot.setFillStyle(0x9a846b, 0.8);
      }
    });

    // Manage interactive on-map minigames (flood crates, insect swarms, prairie dog burrows)
    const mgType = state.activeMinigame?.type ?? null;
    if (mgType !== this.activeMinigameType) {
      this.activeMinigameType = mgType;
      this.clearInteractiveMinigame();
      if (mgType === 'flood') {
        this.spawnFloodCrates(stage.x, stage.y);
      } else if (mgType === 'insects') {
        this.spawnInsectSwarms(stage.x, stage.y);
      } else if (mgType === 'sketch_rodent') {
        this.spawnPrairieDog(stage.x, stage.y);
      }
    }

    this.drawRoutes();
  }

  private clearInteractiveMinigame(): void {
    if (!this.interactiveGroup) return;
    this.interactiveGroup.removeAll(true);
    if (this.floodOverlay) {
      this.tweens.add({ targets: this.floodOverlay, alpha: 0, duration: 300 });
    }
  }

  private spawnFloodCrates(cx: number, cy: number): void {
    this.tweens.add({ targets: this.floodOverlay, alpha: 0.24, duration: 350 });
    const offsets = [
      { dx: -170, dy: -65 },
      { dx: -70, dy: -115 },
      { dx: 75, dy: -90 },
      { dx: -145, dy: 65 },
      { dx: 85, dy: 70 },
    ];
    offsets.forEach((off, idx) => {
      const crate = this.add
        .image(cx + off.dx, cy + off.dy, 'supply_crate')
        .setScale(0.28)
        .setInteractive({ useHandCursor: true });

      this.tweens.add({
        targets: crate,
        y: crate.y + 16,
        angle: idx % 2 === 0 ? 8 : -8,
        duration: 700 + idx * 90,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });

      crate.once('pointerdown', () => {
        this.tweens.add({
          targets: crate,
          scale: 0.05,
          alpha: 0,
          duration: 180,
          onComplete: () => crate.destroy(),
        });
        this.callbacks?.onMinigameHit('crate');
      });

      this.interactiveGroup.add(crate);
    });
  }

  private spawnInsectSwarms(cx: number, cy: number): void {
    const offsets = [
      { dx: -160, dy: -85 },
      { dx: -40, dy: -120 },
      { dx: 110, dy: -75 },
      { dx: -120, dy: 55 },
      { dx: 90, dy: 65 },
    ];
    offsets.forEach((off, idx) => {
      const swarm = this.add.container(cx + off.dx, cy + off.dy);
      const aura = this.add.circle(0, 0, 36, 0x2c2419, 0.34);
      aura.setStrokeStyle(2, 0x5c4a32, 0.7);
      swarm.add(aura);

      for (let b = 0; b < 9; b++) {
        const ang = (b / 9) * Math.PI * 2;
        const rad = 10 + (b % 3) * 7;
        const bug = this.add.circle(Math.cos(ang) * rad, Math.sin(ang) * rad, 3, 0x1a140d, 0.92);
        swarm.add(bug);
      }

      aura.setInteractive({ useHandCursor: true });
      this.tweens.add({
        targets: swarm,
        x: swarm.x + (idx % 2 === 0 ? 22 : -22),
        y: swarm.y + 14,
        duration: 520 + idx * 80,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });

      aura.once('pointerdown', () => {
        this.tweens.add({
          targets: swarm,
          scale: 1.5,
          alpha: 0,
          duration: 200,
          onComplete: () => swarm.destroy(),
        });
        this.callbacks?.onMinigameHit('insect');
      });

      this.interactiveGroup.add(swarm);
    });
  }

  private spawnPrairieDog(cx: number, cy: number): void {
    const spots = [
      { dx: -155, dy: -55 },
      { dx: -60, dy: 80 },
      { dx: 95, dy: -75 },
      { dx: -175, dy: 45 },
    ];
    const spot = spots[Math.floor(Math.random() * spots.length)];
    const dog = this.add
      .image(cx + spot.dx, cy + spot.dy, 'prairie_dog')
      .setScale(0.32)
      .setInteractive({ useHandCursor: true });

    const ring = this.add
      .circle(cx + spot.dx, cy + spot.dy, 48, 0xf7ecd5, 0.28)
      .setStrokeStyle(3, 0x8a4b1f, 0.85);

    this.tweens.add({
      targets: dog,
      y: dog.y - 10,
      duration: 420,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    dog.once('pointerdown', () => {
      dog.destroy();
      ring.destroy();
      this.callbacks?.onMinigameHit('rodent');
      if (this.currentState?.activeMinigame?.type === 'sketch_rodent') {
        this.time.delayedCall(260, () => {
          if (this.activeMinigameType === 'sketch_rodent') {
            this.spawnPrairieDog(cx, cy);
          }
        });
      }
    });

    this.interactiveGroup.add([ring, dog]);
  }

  private drawRoutes(): void {
    if (!this.routeGraphics) return;
    this.routeGraphics.clear();

    const currentIdx = this.currentState?.stageIndex ?? 0;

    for (let i = 0; i < EXPEDITION_STAGES.length - 1; i++) {
      const a = EXPEDITION_STAGES[i];
      const b = EXPEDITION_STAGES[i + 1];
      const charted = i < currentIdx;

      // Subtle hand-drawn curved midpoint
      const midX = (a.x + b.x) / 2;
      const midY = (a.y + b.y) / 2 + (i % 2 === 0 ? -24 : 24);
      const curve = new Phaser.Curves.QuadraticBezier(
        new Phaser.Math.Vector2(a.x, a.y),
        new Phaser.Math.Vector2(midX, midY),
        new Phaser.Math.Vector2(b.x, b.y)
      );

      if (charted) {
        // Rich sepia ink solid route
        this.routeGraphics.lineStyle(5, 0x5d2e17, 0.88);
        curve.draw(this.routeGraphics, 24);
      } else {
        // Faint dashed uncharted cartographer's projection
        this.routeGraphics.lineStyle(3, 0x6f5741, 0.48);
        const pts = curve.getPoints(20);
        for (let p = 0; p < pts.length - 1; p += 2) {
          this.routeGraphics.beginPath();
          this.routeGraphics.moveTo(pts[p].x, pts[p].y);
          this.routeGraphics.lineTo(pts[p + 1].x, pts[p + 1].y);
          this.routeGraphics.strokePath();
        }
      }
    }
  }

  update(_time: number, delta: number): void {
    const dt = delta / 1000;
    this.pulseTime += dt;

    // Gentle idle title pan
    if (this.currentState?.screen === 'title' && this.cameras?.main) {
      const driftX = 1160 + Math.sin(this.pulseTime * 0.22) * 180;
      const driftY = 510 + Math.cos(this.pulseTime * 0.17) * 45;
      this.cameras.main.centerOn(driftX, driftY);
    }

    // Subtle party token bobbing & river ripple rings
    if (this.partySprite && this.rippleGraphics) {
      const bob = Math.sin(this.pulseTime * 3.1) * 3;
      this.partySprite.setAngle(bob * 0.9);

      this.rippleGraphics.clear();
      const rippleR = 18 + ((this.pulseTime * 22) % 26);
      const rippleAlpha = Math.max(0, 0.55 - (rippleR - 18) / 48);
      this.rippleGraphics.lineStyle(2, 0x456b7d, rippleAlpha);
      this.rippleGraphics.strokeCircle(this.partySprite.x, this.partySprite.y + 8, rippleR);
    }

    // Pulse the next reachable waypoint ring
    if (this.currentState?.screen === 'playing' && this.currentState.stageCompleted) {
      const nextMarker = this.waypointMarkers[this.currentState.stageIndex + 1];
      if (nextMarker) {
        const s = 1 + Math.sin(this.pulseTime * 4.5) * 0.1;
        nextMarker.ring.setScale(s);
      }
    }

    // Slow compass rose rotation
    if (this.compassSprite) {
      this.compassSprite.setAngle(Math.sin(this.pulseTime * 0.5) * 4);
    }

    // Snow flurries as Bitterroot winter snow window approaches (Day >= 95)
    if (this.snowGraphics) {
      this.snowGraphics.clear();
      const day = this.currentState?.day ?? 1;
      const snowIntensity = Phaser.Math.Clamp((day - 95) / (SNOW_DEADLINE_DAY - 95), 0, 1);
      if (snowIntensity > 0.05) {
        const w = this.scale.width;
        const h = this.scale.height;
        const count = Math.floor(this.snowParticles.length * snowIntensity);
        this.snowGraphics.fillStyle(0xffffff, 0.45 + snowIntensity * 0.4);
        for (let i = 0; i < count; i++) {
          const p = this.snowParticles[i];
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.x < 0) p.x += w;
          if (p.y > h) {
            p.y -= h;
            p.x = Math.random() * w;
          }
          this.snowGraphics.fillCircle(p.x, p.y, p.r);
        }
      }
    }

    // Minigame gentle respawn safety for prairie dog if needed
    if (this.activeMinigameType === 'sketch_rodent' && this.interactiveGroup.length === 0) {
      this.minigameSpawnTimer += dt;
      if (this.minigameSpawnTimer > 0.4) {
        this.minigameSpawnTimer = 0;
        const stage = EXPEDITION_STAGES[this.currentState?.stageIndex ?? 1];
        this.spawnPrairieDog(stage.x, stage.y);
      }
    }
  }
}

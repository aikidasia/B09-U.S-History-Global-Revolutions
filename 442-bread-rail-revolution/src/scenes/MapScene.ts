import Phaser from 'phaser';
import { MAP_NODES } from '../data/events';
import type { GameStateSnapshot, MapNodeDef, TurnReport } from '../types';

interface NodeVisual {
  def: MapNodeDef;
  container: Phaser.GameObjects.Container;
  ring: Phaser.GameObjects.Graphics;
  icon: Phaser.GameObjects.Image;
  labelBg: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
  subText: Phaser.GameObjects.Text;
  x: number;
  y: number;
}

interface TrainVisual {
  sprite: Phaser.GameObjects.Image;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  progress: number;
  speed: number;
  ambient: boolean;
}

interface FloatingBanner {
  text: Phaser.GameObjects.Text;
  life: number;
  maxLife: number;
  vy: number;
}

export class MapScene extends Phaser.Scene {
  private bgMap!: Phaser.GameObjects.Image;
  private railGraphics!: Phaser.GameObjects.Graphics;
  private queueGraphics!: Phaser.GameObjects.Graphics;
  private siegeGraphics!: Phaser.GameObjects.Graphics;
  private nodeVisuals: Map<string, NodeVisual> = new Map();
  private trains: TrainVisual[] = [];
  private banners: FloatingBanner[] = [];

  private latestState: GameStateSnapshot | null = null;
  private onNodeSelected?: (nodeId: string) => void;
  private onSceneReady?: () => void;
  private elapsed = 0;
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  // Layout bounds for the visible map area (excluding top HUD and right command panel)
  private mapRect = { x: 0, y: 64, w: 920, h: 656 };

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindCallbacks(
    initialState: GameStateSnapshot,
    onNodeSelected: (nodeId: string) => void,
    onSceneReady?: () => void
  ): void {
    this.latestState = initialState;
    this.onNodeSelected = onNodeSelected;
    this.onSceneReady = onSceneReady;
    if (this.scene && this.scene.isActive() && this.bgMap) {
      this.layoutScene(this.scale.width, this.scale.height);
    }
  }

  public preload(): void {
    this.load.image('bg_petrograd_map', 'assets/bg_petrograd_map.png');
    this.load.image('palace_icon', 'assets/sprites/palace_icon.png');
    this.load.image('factory_icon', 'assets/sprites/factory_icon.png');
    this.load.image('grain_icon', 'assets/sprites/grain_icon.png');
    this.load.image('front_icon', 'assets/sprites/front_icon.png');
    this.load.image('locomotive', 'assets/sprites/locomotive.png');
  }

  public create(): void {
    this.elapsed = 0;
    this.trains = [];
    this.banners = [];
    this.nodeVisuals.clear();

    this.bgMap = this.add.image(0, 0, 'bg_petrograd_map').setOrigin(0.5, 0.5).setDepth(0);

    // Subtle warm Constructivist vignette / paper wash over map
    this.railGraphics = this.add.graphics().setDepth(2);
    this.queueGraphics = this.add.graphics().setDepth(4);
    this.siegeGraphics = this.add.graphics().setDepth(6);

    this.createNodes();
    this.layoutScene(this.scale.width, this.scale.height);
    this.spawnAmbientTrains();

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

    this.onSceneReady?.();
  }

  private createNodes(): void {
    for (const def of MAP_NODES) {
      const container = this.add.container(0, 0).setDepth(8);
      const ring = this.add.graphics();
      const icon = this.add.image(0, 0, def.iconKey).setOrigin(0.5, 0.5);

      // Scale icons cleanly based on source dimensions (locomotive is 256x128, others 256x256)
      const baseScale = def.iconKey === 'locomotive' ? 0.21 : 0.22;
      icon.setScale(baseScale);

      const labelBg = this.add
        .rectangle(0, 36, 118, 22, 0x1c1917, 0.94)
        .setStrokeStyle(2, 0xf5f0e6, 1);

      const labelText = this.add
        .text(0, 36, def.shortName, {
          fontFamily: 'ChakraPetch, Impact, sans-serif',
          fontSize: '12px',
          color: '#F5F0E6',
          letterSpacing: 1,
        })
        .setOrigin(0.5, 0.5);

      const subText = this.add
        .text(0, -39, '', {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '10px',
          fontStyle: 'bold',
          color: '#F5F0E6',
          backgroundColor: '#C81D25',
          padding: { x: 4, y: 1 },
        })
        .setOrigin(0.5, 0.5)
        .setVisible(false);

      container.add([ring, icon, labelBg, labelText, subText]);

      const hitCircle = new Phaser.Geom.Circle(0, 0, 36);
      container.setInteractive(hitCircle, Phaser.Geom.Circle.Contains);
      container.on('pointerdown', () => {
        if (this.onNodeSelected) {
          this.onNodeSelected(def.id);
        }
      });

      this.nodeVisuals.set(def.id, {
        def,
        container,
        ring,
        icon,
        labelBg,
        labelText,
        subText,
        x: 0,
        y: 0,
      });
    }
  }

  private computeMapRect(w: number, h: number): void {
    const isPlaying = this.latestState && this.latestState.screen === 'playing';
    const hudH = h <= 460 ? 48 : w <= 920 ? 56 : 64;
    const panelW = w <= 920 ? (h <= 460 ? 286 : 296) : 348;

    if (isPlaying) {
      this.mapRect = {
        x: 0,
        y: hudH,
        w: Math.max(260, w - panelW),
        h: Math.max(200, h - hudH),
      };
    } else {
      this.mapRect = { x: 0, y: 0, w, h };
    }
  }

  public layoutScene(w: number, h: number): void {
    if (!this.bgMap) return;
    this.computeMapRect(w, h);

    const cx = this.mapRect.x + this.mapRect.w * 0.5;
    const cy = this.mapRect.y + this.mapRect.h * 0.5;

    // Cover the visible map area with bg_petrograd_map (2048x1024)
    const scaleX = this.mapRect.w / 2048;
    const scaleY = this.mapRect.h / 1024;
    const coverScale = Math.max(scaleX, scaleY) * 1.02;
    this.bgMap.setPosition(cx, cy).setScale(coverScale);

    // Position nodes inside padded mapRect
    const padX = Math.min(54, this.mapRect.w * 0.08);
    const padY = Math.min(48, this.mapRect.h * 0.11);
    const usableW = Math.max(120, this.mapRect.w - padX * 2);
    const usableH = Math.max(120, this.mapRect.h - padY * 2);
    const nodeScale = Phaser.Math.Clamp(Math.min(this.mapRect.w / 920, this.mapRect.h / 620), 0.68, 1.05);

    for (const nv of this.nodeVisuals.values()) {
      nv.x = this.mapRect.x + padX + nv.def.nx * usableW;
      nv.y = this.mapRect.y + padY + nv.def.ny * usableH;
      nv.container.setPosition(nv.x, nv.y).setScale(nodeScale);
    }

    this.redrawStaticAndDynamic();
  }

  public syncState(state: GameStateSnapshot, report?: TurnReport | null): void {
    const prevScreen = this.latestState?.screen;
    this.latestState = state;
    if (prevScreen !== state.screen) {
      this.layoutScene(this.scale.width, this.scale.height);
    }

    if (report) {
      this.spawnDispatchTrains(state);
      if (report.militiaSeizedCars > 0) {
        const yards = this.nodeVisuals.get('yards');
        if (yards) {
          this.spawnFloatingBanner(
            yards.x,
            yards.y - 36,
            `MILITIA SEIZED ${report.militiaSeizedCars} CAR${report.militiaSeizedCars > 1 ? 'S' : ''}!`,
            '#C81D25'
          );
        }
      }
      if (report.fuelStrikeStarted) {
        const yards = this.nodeVisuals.get('yards');
        if (yards) {
          this.spawnFloatingBanner(yards.x, yards.y - 62, 'FUEL STRIKE! LINES FROZEN', '#4A6475');
        }
      }
    }

    this.redrawStaticAndDynamic();
  }

  private spawnAmbientTrains(): void {
    // 2 slow ambient trains for a living map even on the title screen
    this.trains = [];
    this.launchTrainBetween('hinterland', 'yards', 0.16, true);
    this.launchTrainBetween('palace', 'front', 0.13, true);
  }

  private spawnDispatchTrains(state: GameStateSnapshot): void {
    // Remove previous non-ambient trains
    for (let i = this.trains.length - 1; i >= 0; i--) {
      if (!this.trains[i].ambient) {
        this.trains[i].sprite.destroy();
        this.trains.splice(i, 1);
      }
    }

    if (state.allocation.urbanGrain > 0) {
      this.launchTrainBetween('hinterland', 'yards', 0.65, false);
      this.launchTrainBetween('yards', 'palace', 0.58, false);
      this.launchTrainBetween('yards', 'vyborg', 0.54, false);
    }
    if (state.allocation.frontSupply > 0) {
      this.launchTrainBetween('palace', 'front', 0.62, false);
    }
    if (state.allocation.railMaintenance > 0) {
      this.launchTrainBetween('yards', 'narva', 0.56, false);
    }
  }

  private launchTrainBetween(fromId: string, toId: string, speed: number, ambient: boolean): void {
    const a = this.nodeVisuals.get(fromId);
    const b = this.nodeVisuals.get(toId);
    if (!a || !b) return;

    const sprite = this.add.image(a.x, a.y, 'locomotive').setDepth(7).setScale(0.16);
    const angle = Phaser.Math.Angle.Between(a.x, a.y, b.x, b.y);
    sprite.setRotation(angle);

    this.trains.push({
      sprite,
      fromX: a.x,
      fromY: a.y,
      toX: b.x,
      toY: b.y,
      progress: ambient ? Math.random() : 0,
      speed,
      ambient,
    });
  }

  private spawnFloatingBanner(x: number, y: number, message: string, bgHex: string): void {
    const txt = this.add
      .text(x, y, message, {
        fontFamily: 'ChakraPetch, Impact, sans-serif',
        fontSize: '14px',
        color: '#F5F0E6',
        backgroundColor: bgHex,
        padding: { x: 8, y: 4 },
      })
      .setOrigin(0.5, 0.5)
      .setDepth(20);

    this.banners.push({
      text: txt,
      life: 0,
      maxLife: 2.2,
      vy: -24,
    });
  }

  private redrawStaticAndDynamic(): void {
    if (!this.railGraphics || !this.latestState) return;
    const state = this.latestState;

    // 1. Draw Constructivist Rail Lines
    this.railGraphics.clear();
    for (const line of state.railLines) {
      const a = this.nodeVisuals.get(line.from);
      const b = this.nodeVisuals.get(line.to);
      if (!a || !b) continue;

      const color = line.frozen
        ? 0x4a6475
        : line.integrity < 50
          ? 0xc81d25
          : 0x1c1917;

      // Outer cream halo for high contrast over map blocks
      this.railGraphics.lineStyle(9, 0xf5f0e6, 0.88);
      this.railGraphics.beginPath();
      this.railGraphics.moveTo(a.x, a.y);
      this.railGraphics.lineTo(b.x, b.y);
      this.railGraphics.strokePath();

      // Main rail track
      this.railGraphics.lineStyle(4, color, 1);
      this.railGraphics.beginPath();
      this.railGraphics.moveTo(a.x, a.y);
      this.railGraphics.lineTo(b.x, b.y);
      this.railGraphics.strokePath();

      // Geometric railway sleepers / ties
      const dist = Phaser.Math.Distance.Between(a.x, a.y, b.x, b.y);
      const steps = Math.max(4, Math.floor(dist / 16));
      const angle = Phaser.Math.Angle.Between(a.x, a.y, b.x, b.y) + Math.PI / 2;
      const dx = Math.cos(angle) * 6;
      const dy = Math.sin(angle) * 6;

      this.railGraphics.lineStyle(2, color, 0.9);
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const px = Phaser.Math.Linear(a.x, b.x, t);
        const py = Phaser.Math.Linear(a.y, b.y, t);
        this.railGraphics.beginPath();
        this.railGraphics.moveTo(px - dx, py - dy);
        this.railGraphics.lineTo(px + dx, py + dy);
        this.railGraphics.strokePath();
      }

      // Midpoint integrity/frozen marker diamond
      const mx = (a.x + b.x) * 0.5;
      const my = (a.y + b.y) * 0.5;
      this.railGraphics.fillStyle(line.frozen ? 0x4a6475 : 0xf5f0e6, 1);
      this.railGraphics.lineStyle(2, 0x1c1917, 1);
      this.railGraphics.fillRect(mx - 6, my - 6, 12, 12);
      this.railGraphics.strokeRect(mx - 6, my - 6, 12, 12);
    }

    // 2. Update Node Medallions & Status Badges
    for (const nv of this.nodeVisuals.values()) {
      const selected = state.selectedNodeId === nv.def.id;
      nv.ring.clear();

      // Back medallion circle (cream paper with charcoal or crimson Constructivist border)
      nv.ring.fillStyle(0xf5f0e6, 0.96);
      nv.ring.fillCircle(0, 0, 31);
      nv.ring.lineStyle(selected ? 5 : 3, selected ? 0xc81d25 : 0x1c1917, 1);
      nv.ring.strokeCircle(0, 0, 31);

      // Show dynamic sub-badge on key nodes
      if (nv.def.id === 'yards' && state.fuelStrikeTurns > 0) {
        nv.subText.setText(`FROZEN ${state.fuelStrikeTurns}T`).setBackgroundColor('#4A6475').setVisible(true);
      } else if (nv.def.id === 'yards' && state.militiaAlert) {
        nv.subText.setText('MILITIA RISK').setBackgroundColor('#C81D25').setVisible(true);
      } else if (nv.def.id === 'palace' && state.siegePressure >= 55) {
        nv.subText.setText(`SIEGE ${state.siegePressure}%`).setBackgroundColor('#C81D25').setVisible(true);
      } else if (nv.def.id === 'front' && state.offensiveStrain) {
        nv.subText.setText('OFFENSIVE').setBackgroundColor('#C81D25').setVisible(true);
      } else {
        nv.subText.setVisible(false);
      }
    }
  }

  private drawBreadQueuesAndSiege(timeSec: number): void {
    if (!this.queueGraphics || !this.siegeGraphics || !this.latestState) return;
    const state = this.latestState;
    const shortage = Phaser.Math.Clamp((75 - state.gauges.breadSupply) / 75, 0, 1);

    this.queueGraphics.clear();

    // Animated snaking bread queues around Vyborg, Narva, and Central/Winter Palace
    const queueNodes: Array<{ id: string; dirX: number; dirY: number }> = [
      { id: 'vyborg', dirX: -1, dirY: -0.35 },
      { id: 'palace', dirX: -0.25, dirY: -1 },
      { id: 'narva', dirX: -1, dirY: 0.25 },
    ];

    // Interpolate color from cream/charcoal to bold crimson (#C81D25) as shortage worsens
    const r = Math.round(Phaser.Math.Linear(44, 200, shortage));
    const g = Math.round(Phaser.Math.Linear(39, 29, shortage));
    const b = Math.round(Phaser.Math.Linear(36, 37, shortage));
    const queueColor = (r << 16) | (g << 8) | b;

    const queueCount = Math.max(3, Math.round(3 + shortage * 13));

    for (const qn of queueNodes) {
      const nv = this.nodeVisuals.get(qn.id);
      if (!nv) continue;

      const baseX = nv.x + qn.dirX * 38;
      const baseY = nv.y + qn.dirY * 32;

      // Draw snaking geometric citizen blocks
      for (let i = 0; i < queueCount; i++) {
        const wave = Math.sin(timeSec * (2.2 + shortage * 3.5) + i * 0.65) * 4;
        const stepDist = i * 9;
        const px = baseX + qn.dirX * stepDist + -qn.dirY * wave;
        const py = baseY + qn.dirY * stepDist + qn.dirX * wave;

        // Backing cream outline
        this.queueGraphics.fillStyle(0xf5f0e6, 0.92);
        this.queueGraphics.fillRect(px - 4.5, py - 4.5, 9, 9);

        // Citizen block shifting toward crimson
        this.queueGraphics.fillStyle(queueColor, 1);
        this.queueGraphics.fillRect(px - 3, py - 3, 6, 6);
      }
    }

    // Converging Constructivist Crimson Siege Wedges on Winter Palace when pressure is high
    this.siegeGraphics.clear();
    if (state.siegePressure >= 48) {
      const palace = this.nodeVisuals.get('palace');
      if (palace) {
        const intensity = Phaser.Math.Clamp((state.siegePressure - 48) / 52, 0.15, 1);
        const pulse = Math.sin(timeSec * 4.5) * 6;
        const dist = 76 - intensity * 26 + pulse;

        this.siegeGraphics.fillStyle(0xc81d25, 0.4 + intensity * 0.45);
        this.siegeGraphics.lineStyle(2, 0x1c1917, 0.9);

        const angles = [-Math.PI * 0.75, -Math.PI * 0.25, Math.PI * 0.25, Math.PI * 0.75];
        for (const a of angles) {
          const tipX = palace.x + Math.cos(a) * dist;
          const tipY = palace.y + Math.sin(a) * dist;
          const backX = palace.x + Math.cos(a) * (dist + 26);
          const backY = palace.y + Math.sin(a) * (dist + 26);
          const perpX = -Math.sin(a) * 10;
          const perpY = Math.cos(a) * 10;

          this.siegeGraphics.beginPath();
          this.siegeGraphics.moveTo(tipX, tipY);
          this.siegeGraphics.lineTo(backX + perpX, backY + perpY);
          this.siegeGraphics.lineTo(backX - perpX, backY - perpY);
          this.siegeGraphics.closePath();
          this.siegeGraphics.fillPath();
          this.siegeGraphics.strokePath();
        }
      }
    }
  }

  public stepSimulationVisuals(dt: number): void {
    this.elapsed += dt;

    // Update animated trains along rail lines
    for (let i = this.trains.length - 1; i >= 0; i--) {
      const tr = this.trains[i];
      tr.progress += tr.speed * dt;
      if (tr.progress >= 1) {
        if (tr.ambient) {
          tr.progress = 0;
        } else {
          tr.sprite.destroy();
          this.trains.splice(i, 1);
          continue;
        }
      }
      const x = Phaser.Math.Linear(tr.fromX, tr.toX, tr.progress);
      const y = Phaser.Math.Linear(tr.fromY, tr.toY, tr.progress);
      tr.sprite.setPosition(x, y);
    }

    // Update floating alerts
    for (let i = this.banners.length - 1; i >= 0; i--) {
      const b = this.banners[i];
      b.life += dt;
      b.text.y += b.vy * dt;
      b.text.setAlpha(Math.max(0, 1 - b.life / b.maxLife));
      if (b.life >= b.maxLife) {
        b.text.destroy();
        this.banners.splice(i, 1);
      }
    }

    this.drawBreadQueuesAndSiege(this.elapsed);
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    this.stepSimulationVisuals(dt);
  }
}

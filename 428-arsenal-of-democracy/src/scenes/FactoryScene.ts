import Phaser from 'phaser';
import { BAY_CONFIGS, PRODUCTS, WORLD_HEIGHT, WORLD_WIDTH } from '../config';
import { ArsenalSimulation } from '../sim/simulation';
import { ProductType } from '../types';

interface BayVisual {
  id: number;
  container: Phaser.GameObjects.Container;
  frameGraphics: Phaser.GameObjects.Graphics;
  blueprintOverlay: Phaser.GameObjects.Rectangle;
  unitSprites: Phaser.GameObjects.Image[];
  crane: Phaser.GameObjects.Image;
  workers: Phaser.GameObjects.Image[];
  sparks: Phaser.GameObjects.Arc[];
  headerText: Phaser.GameObjects.Text;
  statusText: Phaser.GameObjects.Text;
  progressBg: Phaser.GameObjects.Rectangle;
  progressFill: Phaser.GameObjects.Rectangle;
  spotlight: Phaser.GameObjects.Image;
  cranePhase: number;
}

export class FactoryScene extends Phaser.Scene {
  private sim!: ArsenalSimulation;
  private bayVisuals: BayVisual[] = [];
  private nightOverlay!: Phaser.GameObjects.Rectangle;
  private railConvoySprite!: Phaser.GameObjects.Image;
  private onResizeBound?: () => void;
  private readyCallback?: () => void;

  constructor() {
    super('FactoryScene');
  }

  public bindSimulation(sim: ArsenalSimulation, onReady: () => void): void {
    this.sim = sim;
    this.readyCallback = onReady;
  }

  public preload(): void {
    this.load.image('factory_floor', 'assets/backgrounds/factory_floor.png');
    this.load.image('unit_car', 'assets/sprites/unit_car.png');
    this.load.image('unit_truck', 'assets/sprites/unit_truck.png');
    this.load.image('unit_bomber', 'assets/sprites/unit_bomber.png');
    this.load.image('unit_liberty_ship', 'assets/sprites/unit_liberty_ship.png');
    this.load.image('gantry_crane', 'assets/sprites/gantry_crane.png');
    this.load.image('worker_welder', 'assets/sprites/worker_welder.png');
  }

  public create(): void {
    this.bayVisuals = [];

    // Generate soft radial spotlight texture once for 24-hour night shifts
    if (!this.textures.exists('warm_spotlight')) {
      const tex = this.textures.createCanvas('warm_spotlight', 256, 256);
      if (tex) {
        const ctx = tex.getContext();
        const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 126);
        grad.addColorStop(0, 'rgba(255, 224, 130, 0.85)');
        grad.addColorStop(0.45, 'rgba(233, 180, 76, 0.42)');
        grad.addColorStop(1, 'rgba(233, 180, 76, 0.0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 256, 256);
        tex.refresh();
      }
    }

    // Background illuminated factory floorplan
    this.add
      .image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, 'factory_floor')
      .setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT)
      .setDepth(0);

    // Central rail convoy dispatch truck/train visual along horizontal track
    this.railConvoySprite = this.add
      .image(-120, WORLD_HEIGHT / 2, 'unit_truck')
      .setScale(0.38)
      .setDepth(14)
      .setAlpha(0.95);

    // Create 4 interactive factory bays
    for (const cfg of BAY_CONFIGS) {
      const bayContainer = this.add.container(cfg.x, cfg.y).setDepth(5);

      const frameGraphics = this.add.graphics();
      bayContainer.add(frameGraphics);

      // Glowing blueprint schematic overlay (pulsed during retooling)
      const blueprintOverlay = this.add
        .rectangle(0, 0, cfg.width - 16, cfg.height - 16, 0x2b7cb8, 0)
        .setStrokeStyle(3, 0x56b4e9, 0);
      bayContainer.add(blueprintOverlay);

      // Assembly line units (2 sprites rolling left -> right along the floor)
      const unitSprites: Phaser.GameObjects.Image[] = [];
      for (let i = 0; i < 2; i++) {
        const sprite = this.add.image(-180 + i * 320, 8, PRODUCTS[cfg.initialProduct].spriteKey);
        bayContainer.add(sprite);
        unitSprites.push(sprite);
      }

      // Overhead gantry crane
      const crane = this.add.image(0, 8, 'gantry_crane').setScale(0.95).setAlpha(0.92);
      bayContainer.add(crane);

      // Factory welder/riveter workers along top & bottom edges of assembly line
      const workerPositions = [
        { x: -240, y: -96, rot: Math.PI * 0.5 },
        { x: -75, y: -96, rot: Math.PI * 0.5 },
        { x: 95, y: -96, rot: Math.PI * 0.5 },
        { x: 245, y: -96, rot: Math.PI * 0.5 },
        { x: -175, y: 102, rot: -Math.PI * 0.5 },
        { x: 15, y: 102, rot: -Math.PI * 0.5 },
        { x: 195, y: 102, rot: -Math.PI * 0.5 },
      ];
      const workers: Phaser.GameObjects.Image[] = [];
      const sparks: Phaser.GameObjects.Arc[] = [];

      for (const wp of workerPositions) {
        const w = this.add
          .image(wp.x, wp.y, 'worker_welder')
          .setScale(0.27)
          .setRotation(wp.rot);
        bayContainer.add(w);
        workers.push(w);

        const sparkY = wp.y < 0 ? wp.y + 30 : wp.y - 30;
        const sp = this.add.circle(wp.x, sparkY, 7, 0xffdf73, 0).setBlendMode(Phaser.BlendModes.ADD);
        bayContainer.add(sp);
        sparks.push(sp);
      }

      // Crisp in-world stencil header plate
      const labelBg = this.add
        .rectangle(-cfg.width / 2 + 165, -cfg.height / 2 + 24, 310, 34, 0x101b33, 0.9)
        .setStrokeStyle(2, 0xe9b44c, 0.9);
      bayContainer.add(labelBg);

      const headerText = this.add
        .text(-cfg.width / 2 + 22, -cfg.height / 2 + 12, `BAY ${cfg.id + 1} • ${cfg.shortName}`, {
          fontFamily: 'IndustrialDisplay, sans-serif',
          fontSize: '19px',
          color: '#F7CD72',
        });
      bayContainer.add(headerText);

      // Status pill (top-right of bay)
      const statusBg = this.add
        .rectangle(cfg.width / 2 - 125, -cfg.height / 2 + 24, 224, 34, 0x101b33, 0.9)
        .setStrokeStyle(2, 0x56b4e9, 0.85);
      bayContainer.add(statusBg);

      const statusText = this.add
        .text(cfg.width / 2 - 125, -cfg.height / 2 + 24, 'CARS • 100%', {
          fontFamily: 'MechanicalMono, monospace',
          fontSize: '15px',
          fontStyle: 'bold',
          color: '#F5EFE6',
        })
        .setOrigin(0.5);
      bayContainer.add(statusText);

      // Bottom bay progress bar
      const progressBg = this.add
        .rectangle(0, cfg.height / 2 - 16, cfg.width - 40, 14, 0x0c1428, 0.92)
        .setStrokeStyle(1.5, 0x42557c, 1);
      bayContainer.add(progressBg);

      const progressFill = this.add
        .rectangle(-(cfg.width - 44) / 2, cfg.height / 2 - 16, 0, 10, 0xe9b44c, 1)
        .setOrigin(0, 0.5);
      bayContainer.add(progressFill);

      // Interactive tap/click zone for bay selection
      const hitZone = this.add
        .zone(0, 0, cfg.width, cfg.height)
        .setInteractive({ useHandCursor: true });
      hitZone.on('pointerdown', () => {
        if (this.sim && this.sim.state.screen === 'playing') {
          this.sim.selectBay(cfg.id);
        }
      });
      bayContainer.add(hitZone);

      // Sweeping warm golden spotlight (visible during 24H night shifts)
      const spotlight = this.add
        .image(cfg.x, cfg.y, 'warm_spotlight')
        .setDisplaySize(540, 420)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(24)
        .setAlpha(0);

      this.bayVisuals.push({
        id: cfg.id,
        container: bayContainer,
        frameGraphics,
        blueprintOverlay,
        unitSprites,
        crane,
        workers,
        sparks,
        headerText,
        statusText,
        progressBg,
        progressFill,
        spotlight,
        cranePhase: cfg.id * 1.4,
      });
    }

    // Full-floorplan nighttime darkness overlay
    this.nightOverlay = this.add
      .rectangle(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, WORLD_WIDTH + 400, WORLD_HEIGHT + 400, 0x071024, 0)
      .setDepth(20);

    // Subscribe to simulation visual callouts
    if (this.sim) {
      this.sim.on('unit-completed', ({ bayId, product }) => {
        const cfg = BAY_CONFIGS[bayId];
        if (!cfg) return;
        const label =
          product === 'ship'
            ? 'LIBERTY SHIP LAUNCHED!'
            : product === 'bomber'
              ? 'HEAVY BOMBER ROLLED OUT!'
              : product === 'truck'
                ? '+1 SUPPLY TRUCK'
                : product === 'depot'
                  ? '+16 STEEL +10 ALUM +11 RUB'
                  : '+MORALE (COUPE)';
        const color = product === 'ship' || product === 'bomber' ? '#F7CD72' : '#56B4E9';
        this.spawnFloatingBanner(cfg.x, cfg.y - 40, label, color);
      });

      this.sim.on('scrap-drive', ({ steel, aluminum, rubber }) => {
        const depot = BAY_CONFIGS[3];
        this.spawnFloatingBanner(
          depot.x,
          depot.y - 55,
          `SCRAP DRIVE: +${steel} ST  +${aluminum} AL  +${rubber} RB`,
          '#F7CD72'
        );
      });

      this.sim.on('convoy-resolved', ({ convoy, success }) => {
        this.spawnFloatingBanner(
          WORLD_WIDTH / 2,
          WORLD_HEIGHT / 2 - 40,
          success ? `${convoy.title} DELIVERED!` : `${convoy.title} DELAYED!`,
          success ? '#46B978' : '#FF7882'
        );
      });
    }

    // Camera responsive framing
    this.updateCameraLayout();
    this.onResizeBound = () => this.updateCameraLayout();
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      if (this.onResizeBound) {
        this.scale.off('resize', this.onResizeBound);
      }
    });

    if (this.readyCallback) {
      this.readyCallback();
    }
  }

  private updateCameraLayout(): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const vw = this.scale.width;
    const vh = this.scale.height;

    // Reserve gentle breathing room for top and bottom diegetic HUD bars
    const hudReserveY = vh < 520 ? 115 : 155;
    const availH = Math.max(220, vh - hudReserveY);
    const zoom = Math.min(vw / (WORLD_WIDTH + 60), availH / (WORLD_HEIGHT + 40));

    cam.setZoom(zoom);
    cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2 - 8);
    cam.setBackgroundColor('#101B33');
  }

  private spawnFloatingBanner(x: number, y: number, message: string, color: string): void {
    if (!this.scene.isActive()) return;
    const txt = this.add
      .text(x, y, message, {
        fontFamily: 'IndustrialDisplay, sans-serif',
        fontSize: '26px',
        color,
        stroke: '#0C1324',
        strokeThickness: 6,
      })
      .setOrigin(0.5)
      .setDepth(30);

    this.tweens.add({
      targets: txt,
      y: y - 75,
      alpha: 0,
      duration: 1500,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  private getUnitScale(product: ProductType): number {
    switch (product) {
      case 'ship':
        return 0.92;
      case 'bomber':
        return 0.68;
      case 'truck':
        return 0.65;
      case 'car':
        return 0.62;
      case 'depot':
        return 0.56;
    }
  }

  public update(time: number, delta: number): void {
    if (!this.sim) return;
    const dt = delta / 1000;
    this.sim.step(dt);

    const st = this.sim.state;

    // Animate central rail supply truck gliding across the floorplan
    if (this.railConvoySprite) {
      const railSpeed = st.paused ? 0 : st.screen === 'playing' ? 130 * st.speed : 55;
      this.railConvoySprite.x += railSpeed * dt;
      if (this.railConvoySprite.x > WORLD_WIDTH + 140) {
        this.railConvoySprite.x = -140;
      }
    }

    // Smooth day/night darkness curve
    let nightStrength = 0;
    if (st.timeOfDay > 0.5 && st.timeOfDay < 0.62) {
      nightStrength = (st.timeOfDay - 0.5) / 0.12;
    } else if (st.timeOfDay >= 0.62 && st.timeOfDay < 0.92) {
      nightStrength = 1;
    } else if (st.timeOfDay >= 0.92) {
      nightStrength = 1 - (st.timeOfDay - 0.92) / 0.08;
    }
    this.nightOverlay.setAlpha(nightStrength * 0.56);

    // Update each bay's assembly line, crane, workers, blueprint overlay & spotlights
    const tSec = time / 1000;
    for (let i = 0; i < this.bayVisuals.length; i++) {
      const vis = this.bayVisuals[i];
      const bay = st.bays[i];
      const cfg = BAY_CONFIGS[i];
      if (!bay || !cfg) continue;

      const isSelected = st.selectedBayId === bay.id;
      const isRetooling = bay.retoolingTo !== null;

      // Selection / retool highlight border
      vis.frameGraphics.clear();
      if (isSelected) {
        vis.frameGraphics.lineStyle(5, 0xf7cd72, 0.95);
        vis.frameGraphics.strokeRoundedRect(-cfg.width / 2, -cfg.height / 2, cfg.width, cfg.height, 8);
      } else if (bay.stalledReason) {
        const pulse = 0.55 + 0.45 * Math.sin(tSec * 6);
        vis.frameGraphics.lineStyle(4, 0xe04848, pulse);
        vis.frameGraphics.strokeRoundedRect(-cfg.width / 2, -cfg.height / 2, cfg.width, cfg.height, 8);
      }

      // Glowing blueprint schematic overlay while retooling
      if (isRetooling) {
        const pulse = 0.22 + 0.14 * Math.sin(tSec * 5.5);
        vis.blueprintOverlay.setFillStyle(0x236ba8, pulse);
        vis.blueprintOverlay.setStrokeStyle(3, 0x7ad3ff, 0.85);
      } else {
        vis.blueprintOverlay.setFillStyle(0x236ba8, 0);
        vis.blueprintOverlay.setStrokeStyle(3, 0x56b4e9, 0);
      }

      // Update moving units on the assembly conveyor
      const activeProduct = bay.retoolingTo ?? bay.product;
      const texKey = PRODUCTS[activeProduct].spriteKey;
      const unitScale = this.getUnitScale(activeProduct);
      const trackSpan = cfg.width - 210;

      for (let u = 0; u < vis.unitSprites.length; u++) {
        const spr = vis.unitSprites[u];
        if (spr.texture.key !== texKey) {
          spr.setTexture(texKey);
        }
        spr.setScale(unitScale);
        const phase = (bay.buildProgress + u * 0.5) % 1;
        spr.x = -trackSpan / 2 + phase * trackSpan;
        spr.setAlpha(isRetooling ? 0.35 : 0.98);
        // Hide second sprite for giant Liberty ships so they don't overlap
        spr.setVisible(activeProduct !== 'ship' || u === 0);
      }

      // Gantry crane sweep
      const craneSpeed = st.paused ? 0 : isRetooling ? 2.1 : 0.85 * bay.efficiency;
      vis.cranePhase += dt * craneSpeed;
      vis.crane.x = Math.sin(vis.cranePhase) * (cfg.width * 0.28);

      // Visible welder workers scaled to assigned staff + welding sparks
      const visibleWorkers = Math.min(vis.workers.length, Math.max(1, bay.assignedWorkers));
      for (let w = 0; w < vis.workers.length; w++) {
        const active = w < visibleWorkers;
        vis.workers[w].setVisible(active);
        const spark = vis.sparks[w];
        if (active && !st.paused && !bay.stalledReason) {
          const flash = Math.sin(tSec * 14 + w * 2.3 + i * 1.7);
          spark.setAlpha(flash > 0.72 ? 0.95 : 0);
          spark.setScale(flash > 0.72 ? 0.9 + Math.random() * 0.5 : 0.5);
        } else {
          spark.setAlpha(0);
        }
      }

      // Bay status text & progress bar
      const barMaxW = cfg.width - 44;
      if (isRetooling && bay.retoolingTo) {
        vis.statusText.setText(`RETOOL: ${PRODUCTS[bay.retoolingTo].shortLabel.toUpperCase()}`);
        vis.statusText.setColor('#7AD3FF');
        vis.progressFill.setFillStyle(0x56b4e9, 1);
        vis.progressFill.width = Math.max(4, barMaxW * Math.min(1, bay.retoolProgress));
      } else if (bay.stalledReason) {
        vis.statusText.setText(bay.stalledReason.toUpperCase());
        vis.statusText.setColor('#FF8A93');
        vis.progressFill.setFillStyle(0xe04848, 1);
        vis.progressFill.width = Math.max(4, barMaxW * Math.min(1, bay.buildProgress));
      } else {
        const effPct = Math.round(bay.efficiency * 100);
        vis.statusText.setText(`${PRODUCTS[bay.product].shortLabel.toUpperCase()} • ${effPct}%`);
        vis.statusText.setColor('#F5EFE6');
        vis.progressFill.setFillStyle(0xe9b44c, 1);
        vis.progressFill.width = Math.max(4, barMaxW * Math.min(1, bay.buildProgress));
      }

      // Sweeping warm golden spotlights when 24-hour night shifts are active at night
      if (st.nightShiftsActive && nightStrength > 0.05) {
        const sweepX = Math.sin(tSec * 1.15 + i * 1.6) * (cfg.width * 0.24);
        const sweepY = Math.cos(tSec * 0.8 + i * 1.1) * 35;
        vis.spotlight.setPosition(cfg.x + sweepX, cfg.y + sweepY);
        vis.spotlight.setAlpha(nightStrength * 0.52);
      } else {
        vis.spotlight.setAlpha(0);
      }
    }
  }
}

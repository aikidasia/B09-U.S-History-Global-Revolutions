import Phaser from 'phaser';
import {
  CHART_HEIGHT,
  CHART_WIDTH,
  COMMODITIES,
  COMMODITY_ORDER,
  PORTS,
  REGION_INFO,
  VESSEL_SPECS,
} from '../data/worldData';
import { TradeSim } from '../sim/TradeSim';

interface PortVisual {
  container: Phaser.GameObjects.Container;
  ring: Phaser.GameObjects.Arc;
  badgeIcons: Phaser.GameObjects.Image[];
  stockText: Phaser.GameObjects.Text;
}

interface VesselVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  cargoIcon: Phaser.GameObjects.Image;
  selectRing: Phaser.GameObjects.Arc;
  wakeTimer: number;
}

interface PatrolVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Arc;
}

export class ChartScene extends Phaser.Scene {
  private sim!: TradeSim;
  private onReadyCallback?: () => void;
  private onTickCallback?: () => void;

  private chartBg!: Phaser.GameObjects.Image;
  private routesGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;

  private portVisuals = new Map<string, PortVisual>();
  private vesselVisuals = new Map<string, VesselVisual>();
  private patrolVisuals = new Map<string, PatrolVisual>();
  private weatherParticles: Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    alpha: number;
  }> = [];

  private resizeHandler?: () => void;
  private simListenersBound = false;

  constructor() {
    super({ key: 'ChartScene' });
  }

  public bindRuntime(sim: TradeSim, onReady: () => void, onTick: () => void): void {
    this.sim = sim;
    this.onReadyCallback = onReady;
    this.onTickCallback = onTick;
  }

  public preload(): void {
    this.load.image('atlantic_chart', 'assets/backgrounds/atlantic_chart.png');
    this.load.image('sloop_merchant', 'assets/sprites/sloop_merchant.png');
    this.load.image('sloop_brigantine', 'assets/sprites/sloop_brigantine.png');
    this.load.image('royal_patrol', 'assets/sprites/royal_patrol.png');
    this.load.image('port_harbor', 'assets/sprites/port_harbor.png');

    for (const cid of COMMODITY_ORDER) {
      const c = COMMODITIES[cid];
      this.load.image(c.spriteKey, c.imgPath);
    }
  }

  public create(): void {
    this.portVisuals.clear();
    this.vesselVisuals.clear();
    this.patrolVisuals.clear();

    // Base 18th-century maritime chart
    this.chartBg = this.add.image(CHART_WIDTH * 0.5, CHART_HEIGHT * 0.5, 'atlantic_chart');
    this.chartBg.setOrigin(0.5, 0.5);
    this.chartBg.setDepth(0);

    // Subtle regional parchment banners inked directly on the inland map
    this.createRegionInscriptions();

    // Dotted sea lane routes layer
    this.routesGfx = this.add.graphics().setDepth(2);

    // Build Port markers
    for (const def of PORTS) {
      this.createPortMarker(def.id);
    }

    // Build Royal Patrol visuals
    for (const patrol of this.sim.patrols) {
      this.createPatrolVisual(patrol.id);
    }

    // Sync initial vessels
    this.syncVesselVisuals();

    // Weather / wake / atmospheric overlay
    this.fxGfx = this.add.graphics().setDepth(20);
    this.initWeatherParticles();

    // Click empty ocean to clear selection
    this.input.on('pointerdown', (_pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      if (currentlyOver.length === 0 && this.sim.screen === 'playing') {
        this.sim.selectPort(null);
        this.sim.selectVessel(null);
      }
    });

    if (!this.simListenersBound) {
      this.simListenersBound = true;
      this.sim.on('mapCallout', ({ x, y, text, color }) => this.spawnCallout(x, y, text, color));
      this.sim.on('cropFailed', ({ x, y }) => {
        this.cameras.main.shake(180, 0.004);
        this.spawnBurstRing(x, y, 0x962924);
      });
      this.sim.on('patrolIntercept', ({ x, y }) => {
        this.cameras.main.shake(220, 0.005);
        this.spawnBurstRing(x, y, 0xb52822);
      });
      this.sim.on('stateChanged', () => {
        if (this.scene.isActive()) {
          this.syncVesselVisuals();
          this.refreshPortMarkers();
        }
      });
    }

    // Responsive camera framing
    this.layoutCamera();
    this.resizeHandler = () => this.layoutCamera();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) this.scale.off('resize', this.resizeHandler);
    });

    this.refreshPortMarkers();
    this.onReadyCallback?.();
  }

  private createRegionInscriptions(): void {
    const labels: Array<{ x: number; y: number; text: string; sub: string; color: string }> = [
      {
        x: CHART_WIDTH * 0.29,
        y: CHART_HEIGHT * 0.14,
        text: 'NEW ENGLAND',
        sub: 'Timber · Shipyards · Cod',
        color: '#233b47',
      },
      {
        x: CHART_WIDTH * 0.25,
        y: CHART_HEIGHT * 0.36,
        text: 'MIDDLE COLONIES',
        sub: 'Wheat · Grain · Iron',
        color: '#6b4e16',
      },
      {
        x: CHART_WIDTH * 0.21,
        y: CHART_HEIGHT * 0.69,
        text: 'SOUTHERN COLONIES',
        sub: 'Tobacco · Rice · Indigo',
        color: '#2c4a28',
      },
    ];

    for (const l of labels) {
      this.add
        .text(l.x, l.y, l.text, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '26px',
          fontStyle: 'bold',
          color: l.color,
          letterSpacing: 3,
        })
        .setOrigin(0.5)
        .setAlpha(0.72)
        .setDepth(1);

      this.add
        .text(l.x, l.y + 24, l.sub, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '16px',
          fontStyle: 'italic',
          color: '#3d3024',
        })
        .setOrigin(0.5)
        .setAlpha(0.7)
        .setDepth(1);
    }
  }

  private createPortMarker(portId: string): void {
    const port = this.sim.ports.get(portId);
    if (!port) return;
    const x = port.def.nx * CHART_WIDTH;
    const y = port.def.ny * CHART_HEIGHT;
    const reg = REGION_INFO[port.def.region];

    const container = this.add.container(x, y).setDepth(6);

    const ring = this.add.circle(0, 0, 38, Phaser.Display.Color.HexStringToColor(reg.colorHex).color, 0.14);
    ring.setStrokeStyle(3, Phaser.Display.Color.HexStringToColor(reg.colorHex).color, 0.85);
    container.add(ring);

    const harborImg = this.add.image(0, -4, 'port_harbor').setDisplaySize(54, 54);
    container.add(harborImg);

    // Inked parchment nameplate
    const plate = this.add.rectangle(0, 32, 134, 24, 0xf6ebd2, 0.92);
    plate.setStrokeStyle(1.5, 0x705534, 0.9);
    container.add(plate);

    const nameText = this.add
      .text(0, 32, port.def.isCustomsHub ? `⚓ ${port.def.name}` : port.def.name, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#221b14',
      })
      .setOrigin(0.5);
    container.add(nameText);

    const stockText = this.add
      .text(0, 50, '', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#3c2e1f',
        backgroundColor: '#f6ebd2cc',
        padding: { x: 4, y: 1 },
      })
      .setOrigin(0.5);
    container.add(stockText);

    // Interactive hit circle (generous for touch & mouse)
    const hitZone = this.add.circle(0, 4, 46, 0x000000, 0).setInteractive({ useHandCursor: true });
    hitZone.on('pointerdown', () => {
      if (this.sim.screen !== 'playing') return;
      this.sim.selectPort(portId);
    });
    container.add(hitZone);

    this.portVisuals.set(portId, {
      container,
      ring,
      badgeIcons: [],
      stockText,
    });
  }

  private refreshPortMarkers(): void {
    for (const [portId, vis] of this.portVisuals.entries()) {
      const port = this.sim.ports.get(portId);
      if (!port) continue;

      const isSelected = this.sim.selectedPortId === portId;
      vis.ring.setScale(isSelected ? 1.18 : 1.0);
      vis.ring.setStrokeStyle(
        isSelected ? 4 : 2.5,
        isSelected ? 0xd4a02c : Phaser.Display.Color.HexStringToColor(REGION_INFO[port.def.region].colorHex).color,
        1
      );

      // Rebuild small commodity badges floating above the port
      for (const b of vis.badgeIcons) b.destroy();
      vis.badgeIcons = [];

      const count = port.industries.length;
      port.industries.forEach((cid, i) => {
        const offsetX = (i - (count - 1) * 0.5) * 28;
        const icon = this.add
          .image(offsetX, -38, COMMODITIES[cid].spriteKey)
          .setDisplaySize(26, 26);
        vis.container.add(icon);
        vis.badgeIcons.push(icon);
      });

      const totalStock = COMMODITY_ORDER.reduce((a, c) => a + port.stockpile[c], 0);
      vis.stockText.setText(totalStock > 0 ? `Stock: ${totalStock}` : '');
    }
  }

  private createPatrolVisual(patrolId: string): void {
    const patrol = this.sim.patrols.find((p) => p.id === patrolId);
    if (!patrol) return;

    const container = this.add.container(patrol.x, patrol.y).setDepth(9);
    const ring = this.add.circle(0, 0, patrol.detectRadius, 0x962924, 0.08);
    ring.setStrokeStyle(2, 0x962924, 0.42);
    container.add(ring);

    const sprite = this.add.image(0, 0, 'royal_patrol').setDisplaySize(64, 64);
    container.add(sprite);

    const label = this.add
      .text(0, 32, patrol.name, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#7a1915',
        backgroundColor: '#f6ebd2cc',
        padding: { x: 4, y: 1 },
      })
      .setOrigin(0.5);
    container.add(label);

    this.patrolVisuals.set(patrolId, { container, sprite, ring });
  }

  private syncVesselVisuals(): void {
    const activeIds = new Set(this.sim.vessels.map((v) => v.id));
    for (const [id, vis] of this.vesselVisuals.entries()) {
      if (!activeIds.has(id)) {
        vis.container.destroy();
        this.vesselVisuals.delete(id);
      }
    }

    for (const v of this.sim.vessels) {
      let vis = this.vesselVisuals.get(v.id);
      const spec = VESSEL_SPECS[v.vesselClass];
      if (!vis) {
        const container = this.add.container(v.x, v.y).setDepth(12);
        const selectRing = this.add.circle(0, 0, 32, 0xd4a02c, 0.16);
        selectRing.setStrokeStyle(3, 0xd4a02c, 0.95);
        selectRing.setVisible(false);
        container.add(selectRing);

        const sprite = this.add.image(0, 0, spec.spriteKey).setDisplaySize(54, 54);
        container.add(sprite);

        const cargoIcon = this.add.image(20, -20, 'comm_timber').setDisplaySize(22, 22).setVisible(false);
        container.add(cargoIcon);

        const hit = this.add.circle(0, 0, 34, 0x000000, 0).setInteractive({ useHandCursor: true });
        hit.on('pointerdown', () => {
          if (this.sim.screen !== 'playing') return;
          this.sim.selectVessel(v.id);
        });
        container.add(hit);

        vis = { container, sprite, cargoIcon, selectRing, wakeTimer: 0 };
        this.vesselVisuals.set(v.id, vis);
      }

      if (vis.sprite.texture.key !== spec.spriteKey) {
        vis.sprite.setTexture(spec.spriteKey);
        vis.sprite.setDisplaySize(v.vesselClass === 'brigantine' ? 66 : 54, v.vesselClass === 'brigantine' ? 66 : 54);
      }
      vis.selectRing.setVisible(this.sim.selectedVesselId === v.id);
    }
  }

  private initWeatherParticles(): void {
    this.weatherParticles = [];
    for (let i = 0; i < 28; i++) {
      this.weatherParticles.push({
        x: Math.random() * CHART_WIDTH,
        y: Math.random() * CHART_HEIGHT,
        vx: 14 + Math.random() * 22,
        vy: 16 + Math.random() * 26,
        size: 2.5 + Math.random() * 3,
        alpha: 0.25 + Math.random() * 0.4,
      });
    }
  }

  private layoutCamera(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    if (w <= 0 || h <= 0) return;

    // Fit the coastal chart cleanly so all 6 ports (nx 0.36..0.67, ny 0.08..0.82) are always legible
    const zoomX = w / CHART_WIDTH;
    const zoomY = h / CHART_HEIGHT;
    const zoom = Math.max(zoomX, zoomY);
    this.cameras.main.setZoom(zoom);
    // Focus slightly left of center where coastline + trade lanes sit
    this.cameras.main.centerOn(CHART_WIDTH * 0.49, CHART_HEIGHT * 0.49);
  }

  private spawnCallout(x: number, y: number, text: string, color: string): void {
    const label = this.add
      .text(x, y, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color,
        backgroundColor: '#f8f0dce6',
        padding: { x: 8, y: 3 },
      })
      .setOrigin(0.5)
      .setDepth(25);

    this.tweens.add({
      targets: label,
      y: y - 46,
      alpha: 0,
      duration: 2100,
      ease: 'Cubic.easeOut',
      onComplete: () => label.destroy(),
    });
  }

  private spawnBurstRing(x: number, y: number, color: number): void {
    const ring = this.add.circle(x, y, 16, color, 0.25).setDepth(24);
    ring.setStrokeStyle(4, color, 0.9);
    this.tweens.add({
      targets: ring,
      scale: 3.4,
      alpha: 0,
      duration: 650,
      ease: 'Quad.easeOut',
      onComplete: () => ring.destroy(),
    });
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    this.sim.step(dt);
    this.onTickCallback?.();

    this.drawSeaLanes();
    this.updateVesselSprites(dt);
    this.updatePatrolSprites();
    this.drawWeatherAndWakes(dt);
  }

  private drawSeaLanes(): void {
    this.routesGfx.clear();
    for (const v of this.sim.vessels) {
      const isSelected = this.sim.selectedVesselId === v.id;
      const color = v.mode === 'smuggle' ? 0x962924 : isSelected ? 0xd4a02c : 0x2a4d5c;
      const alpha = isSelected ? 0.9 : 0.48;
      const width = isSelected ? 4 : 2.5;

      this.routesGfx.lineStyle(width, color, alpha);
      const steps = 20;
      for (let i = 0; i < steps; i += 2) {
        const p1 = this.sim.getSeaLanePoint(v.originPortId, v.destPortId, i / steps, v.mode);
        const p2 = this.sim.getSeaLanePoint(v.originPortId, v.destPortId, (i + 1.2) / steps, v.mode);
        this.routesGfx.beginPath();
        this.routesGfx.moveTo(p1.x, p1.y);
        this.routesGfx.lineTo(p2.x, p2.y);
        this.routesGfx.strokePath();
      }
    }
  }

  private updateVesselSprites(dt: number): void {
    for (const v of this.sim.vessels) {
      const vis = this.vesselVisuals.get(v.id);
      if (!vis) continue;
      vis.container.setPosition(v.x, v.y);
      // Flip horizontally based on travel direction (preserve upright sails)
      const movingLeft = Math.cos(v.angle) < 0;
      vis.sprite.setFlipX(movingLeft);
      // Gentle wave rock
      vis.sprite.setRotation(Math.sin(this.time.now * 0.004 + v.x * 0.02) * 0.06);

      if (v.carrying) {
        vis.cargoIcon.setVisible(true);
        const key = COMMODITIES[v.carrying.commodity].spriteKey;
        if (vis.cargoIcon.texture.key !== key) vis.cargoIcon.setTexture(key);
      } else {
        vis.cargoIcon.setVisible(false);
      }

      vis.wakeTimer += dt;
      if (vis.wakeTimer > 0.25 && v.statusText !== 'Awaiting cargo') {
        vis.wakeTimer = 0;
        const wake = this.add.circle(v.x, v.y + 14, 5, 0xf8f3e3, 0.55).setDepth(4);
        this.tweens.add({
          targets: wake,
          scale: 2.6,
          alpha: 0,
          duration: 750,
          onComplete: () => wake.destroy(),
        });
      }
    }
  }

  private updatePatrolSprites(): void {
    for (const p of this.sim.patrols) {
      const vis = this.patrolVisuals.get(p.id);
      if (!vis) continue;
      const prevX = vis.container.x;
      vis.container.setPosition(p.x, p.y);
      if (Math.abs(p.x - prevX) > 0.1) {
        vis.sprite.setFlipX(p.x < prevX);
      }
      vis.sprite.setRotation(Math.sin(this.time.now * 0.003 + p.y * 0.01) * 0.05);
    }
  }

  private drawWeatherAndWakes(dt: number): void {
    this.fxGfx.clear();
    const season = this.sim.currentSeason;
    if (season !== 'autumn' && season !== 'winter') return;

    for (const pt of this.weatherParticles) {
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.x > CHART_WIDTH) pt.x = 0;
      if (pt.y > CHART_HEIGHT) pt.y = 0;

      if (season === 'winter') {
        // Gentle northern snow flurries (mostly upper half of chart)
        if (pt.y < CHART_HEIGHT * 0.58) {
          this.fxGfx.fillStyle(0xffffff, pt.alpha * 0.85);
          this.fxGfx.fillCircle(pt.x, pt.y, pt.size);
        }
      } else if (season === 'autumn') {
        // Warm amber harvest leaves drifting over land
        if (pt.x < CHART_WIDTH * 0.65) {
          this.fxGfx.fillStyle(0xc26e29, pt.alpha * 0.7);
          this.fxGfx.fillEllipse(pt.x, pt.y, pt.size * 2.2, pt.size * 1.1);
        }
      }
    }
  }
}

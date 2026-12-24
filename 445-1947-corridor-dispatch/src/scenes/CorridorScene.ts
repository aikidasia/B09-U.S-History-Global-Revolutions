import Phaser from 'phaser';
import {
  BORDER_LINE,
  EAST_CANAL_POINTS,
  MAIN_RIVER_POINTS,
  RAIL_SEGMENTS,
  TAILWATER_POINTS,
  WEST_CANAL_POINTS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  buildSmoothPolyline,
} from '../data/corridorMap';
import type { CorridorSimulation } from '../sim/Simulation';
import type { CrossingId, JunctionId, StationId, Vec2 } from '../types';

export interface TooltipInfo {
  title: string;
  body: string;
  screenX: number;
  screenY: number;
}

interface StationVisual {
  id: StationId;
  depot: Phaser.GameObjects.Image;
  tent: Phaser.GameObjects.Image;
  alertRing: Phaser.GameObjects.Arc;
  barBg: Phaser.GameObjects.Rectangle;
  barFill: Phaser.GameObjects.Rectangle;
  countText: Phaser.GameObjects.Text;
  nameText: Phaser.GameObjects.Text;
}

interface JunctionVisual {
  id: JunctionId;
  disc: Phaser.GameObjects.Arc;
  arm: Phaser.GameObjects.Rectangle;
  label: Phaser.GameObjects.Text;
}

interface CustomsVisual {
  id: CrossingId;
  post: Phaser.GameObjects.Image;
  liaison: Phaser.GameObjects.Image;
  alertRing: Phaser.GameObjects.Arc;
  badgeBg: Phaser.GameObjects.Rectangle;
  badgeText: Phaser.GameObjects.Text;
  nameText: Phaser.GameObjects.Text;
}

interface FloatingItem {
  text: Phaser.GameObjects.Text;
  age: number;
  startY: number;
}

export class CorridorScene extends Phaser.Scene {
  private sim!: CorridorSimulation;
  private onTooltip?: (info: TooltipInfo | null) => void;
  private onAfterAction?: () => void;

  private waterGfx!: Phaser.GameObjects.Graphics;
  private railHighlightGfx!: Phaser.GameObjects.Graphics;
  private pulsePhase = 0;

  private stationVisuals = new Map<StationId, StationVisual>();
  private junctionVisuals = new Map<JunctionId, JunctionVisual>();
  private customsVisuals = new Map<CrossingId, CustomsVisual>();
  private trainSprites = new Map<number, Phaser.GameObjects.Image>();
  private floatingItems: FloatingItem[] = [];

  private headworksImg!: Phaser.GameObjects.Image;
  private headworksLiaison!: Phaser.GameObjects.Image;
  private headworksRing!: Phaser.GameObjects.Arc;
  private headworksText!: Phaser.GameObjects.Text;

  private mainRiverPoly: Vec2[] = [];
  private westCanalPoly: Vec2[] = [];
  private eastCanalPoly: Vec2[] = [];
  private tailwaterPoly: Vec2[] = [];
  private railPolys = new Map<string, Vec2[]>();

  private resizeHandler?: () => void;

  constructor() {
    super('CorridorScene');
  }

  configure(
    sim: CorridorSimulation,
    onTooltip: (info: TooltipInfo | null) => void,
    onAfterAction: () => void
  ): void {
    this.sim = sim;
    this.onTooltip = onTooltip;
    this.onAfterAction = onAfterAction;
  }

  preload(): void {
    this.load.image('atlas_map', 'assets/backgrounds/atlas_map.png');
    this.load.image('train_locomotive', 'assets/sprites/train_locomotive.png');
    this.load.image('station_depot', 'assets/sprites/station_depot.png');
    this.load.image('support_tent', 'assets/sprites/support_tent.png');
    this.load.image('customs_post', 'assets/sprites/customs_post.png');
    this.load.image('headworks_dam', 'assets/sprites/headworks_dam.png');
    this.load.image('liaison_car', 'assets/sprites/liaison_car.png');
  }

  create(): void {
    this.pulsePhase = 0;
    this.stationVisuals.clear();
    this.junctionVisuals.clear();
    this.customsVisuals.clear();
    this.trainSprites.clear();
    this.floatingItems = [];

    // Precompute smooth polylines
    this.mainRiverPoly = buildSmoothPolyline(MAIN_RIVER_POINTS, 12);
    this.westCanalPoly = buildSmoothPolyline(WEST_CANAL_POINTS, 14);
    this.eastCanalPoly = buildSmoothPolyline(EAST_CANAL_POINTS, 14);
    this.tailwaterPoly = buildSmoothPolyline(TAILWATER_POINTS, 8);
    this.railPolys.clear();
    for (const seg of RAIL_SEGMENTS) {
      this.railPolys.set(seg.id, buildSmoothPolyline(seg.points, 12));
    }

    // 1. Archival parchment map background
    const bg = this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, 'atlas_map');
    bg.setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
    bg.setDepth(0);

    // 2. Cartographic overlays: State labels, compass rose, static border, static river beds & tracks
    this.drawCartographicStaticLayer();

    // 3. Dynamic animated water pulses + active junction route highlight
    this.waterGfx = this.add.graphics().setDepth(3);
    this.railHighlightGfx = this.add.graphics().setDepth(5);

    // 4. Interactive map nodes
    this.buildHeadworksVisual();
    this.buildJunctionVisuals();
    this.buildCustomsVisuals();
    this.buildStationVisuals();

    // Clear tooltip when clicking blank map space
    this.input.on('pointerdown', (_pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      if (currentlyOver.length === 0) {
        this.onTooltip?.(null);
      }
    });

    // Responsive camera framing
    this.updateCameraLayout();
    this.resizeHandler = () => this.updateCameraLayout();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });
  }

  private updateCameraLayout(): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const vw = this.scale.width;
    const vh = this.scale.height;
    const zoom = Math.min(vw / WORLD_WIDTH, vh / WORLD_HEIGHT);
    cam.setZoom(Math.max(0.35, zoom));
    cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2);
  }

  private drawCartographicStaticLayer(): void {
    const g = this.add.graphics().setDepth(2);

    // Subtle regional tint washes on West & East sides
    g.fillStyle(0x6e7f68, 0.045);
    g.fillRect(0, 0, WORLD_WIDTH / 2, WORLD_HEIGHT);
    g.fillStyle(0xb85d3b, 0.045);
    g.fillRect(WORLD_WIDTH / 2, 0, WORLD_WIDTH / 2, WORLD_HEIGHT);

    // River & Canal base beds (cerulean ink & soft banks)
    const drawWaterBed = (pts: Vec2[], width: number) => {
      g.lineStyle(width + 6, 0x2b303a, 0.16);
      this.strokePolyline(g, pts);
      g.lineStyle(width, 0x2e6f95, 0.88);
      this.strokePolyline(g, pts);
    };
    drawWaterBed(this.mainRiverPoly, 16);
    drawWaterBed(this.westCanalPoly, 11);
    drawWaterBed(this.eastCanalPoly, 11);
    drawWaterBed(this.tailwaterPoly, 8);

    // 1947 Administrative Boundary Line (terracotta-ochre dashed line + subtle double halo)
    const borderPoly = buildSmoothPolyline(BORDER_LINE, 10);
    g.lineStyle(12, 0xb85d3b, 0.14);
    this.strokePolyline(g, borderPoly);
    this.drawDashedPolyline(g, borderPoly, 12, 8, 3.5, 0xb85d3b, 0.92);

    // Railway corridors (crisp dark-iron double track with sleeper ticks)
    const railGfx = this.add.graphics().setDepth(4);
    for (const seg of RAIL_SEGMENTS) {
      const poly = this.railPolys.get(seg.id)!;
      // Gravel ballast bed
      railGfx.lineStyle(11, 0xd8cdb8, 0.72);
      this.strokePolyline(railGfx, poly);
      // Sleeper ticks
      this.drawSleepers(railGfx, poly, 12, 9);
      // Crisp dark-iron rails
      railGfx.lineStyle(3.2, 0x2b303a, 0.92);
      this.strokePolyline(railGfx, poly);
    }

    // State Cartographic Titles (muted mid-century atlas serif)
    this.add
      .text(260, 122, 'WEST DOMINION', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '20px',
        fontStyle: 'bold',
        color: '#465347',
        letterSpacing: 4,
      })
      .setOrigin(0.5)
      .setAlpha(0.76)
      .setDepth(2);

    this.add
      .text(1020, 122, 'EAST REPUBLIC', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '20px',
        fontStyle: 'bold',
        color: '#7E4532',
        letterSpacing: 4,
      })
      .setOrigin(0.5)
      .setAlpha(0.76)
      .setDepth(2);

    this.add
      .text(642, 608, '1947 BOUNDARY', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '10px',
        fontStyle: 'bold',
        color: '#8D442A',
        backgroundColor: '#F4EFE6',
        padding: { x: 5, y: 2 },
      })
      .setOrigin(0.5)
      .setDepth(3);

    // Subtle canal labels positioned cleanly above the cerulean channels
    this.add
      .text(390, 214, 'West Canal', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'italic',
        color: '#215473',
      })
      .setOrigin(0.5)
      .setRotation(-0.27)
      .setDepth(3);

    this.add
      .text(890, 212, 'East Canal', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'italic',
        color: '#215473',
      })
      .setOrigin(0.5)
      .setRotation(0.27)
      .setDepth(3);

    // Minimalist cartographic compass rose in lower-left corner
    const cx = 64;
    const cy = 588;
    const compass = this.add.graphics().setDepth(2);
    compass.lineStyle(1.2, 0x2b303a, 0.45);
    compass.strokeCircle(cx, cy, 18);
    compass.lineBetween(cx, cy - 24, cx, cy + 24);
    compass.lineBetween(cx - 24, cy, cx + 24, cy);
    compass.fillStyle(0x2b303a, 0.65);
    compass.fillTriangle(cx, cy - 24, cx - 4, cy - 8, cx + 4, cy - 8);
    this.add
      .text(cx, cy - 33, 'N', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '10px',
        fontStyle: 'bold',
        color: '#2B303A',
      })
      .setOrigin(0.5)
      .setAlpha(0.7)
      .setDepth(2);
  }

  private buildHeadworksVisual(): void {
    const hw = this.sim.headworks;
    this.headworksRing = this.add
      .circle(hw.x, hw.y, 44, 0x2e6f95, 0.14)
      .setStrokeStyle(2, 0x2e6f95, 0.65)
      .setDepth(6);

    this.headworksImg = this.add
      .image(hw.x, hw.y, 'headworks_dam')
      .setDisplaySize(78, 78)
      .setDepth(7)
      .setInteractive({ useHandCursor: true });

    this.headworksLiaison = this.add
      .image(hw.x + 48, hw.y - 6, 'liaison_car')
      .setDisplaySize(22, 42)
      .setRotation(0.35)
      .setVisible(false)
      .setDepth(8);

    this.headworksText = this.add
      .text(hw.x, hw.y + 44, 'VERANA HEADWORKS · W50/E50', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '10px',
        fontStyle: 'bold',
        color: '#215473',
        backgroundColor: '#F4EFE6',
        padding: { x: 5, y: 2 },
      })
      .setOrigin(0.5)
      .setDepth(9);

    this.headworksImg.on('pointerdown', () => {
      this.sim.handleHeadworksClick();
      this.onAfterAction?.();
    });
    this.headworksImg.on('pointerover', (p: Phaser.Input.Pointer) => {
      const wPct = Math.round(this.sim.headworks.westRatio * 100);
      this.onTooltip?.({
        title: 'Verana River Headworks',
        body: `Sluice split: West ${wPct}% / East ${100 - wPct}%. Click to rebalance or assign a Liaison Team during Canal Disputes.`,
        screenX: p.x,
        screenY: p.y,
      });
    });
    this.headworksImg.on('pointerout', () => this.onTooltip?.(null));
  }

  private buildJunctionVisuals(): void {
    for (const j of this.sim.junctions) {
      const disc = this.add
        .circle(j.x, j.y, 20, 0xf4efe6, 0.96)
        .setStrokeStyle(3, 0x2b303a, 0.95)
        .setDepth(8)
        .setInteractive({ useHandCursor: true });

      // Rotating switch pointer arm
      const arm = this.add.rectangle(j.x, j.y, 24, 5, 0xb85d3b).setOrigin(0.2, 0.5).setDepth(9);

      const label = this.add
        .text(j.x, j.y + 30, `${j.name.toUpperCase()}`, {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '10px',
          fontStyle: 'bold',
          color: '#2B303A',
          backgroundColor: '#F4EFE6',
          padding: { x: 4, y: 1 },
        })
        .setOrigin(0.5)
        .setDepth(9);

      disc.on('pointerdown', () => {
        this.sim.toggleJunction(j.id);
        this.onAfterAction?.();
      });
      disc.on('pointerover', (p: Phaser.Input.Pointer) => {
        const cur = this.sim.getJunction(j.id);
        const dir = cur.route === 'north_customs' ? 'North Crossing' : 'South Crossing';
        this.onTooltip?.({
          title: cur.name,
          body: `Currently routing trains via ${dir}. Click to switch diversion track.`,
          screenX: p.x,
          screenY: p.y,
        });
      });
      disc.on('pointerout', () => this.onTooltip?.(null));

      this.junctionVisuals.set(j.id, { id: j.id, disc, arm, label });
    }
  }

  private buildCustomsVisuals(): void {
    for (const c of this.sim.customs) {
      const alertRing = this.add
        .circle(c.x, c.y, 38, 0xb85d3b, 0.0)
        .setStrokeStyle(3, 0xa63a32, 0)
        .setDepth(6);

      const post = this.add
        .image(c.x, c.y, 'customs_post')
        .setDisplaySize(64, 64)
        .setDepth(8)
        .setInteractive({ useHandCursor: true });

      const liaison = this.add
        .image(c.x + 42, c.y + 8, 'liaison_car')
        .setDisplaySize(22, 42)
        .setRotation(-0.2)
        .setVisible(false)
        .setDepth(9);

      const badgeBg = this.add
        .rectangle(c.x, c.y - 36, 62, 18, 0x2b303a, 0.92)
        .setStrokeStyle(1, 0xf4efe6, 0.7)
        .setDepth(10);

      const badgeText = this.add
        .text(c.x, c.y - 36, 'CLEAR', {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '10px',
          fontStyle: 'bold',
          color: '#F4EFE6',
        })
        .setOrigin(0.5)
        .setDepth(11);

      const nameText = this.add
        .text(c.x, c.y + 38, c.name.toUpperCase(), {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '10px',
          fontStyle: 'bold',
          color: '#7E3522',
          backgroundColor: '#F4EFE6',
          padding: { x: 4, y: 1 },
        })
        .setOrigin(0.5)
        .setDepth(10);

      post.on('pointerdown', () => {
        this.sim.handleCustomsClick(c.id);
        this.onAfterAction?.();
      });
      post.on('pointerover', (p: Phaser.Input.Pointer) => {
        const cur = this.sim.getCustoms(c.id);
        const status =
          cur.delayTimer > 0
            ? `Inspection delay (${Math.ceil(cur.delayTimer)}s)!`
            : 'Normal border inspection.';
        const liaisonTxt =
          cur.liaisonTimer > 0 ? ' Liaison active (click to recall).' : ' Click to assign a Liaison Team.';
        this.onTooltip?.({
          title: cur.name,
          body: `${status} Queued trains: ${cur.queueCount}.${liaisonTxt}`,
          screenX: p.x,
          screenY: p.y,
        });
      });
      post.on('pointerout', () => this.onTooltip?.(null));

      this.customsVisuals.set(c.id, {
        id: c.id,
        post,
        liaison,
        alertRing,
        badgeBg,
        badgeText,
        nameText,
      });
    }
  }

  private buildStationVisuals(): void {
    for (const st of this.sim.stations) {
      const alertRing = this.add
        .circle(st.x, st.y, 42, 0xa63a32, 0.0)
        .setStrokeStyle(3, 0xa63a32, 0)
        .setDepth(6);

      const depot = this.add
        .image(st.x, st.y, 'station_depot')
        .setDisplaySize(68, 68)
        .setDepth(8)
        .setInteractive({ useHandCursor: true });

      const tentOffsetX = st.side === 'west' ? -46 : 46;
      const tent = this.add
        .image(st.x + tentOffsetX, st.y + 4, 'support_tent')
        .setDisplaySize(38, 38)
        .setVisible(false)
        .setDepth(9);

      const barBg = this.add
        .rectangle(st.x, st.y + 38, 72, 9, 0x2b303a, 0.22)
        .setStrokeStyle(1, 0x2b303a, 0.75)
        .setDepth(10);

      const barFill = this.add
        .rectangle(st.x - 35, st.y + 38, 20, 7, 0x4f6f58, 1)
        .setOrigin(0, 0.5)
        .setDepth(11);

      const countText = this.add
        .text(st.x, st.y - 38, '20 / 100', {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '10px',
          fontStyle: 'bold',
          color: '#2B303A',
          backgroundColor: '#F4EFE6',
          padding: { x: 4, y: 1 },
        })
        .setOrigin(0.5)
        .setDepth(11);

      const nameText = this.add
        .text(st.x, st.y + 52, st.name.toUpperCase(), {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#2B303A',
          backgroundColor: 'rgba(244,239,230,0.86)',
          padding: { x: 5, y: 1 },
        })
        .setOrigin(0.5)
        .setDepth(11);

      depot.on('pointerdown', () => {
        this.sim.handleStationClick(st.id);
        this.onAfterAction?.();
      });
      depot.on('pointerover', (p: Phaser.Input.Pointer) => {
        const cur = this.sim.getStation(st.id);
        const actionHint =
          this.sim.tool === 'tent'
            ? cur.tentTimer > 0
              ? 'Click to pack Support Tent.'
              : 'Click to pitch Support Tent (+75 capacity).'
            : 'Click to dispatch Express Train across the border.';
        this.onTooltip?.({
          title: `${cur.name} Station (${cur.side === 'west' ? 'West Dominion' : 'East Republic'})`,
          body: `Waiting: ${Math.floor(cur.passengers)} / ${cur.maxCapacity}. ${actionHint}`,
          screenX: p.x,
          screenY: p.y,
        });
      });
      depot.on('pointerout', () => this.onTooltip?.(null));

      this.stationVisuals.set(st.id, {
        id: st.id,
        depot,
        tent,
        alertRing,
        barBg,
        barFill,
        countText,
        nameText,
      });
    }
  }

  spawnFloatingNote(x: number, y: number, message: string, color: string): void {
    const txt = this.add
      .text(x, y, message, {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '11px',
        fontStyle: 'bold',
        color,
        backgroundColor: 'rgba(244,239,230,0.92)',
        padding: { x: 5, y: 2 },
      })
      .setOrigin(0.5)
      .setDepth(20);
    this.floatingItems.push({ text: txt, age: 0, startY: y });
  }

  override update(_time: number, deltaMs: number): void {
    if (!this.sim) return;
    const dt = Math.min(0.05, deltaMs / 1000);
    this.sim.step(dt);

    const animDt = this.sim.paused ? 0 : dt * this.sim.speedMultiplier;
    this.pulsePhase += animDt;

    this.renderWaterPulses();
    this.renderRailHighlights();
    this.syncHeadworks();
    this.syncJunctions();
    this.syncCustoms();
    this.syncStations();
    this.syncTrains();
    this.updateFloatingNotes(dt);
  }

  private renderWaterPulses(): void {
    const g = this.waterGfx;
    g.clear();
    const hw = this.sim.headworks;
    const flowColor = hw.droughtTimer > 0 ? 0xa3c2d1 : 0xd8eef8;

    this.drawFlowPulses(g, this.mainRiverPoly, this.pulsePhase * 42 * hw.inflowRate, 32, flowColor, 2.5);
    this.drawFlowPulses(
      g,
      this.westCanalPoly,
      this.pulsePhase * (30 + hw.westRatio * 48) * hw.inflowRate,
      36,
      flowColor,
      1.6 + hw.westRatio * 2.2
    );
    this.drawFlowPulses(
      g,
      this.eastCanalPoly,
      this.pulsePhase * (30 + (1 - hw.westRatio) * 48) * hw.inflowRate,
      36,
      flowColor,
      1.6 + (1 - hw.westRatio) * 2.2
    );
  }

  private renderRailHighlights(): void {
    const g = this.railHighlightGfx;
    g.clear();
    const wJct = this.sim.getJunction('west_jct');
    const eJct = this.sim.getJunction('east_jct');

    const wKey = wJct.route === 'north_customs' ? 'cross_north_w' : 'cross_south_w';
    const eKey = eJct.route === 'north_customs' ? 'cross_north_e' : 'cross_south_e';

    const highlightColor = this.sim.advanceScheduleTimer > 0 ? 0x4f6f58 : 0xc28a38;
    g.lineStyle(4.5, highlightColor, 0.78);
    this.strokePolyline(g, this.railPolys.get(wKey)!);
    this.strokePolyline(g, this.railPolys.get(eKey)!);
  }

  private syncHeadworks(): void {
    const hw = this.sim.headworks;
    const wPct = Math.round(hw.westRatio * 100);
    const ePct = 100 - wPct;
    const alert = hw.droughtTimer > 0 || hw.disputeTimer > 0 || hw.westWater < 25 || hw.eastWater < 25;
    const pulse = 0.5 + 0.5 * Math.sin(this.pulsePhase * 5.2);

    this.headworksRing.setStrokeStyle(alert ? 3 : 2, alert ? 0xa63a32 : 0x2e6f95, alert ? 0.4 + 0.5 * pulse : 0.55);
    this.headworksRing.setFillStyle(alert ? 0xa63a32 : 0x2e6f95, alert ? 0.08 + 0.1 * pulse : 0.1);
    this.headworksLiaison.setVisible(hw.liaisonTimer > 0);

    const statusTag =
      hw.droughtTimer > 0 ? 'DROUGHT' : hw.disputeTimer > 0 ? 'DISPUTE' : `W${wPct}/E${ePct}`;
    this.headworksText.setText(`VERANA HEADWORKS · ${statusTag}`);
  }

  private syncJunctions(): void {
    for (const j of this.sim.junctions) {
      const vis = this.junctionVisuals.get(j.id);
      if (!vis) continue;
      const isWest = j.side === 'west';
      const targetAngle =
        j.route === 'north_customs'
          ? isWest
            ? -0.58
            : Math.PI + 0.58
          : isWest
          ? 0.58
          : Math.PI - 0.58;
      vis.arm.setRotation(targetAngle);
      vis.label.setText(`${j.side === 'west' ? 'WEST' : 'EAST'} JCT · ${j.route === 'north_customs' ? 'N' : 'S'}`);
    }
  }

  private syncCustoms(): void {
    const pulse = 0.5 + 0.5 * Math.sin(this.pulsePhase * 5.5);
    for (const c of this.sim.customs) {
      const vis = this.customsVisuals.get(c.id);
      if (!vis) continue;

      vis.liaison.setVisible(c.liaisonTimer > 0);

      if (this.sim.advanceScheduleTimer > 0) {
        vis.alertRing.setStrokeStyle(2.5, 0x4f6f58, 0.75);
        vis.alertRing.setFillStyle(0x4f6f58, 0.12);
        vis.badgeBg.setFillStyle(0x4f6f58, 0.95);
        vis.badgeText.setText('PRE-CLEAR');
      } else if (c.delayTimer > 0) {
        vis.alertRing.setStrokeStyle(3, 0xa63a32, 0.45 + 0.5 * pulse);
        vis.alertRing.setFillStyle(0xa63a32, 0.1 + 0.1 * pulse);
        vis.badgeBg.setFillStyle(0xa63a32, 0.95);
        vis.badgeText.setText(`DELAY ${Math.ceil(c.delayTimer)}s`);
      } else if (c.queueCount > 0) {
        vis.alertRing.setStrokeStyle(2, 0xc28a38, 0.7);
        vis.alertRing.setFillStyle(0xc28a38, 0.1);
        vis.badgeBg.setFillStyle(0x2b303a, 0.92);
        vis.badgeText.setText(`QUEUE: ${c.queueCount}`);
      } else {
        vis.alertRing.setStrokeStyle(0, 0x000000, 0);
        vis.alertRing.setFillStyle(0x000000, 0);
        vis.badgeBg.setFillStyle(0x2b303a, 0.85);
        vis.badgeText.setText(c.liaisonTimer > 0 ? 'LIAISON' : 'OPEN');
      }
    }
  }

  private syncStations(): void {
    const pulse = 0.5 + 0.5 * Math.sin(this.pulsePhase * 6.0);
    for (const st of this.sim.stations) {
      const vis = this.stationVisuals.get(st.id);
      if (!vis) continue;

      vis.tent.setVisible(st.tentTimer > 0);
      const ratio = Math.min(1, st.passengers / st.maxCapacity);
      vis.barFill.width = Math.max(2, Math.round(70 * ratio));

      if (ratio >= 0.8) {
        vis.barFill.setFillStyle(0xa63a32, 1);
        vis.alertRing.setStrokeStyle(3, 0xa63a32, 0.45 + 0.5 * pulse);
        vis.alertRing.setFillStyle(0xa63a32, 0.12 + 0.08 * pulse);
      } else if (ratio >= 0.55) {
        vis.barFill.setFillStyle(0xc28a38, 1);
        vis.alertRing.setStrokeStyle(2, 0xc28a38, 0.45);
        vis.alertRing.setFillStyle(0xc28a38, 0.06);
      } else {
        vis.barFill.setFillStyle(0x4f6f58, 1);
        vis.alertRing.setStrokeStyle(0, 0x000000, 0);
        vis.alertRing.setFillStyle(0x000000, 0);
      }

      const pax = Math.floor(st.passengers);
      vis.countText.setText(st.tentTimer > 0 ? `${pax}/${st.maxCapacity} ★` : `${pax}/${st.maxCapacity}`);
    }
  }

  private syncTrains(): void {
    const activeIds = new Set<number>();
    for (const tr of this.sim.trains) {
      activeIds.add(tr.id);
      let sp = this.trainSprites.get(tr.id);
      if (!sp) {
        sp = this.add.image(tr.x, tr.y, 'train_locomotive').setDisplaySize(54, 15).setDepth(12);
        this.trainSprites.set(tr.id, sp);
      }
      sp.setPosition(tr.x, tr.y);
      // Sprite faces left in source PNG -> add Math.PI so chimney leads forward along travel direction
      sp.setRotation(tr.angle + Math.PI);
      if (tr.state === 'inspecting') {
        sp.setTint(0xf0d5a8);
      } else {
        sp.clearTint();
      }
    }

    for (const [id, sp] of this.trainSprites.entries()) {
      if (!activeIds.has(id)) {
        sp.destroy();
        this.trainSprites.delete(id);
      }
    }
  }

  private updateFloatingNotes(dt: number): void {
    for (let i = this.floatingItems.length - 1; i >= 0; i--) {
      const item = this.floatingItems[i];
      item.age += dt;
      item.text.setY(item.startY - item.age * 24);
      item.text.setAlpha(Math.max(0, 1 - item.age / 1.45));
      if (item.age >= 1.45) {
        item.text.destroy();
        this.floatingItems.splice(i, 1);
      }
    }
  }

  // --- Vector cartography helpers ---

  private strokePolyline(g: Phaser.GameObjects.Graphics, pts: Vec2[]): void {
    if (pts.length < 2) return;
    g.beginPath();
    g.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      g.lineTo(pts[i].x, pts[i].y);
    }
    g.strokePath();
  }

  private drawDashedPolyline(
    g: Phaser.GameObjects.Graphics,
    pts: Vec2[],
    dashLen: number,
    gapLen: number,
    width: number,
    color: number,
    alpha: number
  ): void {
    g.lineStyle(width, color, alpha);
    let draw = true;
    let remain = dashLen;
    for (let i = 0; i < pts.length - 1; i++) {
      let x0 = pts[i].x;
      let y0 = pts[i].y;
      const x1 = pts[i + 1].x;
      const y1 = pts[i + 1].y;
      let segLen = Math.hypot(x1 - x0, y1 - y0);
      if (segLen < 0.001) continue;
      const ux = (x1 - x0) / segLen;
      const uy = (y1 - y0) / segLen;

      while (segLen > 0) {
        const step = Math.min(segLen, remain);
        const nx = x0 + ux * step;
        const ny = y0 + uy * step;
        if (draw) {
          g.lineBetween(x0, y0, nx, ny);
        }
        x0 = nx;
        y0 = ny;
        segLen -= step;
        remain -= step;
        if (remain <= 0.001) {
          draw = !draw;
          remain = draw ? dashLen : gapLen;
        }
      }
    }
  }

  private drawSleepers(g: Phaser.GameObjects.Graphics, pts: Vec2[], spacing: number, halfWidth: number): void {
    g.lineStyle(1.4, 0x5c5346, 0.7);
    let distAcc = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy);
      if (len < 0.001) continue;
      const nx = -dy / len;
      const ny = dx / len;
      let d = spacing - distAcc;
      while (d <= len) {
        const px = a.x + (dx / len) * d;
        const py = a.y + (dy / len) * d;
        g.lineBetween(px - nx * halfWidth, py - ny * halfWidth, px + nx * halfWidth, py + ny * halfWidth);
        d += spacing;
      }
      distAcc = (distAcc + len) % spacing;
    }
  }

  private drawFlowPulses(
    g: Phaser.GameObjects.Graphics,
    pts: Vec2[],
    offset: number,
    spacing: number,
    color: number,
    width: number
  ): void {
    g.lineStyle(width, color, 0.72);
    const pulseLen = 11;
    let total = 0;
    const shift = ((offset % spacing) + spacing) % spacing;

    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy);
      if (len < 0.001) continue;
      const ux = dx / len;
      const uy = dy / len;

      let pos = spacing - ((total - shift) % spacing + spacing) % spacing;
      if (pos >= spacing) pos -= spacing;
      while (pos < len) {
        const end = Math.min(len, pos + pulseLen);
        g.lineBetween(a.x + ux * pos, a.y + uy * pos, a.x + ux * end, a.y + uy * end);
        pos += spacing;
      }
      total += len;
    }
  }
}

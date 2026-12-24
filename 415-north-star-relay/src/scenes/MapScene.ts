import Phaser from 'phaser';
import { getStationDef, ROUTE_EDGES, WAYSTATIONS } from '../mapData';
import type { RelaySimulation } from '../simulation';
import type { FloatingCallout, WaystationDef } from '../types';

interface StationVisual {
  def: WaystationDef;
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  halo: Phaser.GameObjects.Arc;
  lanternOrb: Phaser.GameObjects.Arc;
  laundryBadge: Phaser.GameObjects.Text;
  namePlateBg: Phaser.GameObjects.Rectangle;
  nameText: Phaser.GameObjects.Text;
  occBadgeBg: Phaser.GameObjects.Arc;
  occText: Phaser.GameObjects.Text;
}

interface FloatingTextItem {
  textObj: Phaser.GameObjects.Text;
  life: number;
  maxLife: number;
  startY: number;
}

export class MapScene extends Phaser.Scene {
  private sim!: RelaySimulation;
  private bgImage!: Phaser.GameObjects.Image;
  private starGfx!: Phaser.GameObjects.Graphics;
  private fogGfx!: Phaser.GameObjects.Graphics;
  private routeGfx!: Phaser.GameObjects.Graphics;
  private entityGfx!: Phaser.GameObjects.Graphics;
  private compassContainer!: Phaser.GameObjects.Container;
  private stationVisuals: Map<string, StationVisual> = new Map();
  private patrolHitZones: Map<string, Phaser.GameObjects.Zone> = new Map();
  private floatingItems: FloatingTextItem[] = [];
  private animTime = 0;

  // Starfield positions in normalized sky space
  private stars: Array<{ nx: number; ny: number; r: number; phase: number }> = [];

  private onSimChange = (): void => {
    this.refreshStationVisuals();
  };

  private onCallout = (c: FloatingCallout): void => {
    this.spawnFloatingCallout(c);
  };

  private onResize = (): void => {
    this.layoutAll();
  };

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindSimulation(sim: RelaySimulation): void {
    this.sim = sim;
  }

  public preload(): void {
    this.load.image('bg_valley', 'assets/backgrounds/twilight_valley.png');
    this.load.image('st_safehouse', 'assets/sprites/station_safehouse.png');
    this.load.image('st_church', 'assets/sprites/station_church.png');
    this.load.image('st_ferry', 'assets/sprites/station_ferry.png');
    this.load.image('st_sanctuary', 'assets/sprites/station_sanctuary.png');
  }

  public create(): void {
    this.animTime = 0;
    this.stationVisuals.clear();
    this.patrolHitZones.clear();
    this.floatingItems = [];

    // Deterministic starfield in upper sky
    this.stars = [];
    for (let i = 0; i < 42; i++) {
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((seed * 37) % 233280) / 233280;
      this.stars.push({
        nx: 0.04 + r1 * 0.92,
        ny: 0.03 + r2 * 0.24,
        r: 0.9 + (i % 3) * 0.65,
        phase: i * 0.7
      });
    }

    // 1. Twilight Valley Backdrop
    this.bgImage = this.add.image(0, 0, 'bg_valley').setOrigin(0.5, 0.5).setDepth(0);

    // 2. Twinkling Stars & North Star
    this.starGfx = this.add.graphics().setDepth(2);

    // 3. Drifting Fog Banks & River Rise shimmer
    this.fogGfx = this.add.graphics().setDepth(4);

    // 4. Crisp Map Routes
    this.routeGfx = this.add.graphics().setDepth(6);

    // 5. Waystation Sprites & Labels
    for (const def of WAYSTATIONS) {
      const visual = this.createStationVisual(def);
      this.stationVisuals.set(def.id, visual);
    }

    // 6. Patrol Click Zones (for direct Decoy placement on patrolled roads)
    for (const edge of ROUTE_EDGES) {
      const zone = this.add
        .zone(0, 0, 56, 56)
        .setInteractive({ useHandCursor: true })
        .setDepth(14);
      zone.on('pointerdown', () => {
        if (!this.sim || this.sim.screen !== 'playing' || this.sim.phase !== 'dusk') return;
        const patrol = this.sim.getPatrolOnEdge(edge.id);
        if (patrol && !patrol.distracted) {
          this.sim.deployDecoy(edge.id);
        }
      });
      this.patrolHitZones.set(edge.id, zone);
    }

    // 7. Animated Traveler Groups, Patrol Sweeps & Decoy Flares
    this.entityGfx = this.add.graphics().setDepth(16);

    // 8. Subtle North Star Compass Rose (top-left of playable map)
    this.compassContainer = this.createCompassRose().setDepth(18);

    // Bind listeners and clean up on shutdown
    this.sim.on('change', this.onSimChange);
    this.sim.on('callout', this.onCallout);
    this.scale.on('resize', this.onResize);

    this.events.once('shutdown', () => {
      this.sim.off('change', this.onSimChange);
      this.sim.off('callout', this.onCallout);
      this.scale.off('resize', this.onResize);
    });

    this.layoutAll();
    this.refreshStationVisuals();
  }

  private getSpriteKeyForType(type: WaystationDef['type']): string {
    switch (type) {
      case 'church':
        return 'st_church';
      case 'ferry':
        return 'st_ferry';
      case 'sanctuary':
        return 'st_sanctuary';
      default:
        return 'st_safehouse';
    }
  }

  private createStationVisual(def: WaystationDef): StationVisual {
    const container = this.add.container(0, 0).setDepth(10);

    const halo = this.add.circle(0, 0, 34, 0xf4bd60, 0.16);
    halo.setStrokeStyle(2, 0xffd98a, 0.55);

    const sprite = this.add
      .image(0, -4, this.getSpriteKeyForType(def.type))
      .setOrigin(0.5, 0.5)
      .setScale(0.24);

    const lanternOrb = this.add.circle(22, -14, 6, 0xf4bd60, 1);
    lanternOrb.setStrokeStyle(1.5, 0x0b1020, 0.9);

    const laundryBadge = this.add
      .text(-22, -16, '⚑', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        color: '#f3e9d6',
        stroke: '#0b1020',
        strokeThickness: 3
      })
      .setOrigin(0.5, 0.5)
      .setVisible(Boolean(def.hasLaundry));

    const namePlateBg = this.add
      .rectangle(0, 29, 108, 19, 0x0b1020, 0.84)
      .setStrokeStyle(1, 0xf4bd60, 0.35);

    const nameText = this.add
      .text(0, 29, def.name, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#f3e9d6'
      })
      .setOrigin(0.5, 0.5);

    namePlateBg.width = Math.max(82, nameText.width + 14);

    const occBadgeBg = this.add.circle(24, 10, 11, 0x16203d, 0.95);
    occBadgeBg.setStrokeStyle(1.5, 0xffd98a, 0.9);

    const occText = this.add
      .text(24, 10, '0', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#ffd98a'
      })
      .setOrigin(0.5, 0.5);

    container.add([
      halo,
      sprite,
      lanternOrb,
      laundryBadge,
      namePlateBg,
      nameText,
      occBadgeBg,
      occText
    ]);

    const hitZone = this.add
      .circle(0, 0, 34, 0xffffff, 0.001)
      .setInteractive({ useHandCursor: true });
    hitZone.on('pointerdown', () => {
      this.sim.selectStation(def.id);
    });
    container.add(hitZone);

    return {
      def,
      container,
      sprite,
      halo,
      lanternOrb,
      laundryBadge,
      namePlateBg,
      nameText,
      occBadgeBg,
      occText
    };
  }

  private createCompassRose(): Phaser.GameObjects.Container {
    const c = this.add.container(0, 0);
    const ring = this.add.circle(0, 0, 22, 0x0b1020, 0.68);
    ring.setStrokeStyle(1.4, 0xf4bd60, 0.55);
    const ticks = this.add.graphics();
    ticks.lineStyle(1, 0xf4bd60, 0.45);
    ticks.lineBetween(-19, 0, -14, 0);
    ticks.lineBetween(14, 0, 19, 0);
    ticks.lineBetween(0, 14, 0, 19);
    const arrow = this.add.triangle(0, -1, 0, -11, -4.5, 5, 4.5, 5, 0xffd98a, 0.95);
    const nLabel = this.add
      .text(0, -15, 'N', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#ffd98a',
        stroke: '#0b1020',
        strokeThickness: 3
      })
      .setOrigin(0.5, 1);
    c.add([ring, ticks, arrow, nLabel]);
    return c;
  }

  private mapToScreen(nx: number, ny: number): { x: number; y: number } {
    const w = this.scale.width;
    const h = this.scale.height;
    const isCompact = w <= 900 || h <= 480;
    const rightReserve = this.sim?.screen === 'playing' ? (isCompact ? 248 : 308) : 0;
    const leftPad = isCompact ? 26 : 44;
    const topPad = isCompact ? 48 : 62;
    const bottomPad = isCompact ? 54 : 68;

    const usableW = Math.max(260, w - rightReserve - leftPad);
    const usableH = Math.max(200, h - topPad - bottomPad);

    // Remap our designed nx in [0.12..0.68] cleanly across usableW
    const normX = (nx - 0.08) / 0.64;
    const normY = (ny - 0.14) / 0.78;

    return {
      x: leftPad + normX * usableW,
      y: topPad + normY * usableH
    };
  }

  private layoutAll(): void {
    const w = this.scale.width;
    const h = this.scale.height;

    // Cover-fit twilight backdrop
    if (this.bgImage && this.bgImage.width > 0) {
      const scaleX = w / this.bgImage.width;
      const scaleY = h / this.bgImage.height;
      const coverScale = Math.max(scaleX, scaleY);
      this.bgImage.setPosition(w / 2, h / 2).setScale(coverScale);
    }

    const isCompact = w <= 900 || h <= 480;
    const spriteScale = isCompact ? 0.19 : 0.25;

    for (const visual of this.stationVisuals.values()) {
      const pos = this.mapToScreen(visual.def.nx, visual.def.ny);
      visual.container.setPosition(pos.x, pos.y);
      visual.sprite.setScale(spriteScale);
      visual.namePlateBg.setPosition(0, isCompact ? 23 : 30);
      visual.nameText.setPosition(0, isCompact ? 23 : 30);
    }

    for (const edge of ROUTE_EDGES) {
      const zone = this.patrolHitZones.get(edge.id);
      if (!zone) continue;
      const p1 = this.mapToScreen(getStationDef(edge.from).nx, getStationDef(edge.from).ny);
      const p2 = this.mapToScreen(getStationDef(edge.to).nx, getStationDef(edge.to).ny);
      zone.setPosition((p1.x + p2.x) / 2, (p1.y + p2.y) / 2);
    }

    if (this.compassContainer) {
      this.compassContainer.setPosition(isCompact ? 34 : 46, isCompact ? 82 : 102);
      this.compassContainer.setVisible(this.sim?.screen === 'playing');
    }
  }

  private refreshStationVisuals(): void {
    if (!this.sim) return;
    this.layoutAll();

    const selectedId = this.sim.selectedStationId;

    for (const visual of this.stationVisuals.values()) {
      const { def } = visual;
      const st = this.sim.stations[def.id];
      const isSelected = selectedId === def.id;
      const occ = this.sim.getStationOccupancy(def.id);
      const waitingGroups = this.sim
        .getGroupsAtStation(def.id)
        .filter((g) => g.status === 'waiting');

      // Lantern orb color
      let lanternColor = 0xf4bd60;
      if (st.lantern === 'blue') lanternColor = 0x6eb3e8;
      if (st.lantern === 'red') lanternColor = 0xe3655b;
      if (st.flooded) lanternColor = 0x5d8fc4;
      visual.lanternOrb.setFillStyle(lanternColor, 1);

      // Laundry indicator tint
      if (def.hasLaundry) {
        visual.laundryBadge.setColor(st.laundry === 'coat_warn' ? '#ffd98a' : '#cfd8e8');
      }

      // Selection & active traveler glow
      if (isSelected) {
        visual.halo.setFillStyle(0xffd98a, 0.28);
        visual.halo.setStrokeStyle(2.5, 0xffd98a, 0.95);
      } else if (waitingGroups.length > 0 && this.sim.phase === 'dusk') {
        visual.halo.setFillStyle(0xf4bd60, 0.18);
        visual.halo.setStrokeStyle(2, 0xf4bd60, 0.65);
      } else if (def.type === 'sanctuary') {
        visual.halo.setFillStyle(0x8bc49c, 0.16);
        visual.halo.setStrokeStyle(1.5, 0x8bc49c, 0.55);
      } else {
        visual.halo.setFillStyle(0x0b1020, 0.12);
        visual.halo.setStrokeStyle(1, 0xf4bd60, 0.25);
      }

      // Occupancy count badge
      const showOcc = occ > 0 || def.type === 'sanctuary';
      visual.occBadgeBg.setVisible(showOcc);
      visual.occText.setVisible(showOcc);
      if (showOcc) {
        const cap = this.sim.getEffectiveCapacity(def.id);
        visual.occText.setText(def.type === 'sanctuary' ? `${occ}` : `${occ}/${cap}`);
        visual.occBadgeBg.setFillStyle(occ > cap ? 0x7a221d : 0x16203d, 0.95);
      }

      // Flooded ferry visual tint
      if (st.flooded) {
        visual.sprite.setTint(0x6e9ed4);
      } else {
        visual.sprite.clearTint();
      }
    }
  }

  private spawnFloatingCallout(c: FloatingCallout): void {
    const pos = this.mapToScreen(c.nx, c.ny);
    const textObj = this.add
      .text(pos.x, pos.y, c.text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: c.color,
        stroke: '#080c18',
        strokeThickness: 4
      })
      .setOrigin(0.5, 0.5)
      .setDepth(24);

    this.floatingItems.push({
      textObj,
      life: 0,
      maxLife: 2.2,
      startY: pos.y
    });
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.animTime += dt;

    if (this.sim) {
      this.sim.step(dt);
    }

    this.drawSkyAndPolaris();
    this.drawFogAndFloods();
    this.drawRoutes();
    this.drawEntities();
    this.updateFloatingCallouts(dt);
  }

  private drawSkyAndPolaris(): void {
    const g = this.starGfx;
    g.clear();
    const w = this.scale.width;
    const h = this.scale.height;

    for (const s of this.stars) {
      const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(this.animTime * 2.1 + s.phase));
      g.fillStyle(0xfff1cf, twinkle * 0.75);
      g.fillCircle(s.nx * w, s.ny * h, s.r);
    }

    // Bright North Star (Polaris) pulsing gently below top HUD between the sanctuaries
    const pol = this.mapToScreen(0.41, 0.155);
    const pulse = 0.85 + 0.25 * Math.sin(this.animTime * 2.4);
    g.fillStyle(0xffd98a, 0.2 * pulse);
    g.fillCircle(pol.x, pol.y, 17 * pulse);
    g.fillStyle(0xfff6dc, 0.98);
    g.fillCircle(pol.x, pol.y, 3.4);
    g.lineStyle(1.3, 0xfff6dc, 0.82);
    g.lineBetween(pol.x - 11 * pulse, pol.y, pol.x + 11 * pulse, pol.y);
    g.lineBetween(pol.x, pol.y - 11 * pulse, pol.x, pol.y + 11 * pulse);
  }

  private drawFogAndFloods(): void {
    const g = this.fogGfx;
    g.clear();
    if (!this.sim) return;

    // Thick Fog Banks over fogged edges
    for (const edgeId of this.sim.fogEdgeIds) {
      const edge = ROUTE_EDGES.find((e) => e.id === edgeId);
      if (!edge) continue;
      const p1 = this.mapToScreen(getStationDef(edge.from).nx, getStationDef(edge.from).ny);
      const p2 = this.mapToScreen(getStationDef(edge.to).nx, getStationDef(edge.to).ny);
      const mx = (p1.x + p2.x) / 2;
      const my = (p1.y + p2.y) / 2;
      const drift = Math.sin(this.animTime * 0.7 + mx * 0.01) * 8;

      g.fillStyle(0xb9cbe8, 0.13);
      g.fillEllipse(mx + drift, my, 92, 34);
      g.fillStyle(0xd8e4f5, 0.1);
      g.fillEllipse(mx - drift * 0.7, my + 7, 68, 24);
    }

    // Sudden River Rise ripples around flooded ferry
    for (const st of Object.values(this.sim.stations)) {
      if (!st.flooded) continue;
      const def = getStationDef(st.id);
      const pos = this.mapToScreen(def.nx, def.ny);
      const wave = 0.5 + 0.5 * Math.sin(this.animTime * 3.5);
      g.lineStyle(2, 0x7cb8e8, 0.5 + wave * 0.35);
      g.strokeEllipse(pos.x, pos.y + 10, 88 + wave * 12, 26);
      g.lineStyle(1.5, 0xb8dcf7, 0.45);
      g.strokeEllipse(pos.x, pos.y + 14, 62 - wave * 6, 18);
    }
  }

  private drawRoutes(): void {
    const g = this.routeGfx;
    g.clear();
    if (!this.sim) return;

    const plannedEdgeIds = new Set<string>();
    for (const grp of this.sim.groups) {
      if (grp.status === 'waiting' && grp.plannedTargetId) {
        const e = ROUTE_EDGES.find(
          (ed) =>
            (ed.from === grp.currentNodeId && ed.to === grp.plannedTargetId) ||
            (ed.bidirectional &&
              ed.to === grp.currentNodeId &&
              ed.from === grp.plannedTargetId)
        );
        if (e) plannedEdgeIds.add(e.id);
      } else if (grp.status === 'moving' && grp.moveEdgeId) {
        plannedEdgeIds.add(grp.moveEdgeId);
      }
    }

    for (const edge of ROUTE_EDGES) {
      const p1 = this.mapToScreen(getStationDef(edge.from).nx, getStationDef(edge.from).ny);
      const p2 = this.mapToScreen(getStationDef(edge.to).nx, getStationDef(edge.to).ny);
      const patrol = this.sim.getPatrolOnEdge(edge.id);
      const isPlanned = plannedEdgeIds.has(edge.id);
      const isFog = this.sim.fogEdgeIds.has(edge.id);
      const originFlooded =
        edge.isRiverCrossing && this.sim.stations[edge.from]?.flooded;

      let color = 0xd8c8a8;
      let alpha = 0.36;
      let width = 2;

      if (originFlooded) {
        color = 0x5c8dc4;
        alpha = 0.45;
      } else if (isPlanned) {
        color = 0xffd98a;
        alpha = 0.92;
        width = 3.5;
      } else if (patrol && !patrol.distracted) {
        color = 0xe3655b;
        alpha = 0.72;
        width = 2.6;
      } else if (isFog) {
        color = 0xbfe0fa;
        alpha = 0.55;
        width = 2.2;
      }

      // Draw dashed or solid line
      if (isPlanned) {
        g.lineStyle(width + 4, 0xf4bd60, 0.16);
        g.lineBetween(p1.x, p1.y, p2.x, p2.y);
        g.lineStyle(width, color, alpha);
        g.lineBetween(p1.x, p1.y, p2.x, p2.y);

        // Moving northward chevron hint
        const t = (this.animTime * 0.45) % 1;
        const cx = Phaser.Math.Linear(p1.x, p2.x, t);
        const cy = Phaser.Math.Linear(p1.y, p2.y, t);
        g.fillStyle(0xfff2cf, 0.95);
        g.fillCircle(cx, cy, 3.2);
      } else {
        this.drawDashedLine(g, p1.x, p1.y, p2.x, p2.y, color, alpha, width, 7, 6);
      }
    }
  }

  private drawDashedLine(
    g: Phaser.GameObjects.Graphics,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    color: number,
    alpha: number,
    width: number,
    dashLen: number,
    gapLen: number
  ): void {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    if (dist < 1) return;
    const steps = dist / (dashLen + gapLen);
    g.lineStyle(width, color, alpha);
    for (let i = 0; i < steps; i++) {
      const t0 = (i * (dashLen + gapLen)) / dist;
      const t1 = Math.min(1, (i * (dashLen + gapLen) + dashLen) / dist);
      g.lineBetween(x1 + dx * t0, y1 + dy * t0, x1 + dx * t1, y1 + dy * t1);
    }
  }

  private drawEntities(): void {
    const g = this.entityGfx;
    g.clear();
    if (!this.sim) return;

    // 1. Patrol Zones & Decoy Flares
    for (const patrol of this.sim.patrols) {
      const edge = ROUTE_EDGES.find((e) => e.id === patrol.edgeId);
      if (!edge) continue;
      const p1 = this.mapToScreen(getStationDef(edge.from).nx, getStationDef(edge.from).ny);
      const p2 = this.mapToScreen(getStationDef(edge.to).nx, getStationDef(edge.to).ny);

      if (patrol.distracted) {
        // Decoy lantern flare pulled off to the side
        const mx = (p1.x + p2.x) / 2 + 24;
        const my = (p1.y + p2.y) / 2 - 8;
        const pulse = 0.7 + 0.3 * Math.sin(this.animTime * 4);
        g.fillStyle(0x6eb3e8, 0.25 * pulse);
        g.fillCircle(mx, my, 15);
        g.fillStyle(0xffd98a, 0.95);
        g.fillCircle(mx, my, 4.5);
        continue;
      }

      const sweepT = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(this.animTime * 1.9 + patrol.sweepPhase * Math.PI * 2));
      const px = Phaser.Math.Linear(p1.x, p2.x, sweepT);
      const py = Phaser.Math.Linear(p1.y, p2.y, sweepT);
      const radius = 15 + 3 * Math.sin(this.animTime * 4);

      g.fillStyle(0xe3655b, 0.22);
      g.fillCircle(px, py, radius);
      g.lineStyle(1.8, 0xff8b82, 0.85);
      g.strokeCircle(px, py, radius * 0.75);
      g.fillStyle(0xffb8b1, 0.95);
      g.fillCircle(px, py, 3.5);
    }

    // 2. Traveling Groups (tiny warm glowing lantern clusters gliding along routes)
    for (const grp of this.sim.groups) {
      if (grp.status !== 'moving' || !grp.moveFromId || !grp.moveToId) continue;
      const p1 = this.mapToScreen(getStationDef(grp.moveFromId).nx, getStationDef(grp.moveFromId).ny);
      const p2 = this.mapToScreen(getStationDef(grp.moveToId).nx, getStationDef(grp.moveToId).ny);
      const t = Phaser.Math.Clamp(grp.moveProgress, 0, 1);
      const gx = Phaser.Math.Linear(p1.x, p2.x, t);
      const gy = Phaser.Math.Linear(p1.y, p2.y, t);

      const alpha = grp.inFog ? 0.55 : 0.96;
      const lanternColor = grp.retreating ? 0xff9b8a : 0xffd98a;

      // Soft warm halo
      g.fillStyle(lanternColor, 0.24 * alpha);
      g.fillCircle(gx, gy, 15);

      // Cluster of tiny lantern dots matching group size
      for (let i = 0; i < grp.size; i++) {
        const offsetX = (i - (grp.size - 1) / 2) * 7;
        const bob = Math.sin(this.animTime * 7 + i * 2) * 1.8;
        g.fillStyle(0xfff7dc, alpha);
        g.fillCircle(gx + offsetX, gy + bob, 3.6);
      }
    }
  }

  private updateFloatingCallouts(dt: number): void {
    for (let i = this.floatingItems.length - 1; i >= 0; i--) {
      const item = this.floatingItems[i];
      item.life += dt;
      const progress = item.life / item.maxLife;
      if (progress >= 1) {
        item.textObj.destroy();
        this.floatingItems.splice(i, 1);
      } else {
        item.textObj.setY(item.startY - progress * 34);
        item.textObj.setAlpha(1 - Math.pow(progress, 2));
      }
    }
  }
}

import Phaser from 'phaser';
import { RIVER_OVERLAYS } from '../data/mapData';
import { LogisticsSim } from '../simulation/LogisticsSim';
import { HubId, HubState, RailEdgeState } from '../types';

interface MapTransform {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface HubVisual {
  id: HubId;
  container: Phaser.GameObjects.Container;
  outerRing: Phaser.GameObjects.Arc;
  innerCore: Phaser.GameObjects.Arc;
  selectRing: Phaser.GameObjects.Arc;
  supplyArc: Phaser.GameObjects.Graphics;
  badgeText: Phaser.GameObjects.Text;
  labelBg: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
  shipSprite?: Phaser.GameObjects.Image;
  shipZone?: Phaser.GameObjects.Zone;
}

interface FloatingNotice {
  text: Phaser.GameObjects.Text;
  life: number;
  maxLife: number;
}

export class MapScene extends Phaser.Scene {
  private sim!: LogisticsSim;
  private onAudioSfx?: (key: string) => void;

  private mapImage!: Phaser.GameObjects.Image;
  private mapRect: MapTransform = { x: 0, y: 0, width: 1280, height: 640 };

  private riverGfx!: Phaser.GameObjects.Graphics;
  private railGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;

  private hubVisuals: Map<HubId, HubVisual> = new Map();
  private edgeHitZones: Map<string, Phaser.GameObjects.Zone> = new Map();
  private trainSprites: Map<number, Phaser.GameObjects.Image> = new Map();
  private trainWarnings: Map<number, Phaser.GameObjects.Text> = new Map();
  private repairSprites: Map<number, Phaser.GameObjects.Image> = new Map();
  private raiderMarkers: Map<string, Phaser.GameObjects.Image> = new Map();
  private floatingNotices: FloatingNotice[] = [];

  private animTime = 0;
  private boundResize?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindSim(sim: LogisticsSim, onAudioSfx: (key: string) => void): void {
    this.sim = sim;
    this.onAudioSfx = onAudioSfx;
  }

  public preload(): void {
    this.load.image('map_desk', 'assets/backgrounds/map_desk.png');
    this.load.image('locomotive_union', 'assets/sprites/locomotive_union.png');
    this.load.image('ironclad_ship', 'assets/sprites/ironclad_ship.png');
    this.load.image('repair_crew', 'assets/sprites/repair_crew.png');
    this.load.image('raider_marker', 'assets/sprites/raider_marker.png');
  }

  public create(): void {
    this.cameras.main.setBackgroundColor('#1b110b');

    // Clear per-run display collections on scene restart
    this.hubVisuals.clear();
    this.edgeHitZones.clear();
    this.trainSprites.clear();
    this.trainWarnings.clear();
    this.repairSprites.clear();
    this.raiderMarkers.clear();
    this.floatingNotices = [];

    this.mapImage = this.add.image(0, 0, 'map_desk').setOrigin(0, 0).setDepth(0);
    this.riverGfx = this.add.graphics().setDepth(2);
    this.railGfx = this.add.graphics().setDepth(4);
    this.fxGfx = this.add.graphics().setDepth(14);

    // Clicking empty map clears hub selection
    this.mapImage.setInteractive();
    this.mapImage.on('pointerdown', () => {
      if (this.sim && this.sim.screen === 'playing' && this.sim.selectedHub) {
        this.sim.selectHub(null);
      }
    });

    this.createEdgeHitZones();
    this.createHubVisuals();
    this.bindSimEvents();

    this.layoutMap(this.scale.width, this.scale.height);

    this.boundResize = (gameSize: Phaser.Structs.Size) => {
      this.layoutMap(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.boundResize);

    this.events.once('shutdown', () => {
      if (this.boundResize) {
        this.scale.off('resize', this.boundResize);
      }
      this.unbindSimEvents();
    });
  }

  private simListeners: Array<{ event: keyof import('../simulation/LogisticsSim').SimEvents; fn: (...args: any[]) => void }> = [];

  private addSimListener<K extends keyof import('../simulation/LogisticsSim').SimEvents>(
    event: K,
    fn: import('../simulation/LogisticsSim').SimEvents[K]
  ): void {
    if (!this.sim) return;
    this.sim.on(event, fn as any);
    this.simListeners.push({ event, fn: fn as any });
  }

  private unbindSimEvents(): void {
    if (!this.sim) return;
    for (const item of this.simListeners) {
      this.sim.off(item.event, item.fn as any);
    }
    this.simListeners = [];
  }

  private bindSimEvents(): void {
    this.unbindSimEvents();
    this.addSimListener('train_dispatched', (train) => {
      this.onAudioSfx?.('whistle');
      const hub = this.sim.hubs.get(train.originHub);
      if (hub) {
        const pt = this.normToWorld(hub.nx, hub.ny);
        this.spawnNotice(pt.x, pt.y - 26, 'TRAIN DISPATCHED', '#f5cf7a');
      }
    });

    this.addSimListener('train_arrived', ({ hubId, captured, delta }) => {
      const hub = this.sim.hubs.get(hubId);
      if (!hub) return;
      const pt = this.normToWorld(hub.nx, hub.ny);
      if (captured) {
        this.onAudioSfx?.('capture');
        this.spawnNotice(pt.x, pt.y - 34, `${hub.name.toUpperCase()} SECURED!`, '#8ee884');
      } else if (delta > 0) {
        this.onAudioSfx?.('ui');
        this.spawnNotice(pt.x, pt.y - 26, `+${delta} SUPPLY`, '#94d0ff');
      } else {
        this.onAudioSfx?.('blockade');
        this.spawnNotice(pt.x, pt.y - 26, `${delta} CSA GARRISON`, '#ff9c7a');
      }
    });

    this.addSimListener('rail_sabotaged', (edge) => {
      this.onAudioSfx?.('raid');
      const mid = this.getEdgeMidpoint(edge);
      this.spawnNotice(mid.x, mid.y - 22, 'PARTISAN RAID! CLICK TO REPAIR', '#ff6e5c');
    });

    this.addSimListener('cargo_lost', ({ hubId }) => {
      const hub = this.sim.hubs.get(hubId);
      if (hub) {
        const pt = this.normToWorld(hub.nx, hub.ny);
        this.spawnNotice(pt.x, pt.y - 28, 'CARGO LOST!', '#ff5747');
      }
    });

    this.addSimListener('rail_repaired', (edge) => {
      this.onAudioSfx?.('repair');
      const mid = this.getEdgeMidpoint(edge);
      this.spawnNotice(mid.x, mid.y - 20, 'GAUGE REPAIRED!', '#95e08d');
    });

    this.addSimListener('bridge_flooded', (edge) => {
      const mid = this.getEdgeMidpoint(edge);
      this.spawnNotice(mid.x, mid.y - 20, `${edge.riverCrossing?.toUpperCase()} FLOOD!`, '#87d8ff');
    });

    this.addSimListener('blockade_changed', (hub) => {
      this.onAudioSfx?.('blockade');
      const pt = this.normToWorld(hub.nx, hub.ny);
      this.spawnNotice(
        pt.x,
        pt.y - 26,
        hub.blockaded ? 'BLOCKADE ACTIVE' : 'SQUADRON RECALLED',
        hub.blockaded ? '#8cc9ff' : '#e0b878'
      );
    });

    this.addSimListener('coal_shortage', (active) => {
      if (active) {
        this.onAudioSfx?.('raid');
        this.spawnNotice(
          this.mapRect.x + this.mapRect.width * 0.5,
          this.mapRect.y + this.mapRect.height * 0.25,
          'COAL SHORTAGE! TRAINS HALTED',
          '#ff6e5c'
        );
      }
    });
  }

  private createEdgeHitZones(): void {
    if (!this.sim) return;
    for (const edge of this.sim.edges.values()) {
      const zone = this.add.zone(0, 0, 56, 56).setDepth(9).setInteractive({ useHandCursor: true });
      zone.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
        pointer.event.stopPropagation();
        if (edge.sabotaged && !edge.beingRepaired) {
          const ok = this.sim.repairEdge(edge.id);
          if (ok) {
            this.onAudioSfx?.('repair');
            const mid = this.getEdgeMidpoint(edge);
            this.spawnNotice(mid.x, mid.y - 18, 'REPAIR CREW SENT', '#f0cb78');
          }
        }
      });
      this.edgeHitZones.set(edge.id, zone);
    }
  }

  private createHubVisuals(): void {
    if (!this.sim) return;
    for (const hub of this.sim.hubs.values()) {
      const container = this.add.container(0, 0).setDepth(10);

      const selectRing = this.add.circle(0, 0, 22, 0xf5b942, 0).setStrokeStyle(3, 0xf5cf7a, 0);
      const outerRing = this.add.circle(0, 0, 15, 0x22160d, 0.95).setStrokeStyle(2.5, 0xd4a652, 1);
      const innerCore = this.add.circle(0, 0, 10, 0x3b73a8, 1);
      const supplyArc = this.add.graphics();

      const badgeChar = hub.isTurningPoint ? '★' : hub.isCapital ? '◆' : hub.isPort ? '⚓' : hub.isDepot ? '⚙' : '';
      const badgeText = this.add
        .text(0, 0, badgeChar, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#fff6dc',
        })
        .setOrigin(0.5);

      const labelText = this.add
        .text(0, 22, hub.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#f7ebd2',
        })
        .setOrigin(0.5);

      const labelBg = this.add
        .rectangle(0, 22, labelText.width + 12, 18, 0x1e130b, 0.88)
        .setStrokeStyle(1, 0x9c7637, 0.85)
        .setOrigin(0.5);

      container.add([selectRing, outerRing, innerCore, supplyArc, badgeText, labelBg, labelText]);

      // Generous 48x48 hit target for comfortable mobile tap & desktop click
      const hitArea = new Phaser.Geom.Circle(0, 0, 24);
      container.setInteractive(hitArea, Phaser.Geom.Circle.Contains);
      if (container.input) container.input.cursor = 'pointer';

      container.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
        pointer.event.stopPropagation();
        const res = this.sim.handleHubClick(hub.id);
        if (res.action === 'select') {
          this.onAudioSfx?.('ui');
        }
      });

      let shipSprite: Phaser.GameObjects.Image | undefined;
      let shipZone: Phaser.GameObjects.Zone | undefined;
      if (hub.isPort) {
        shipSprite = this.add.image(0, 0, 'ironclad_ship').setDepth(11).setScale(0.24);
        shipZone = this.add.zone(0, 0, 52, 52).setDepth(12).setInteractive({ useHandCursor: true });
        shipZone.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
          pointer.event.stopPropagation();
          this.sim.toggleBlockade(hub.id);
        });
      }

      this.hubVisuals.set(hub.id, {
        id: hub.id,
        container,
        outerRing,
        innerCore,
        selectRing,
        supplyArc,
        badgeText,
        labelBg,
        labelText,
        shipSprite,
        shipZone,
      });
    }
  }

  private layoutMap(viewW: number, viewH: number): void {
    // Reserve breathing room for top brass ledger and bottom telegraph desk
    const topReserve = viewH < 450 ? 48 : 60;
    const bottomReserve = viewH < 450 ? 64 : 88;
    const availW = Math.max(320, viewW);
    const availH = Math.max(220, viewH - topReserve - bottomReserve);

    const mapAspect = 2048 / 1024; // 2:1
    let drawW = availW;
    let drawH = drawW / mapAspect;

    if (drawH > availH) {
      drawH = availH;
      drawW = drawH * mapAspect;
    }

    // Slightly expand to fill nicely without clipping hubs (all hubs sit in nx: 0.30..0.76, ny: 0.20..0.85)
    const zoomFill = Math.min(availW / drawW, availH / drawH);
    drawW *= zoomFill;
    drawH *= zoomFill;

    const mapX = Math.round((viewW - drawW) * 0.5);
    const mapY = Math.round(topReserve + (availH - drawH) * 0.5);

    this.mapRect = { x: mapX, y: mapY, width: drawW, height: drawH };
    this.mapImage.setPosition(mapX, mapY).setDisplaySize(drawW, drawH);

    // Reposition hubs & edge zones
    const hubScale = Phaser.Math.Clamp(drawH / 560, 0.72, 1.15);
    for (const vis of this.hubVisuals.values()) {
      const hub = this.sim.hubs.get(vis.id);
      if (!hub) continue;
      const pt = this.normToWorld(hub.nx, hub.ny);
      vis.container.setPosition(pt.x, pt.y).setScale(hubScale);

      if (vis.shipSprite && vis.shipZone && hub.portShipOffset) {
        const spt = this.normToWorld(
          hub.nx + hub.portShipOffset.dx,
          hub.ny + hub.portShipOffset.dy
        );
        vis.shipSprite.setPosition(spt.x, spt.y).setScale(0.22 * hubScale);
        vis.shipZone.setPosition(spt.x, spt.y);
      }
    }

    for (const edge of this.sim.edges.values()) {
      const zone = this.edgeHitZones.get(edge.id);
      if (!zone) continue;
      const mid = this.getEdgeMidpoint(edge);
      zone.setPosition(mid.x, mid.y);
    }
  }

  private normToWorld(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.mapRect.x + nx * this.mapRect.width,
      y: this.mapRect.y + ny * this.mapRect.height,
    };
  }

  private getEdgeMidpoint(edge: RailEdgeState): { x: number; y: number } {
    const ha = this.sim.hubs.get(edge.from)!;
    const hb = this.sim.hubs.get(edge.to)!;
    const pa = this.normToWorld(ha.nx, ha.ny);
    const pb = this.normToWorld(hb.nx, hb.ny);
    return { x: (pa.x + pb.x) * 0.5, y: (pa.y + pb.y) * 0.5 };
  }

  private spawnNotice(x: number, y: number, text: string, color: string): void {
    const t = this.add
      .text(x, y, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color,
        stroke: '#1b110b',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(20);
    this.floatingNotices.push({ text: t, life: 0, maxLife: 1.8 });
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.animTime += dt;

    if (this.sim) {
      this.sim.step(dt);
      this.renderRivers();
      this.renderRails();
      this.renderHubs();
      this.renderTrains();
      this.renderRepairCrews();
      this.renderRaiders();
    }

    // Update floating notices
    for (let i = this.floatingNotices.length - 1; i >= 0; i--) {
      const n = this.floatingNotices[i];
      n.life += dt;
      n.text.y -= dt * 22;
      n.text.setAlpha(Math.max(0, 1 - n.life / n.maxLife));
      if (n.life >= n.maxLife) {
        n.text.destroy();
        this.floatingNotices.splice(i, 1);
      }
    }
  }

  private renderRivers(): void {
    this.riverGfx.clear();
    const isSpring = this.sim.getSeason() === 'spring';
    const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 2.5);

    for (const river of RIVER_OVERLAYS) {
      // Soft engraved blue-indigo river corridor ribbon
      this.riverGfx.lineStyle(isSpring ? 7.5 : 5.5, 0x3b6e8c, isSpring ? 0.42 + pulse * 0.12 : 0.34);
      this.riverGfx.beginPath();
      river.points.forEach((p, idx) => {
        const w = this.normToWorld(p.nx, p.ny);
        if (idx === 0) this.riverGfx.moveTo(w.x, w.y);
        else this.riverGfx.lineTo(w.x, w.y);
      });
      this.riverGfx.strokePath();

      // Inner bright water glint
      this.riverGfx.lineStyle(2, 0x7eb6d9, 0.45);
      this.riverGfx.beginPath();
      river.points.forEach((p, idx) => {
        const w = this.normToWorld(p.nx, p.ny);
        if (idx === 0) this.riverGfx.moveTo(w.x, w.y);
        else this.riverGfx.lineTo(w.x, w.y);
      });
      this.riverGfx.strokePath();
    }
  }

  private renderRails(): void {
    this.railGfx.clear();
    this.fxGfx.clear();

    const season = this.sim.getSeason();
    const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 5.0);
    const dashOffset = (this.animTime * 28) % 16;

    for (const edge of this.sim.edges.values()) {
      const ha = this.sim.hubs.get(edge.from)!;
      const hb = this.sim.hubs.get(edge.to)!;
      const pa = this.normToWorld(ha.nx, ha.ny);
      const pb = this.normToWorld(hb.nx, hb.ny);

      const bothUnion = ha.faction === 'union' && hb.faction === 'union';
      const frontline = ha.faction !== hb.faction;

      // Winter snow frost aura on northern routes
      if (season === 'winter' && edge.isNorthern) {
        this.railGfx.lineStyle(11, 0xcce8ff, 0.36);
        this.railGfx.lineBetween(pa.x, pa.y, pb.x, pb.y);
      }

      // Base track bed
      if (edge.sabotaged) {
        // Broken crimson sabotaged line
        this.railGfx.lineStyle(5, 0x3b120e, 0.85);
        this.railGfx.lineBetween(pa.x, pa.y, pb.x, pb.y);
        this.drawDashedLine(this.railGfx, pa.x, pa.y, pb.x, pb.y, 0xe84a3c, 3, 8, 8, 0);

        // Pulsing X repair target at midpoint
        const mx = (pa.x + pb.x) * 0.5;
        const my = (pa.y + pb.y) * 0.5;
        this.fxGfx.fillStyle(0x2b120d, 0.92);
        this.fxGfx.fillCircle(mx, my, 13 + pulse * 3);
        this.fxGfx.lineStyle(2.5, edge.beingRepaired ? 0xf5cf7a : 0xff5e4d, 0.95);
        this.fxGfx.strokeCircle(mx, my, 13 + pulse * 3);
        if (!edge.beingRepaired) {
          this.fxGfx.lineStyle(2.5, 0xff7b6b, 1);
          this.fxGfx.lineBetween(mx - 6, my - 6, mx + 6, my + 6);
          this.fxGfx.lineBetween(mx + 6, my - 6, mx - 6, my + 6);
        } else {
          // Repair progress arc
          this.fxGfx.lineStyle(3, 0x95e08d, 1);
          this.fxGfx.beginPath();
          this.fxGfx.arc(
            mx,
            my,
            15,
            -Math.PI / 2,
            -Math.PI / 2 + Math.PI * 2 * edge.repairProgress,
            false
          );
          this.fxGfx.strokePath();
        }
      } else {
        // Intact engraved double rail gauge
        const trackColor = bothUnion ? 0x2c5c8a : frontline ? 0xa37836 : 0x7d3632;
        this.railGfx.lineStyle(5.5, 0x24170e, 0.78);
        this.railGfx.lineBetween(pa.x, pa.y, pb.x, pb.y);
        this.railGfx.lineStyle(2.6, trackColor, 0.95);
        this.railGfx.lineBetween(pa.x, pa.y, pb.x, pb.y);

        // Animated glowing amber dashes along Union or selected routes
        const isFromSelected =
          this.sim.selectedHub &&
          (edge.from === this.sim.selectedHub || edge.to === this.sim.selectedHub);
        if (isFromSelected || (bothUnion && this.sim.priorityRailTimer > 0)) {
          this.drawDashedLine(
            this.railGfx,
            pa.x,
            pa.y,
            pb.x,
            pb.y,
            0xf7cc6b,
            2.6,
            8,
            8,
            dashOffset
          );
        }
      }

      // Spring flood bridge marker
      if (edge.floodedTimer > 0) {
        const mx = (pa.x + pb.x) * 0.5;
        const my = (pa.y + pb.y) * 0.5;
        this.fxGfx.fillStyle(0x1f4d6e, 0.9);
        this.fxGfx.fillCircle(mx, my, 12 + pulse * 2);
        this.fxGfx.lineStyle(2, 0x8cd8ff, 1);
        this.fxGfx.strokeCircle(mx, my, 12 + pulse * 2);
        this.fxGfx.lineBetween(mx - 6, my - 2, mx + 6, my - 2);
        this.fxGfx.lineBetween(mx - 5, my + 3, mx + 5, my + 3);
      }
    }
  }

  private drawDashedLine(
    gfx: Phaser.GameObjects.Graphics,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    color: number,
    width: number,
    dashLen: number,
    gapLen: number,
    offset: number
  ): void {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    if (dist < 1) return;
    const ux = dx / dist;
    const uy = dy / dist;
    const step = dashLen + gapLen;

    gfx.lineStyle(width, color, 0.95);
    for (let d = offset % step; d < dist; d += step) {
      const end = Math.min(d + dashLen, dist);
      gfx.lineBetween(x1 + ux * d, y1 + uy * d, x1 + ux * end, y1 + uy * end);
    }
  }

  private renderHubs(): void {
    const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 4.5);

    for (const vis of this.hubVisuals.values()) {
      const hub = this.sim.hubs.get(vis.id);
      if (!hub) continue;

      const isSelected = this.sim.selectedHub === hub.id;
      const isUnion = hub.faction === 'union';

      vis.innerCore.setFillStyle(isUnion ? 0x3772ab : 0xa83834, 1);
      vis.outerRing.setStrokeStyle(
        hub.isTurningPoint ? 3 : 2.2,
        hub.isTurningPoint ? 0xf5cf7a : isUnion ? 0x8bc4f7 : 0xd4a652,
        1
      );

      if (isSelected || hub.highlightTimer > 0) {
        vis.selectRing.setStrokeStyle(3, 0xf7cf6d, 0.75 + pulse * 0.25);
        vis.selectRing.setScale(1 + pulse * 0.12);
      } else {
        vis.selectRing.setStrokeStyle(3, 0xf7cf6d, 0);
      }

      // Draw readiness / garrison circular progress arc
      vis.supplyArc.clear();
      const arcColor = isUnion ? 0x8ee884 : 0xff8475;
      vis.supplyArc.lineStyle(3, arcColor, 0.95);
      vis.supplyArc.beginPath();
      vis.supplyArc.arc(
        0,
        0,
        17.5,
        -Math.PI / 2,
        -Math.PI / 2 + Math.PI * 2 * (hub.supply / 100),
        false
      );
      vis.supplyArc.strokePath();

      // Update ironclad blockade ship visuals
      if (vis.shipSprite && hub.portShipOffset) {
        const showShip = hub.faction === 'confederate';
        vis.shipSprite.setVisible(showShip);
        if (vis.shipZone) vis.shipZone.setActive(showShip);

        if (showShip) {
          const spt = this.normToWorld(
            hub.nx + hub.portShipOffset.dx,
            hub.ny + hub.portShipOffset.dy
          );
          const bob = Math.sin(this.animTime * 2.2 + hub.nx * 10) * 2.5;
          vis.shipSprite.setPosition(spt.x, spt.y + bob);
          vis.shipSprite.setAlpha(hub.blockaded ? 1.0 : 0.32);

          if (hub.blockaded) {
            this.fxGfx.lineStyle(2, 0x7bc2ff, 0.75);
            this.fxGfx.strokeCircle(spt.x, spt.y + bob, 19 + pulse * 2);
          }
        }
      }
    }
  }

  private renderTrains(): void {
    const activeIds = new Set<number>();
    const mapScale = Phaser.Math.Clamp(this.mapRect.height / 560, 0.72, 1.15);

    for (const train of this.sim.trains) {
      activeIds.add(train.id);
      let sprite = this.trainSprites.get(train.id);
      if (!sprite) {
        sprite = this.add.image(0, 0, 'locomotive_union').setDepth(13);
        this.trainSprites.set(train.id, sprite);
      }

      const ha = this.sim.hubs.get(train.path[train.segmentIndex])!;
      const hb = this.sim.hubs.get(train.path[train.segmentIndex + 1])!;
      const pa = this.normToWorld(ha.nx, ha.ny);
      const pb = this.normToWorld(hb.nx, hb.ny);

      const x = Phaser.Math.Linear(pa.x, pb.x, train.progress);
      const y = Phaser.Math.Linear(pa.y, pb.y, train.progress);
      const angle = Math.atan2(pb.y - pa.y, pb.x - pa.x);

      sprite.setPosition(x, y).setRotation(angle).setScale(0.2 * mapScale);

      // Halted by coal shortage badge
      let warn = this.trainWarnings.get(train.id);
      if (train.haltedByCoal) {
        if (!warn) {
          warn = this.add
            .text(x, y - 16, 'NO COAL', {
              fontFamily: 'Spectral, Georgia, serif',
              fontSize: '11px',
              fontStyle: 'bold',
              color: '#ff705e',
              stroke: '#1b110b',
              strokeThickness: 3,
            })
            .setOrigin(0.5)
            .setDepth(16);
          this.trainWarnings.set(train.id, warn);
        }
        warn.setPosition(x, y - 16).setVisible(true);
      } else if (warn) {
        warn.setVisible(false);
      }
    }

    for (const [id, sprite] of this.trainSprites.entries()) {
      if (!activeIds.has(id)) {
        sprite.destroy();
        this.trainSprites.delete(id);
        const warn = this.trainWarnings.get(id);
        if (warn) {
          warn.destroy();
          this.trainWarnings.delete(id);
        }
      }
    }
  }

  private renderRepairCrews(): void {
    const activeIds = new Set<number>();
    const mapScale = Phaser.Math.Clamp(this.mapRect.height / 560, 0.72, 1.15);

    for (const crew of this.sim.repairCrews) {
      activeIds.add(crew.id);
      const edge = this.sim.edges.get(crew.edgeId);
      if (!edge) continue;

      let sprite = this.repairSprites.get(crew.id);
      if (!sprite) {
        sprite = this.add.image(0, 0, 'repair_crew').setDepth(15);
        this.repairSprites.set(crew.id, sprite);
      }
      const mid = this.getEdgeMidpoint(edge);
      const wobble = Math.sin(this.animTime * 14) * 3;
      sprite.setPosition(mid.x + wobble, mid.y).setScale(0.14 * mapScale);
    }

    for (const [id, sprite] of this.repairSprites.entries()) {
      if (!activeIds.has(id)) {
        sprite.destroy();
        this.repairSprites.delete(id);
      }
    }
  }

  private renderRaiders(): void {
    const mapScale = Phaser.Math.Clamp(this.mapRect.height / 560, 0.72, 1.15);
    for (const edge of this.sim.edges.values()) {
      let marker = this.raiderMarkers.get(edge.id);
      if (edge.sabotaged && !edge.beingRepaired) {
        if (!marker) {
          marker = this.add.image(0, 0, 'raider_marker').setDepth(12);
          this.raiderMarkers.set(edge.id, marker);
        }
        const mid = this.getEdgeMidpoint(edge);
        const pulse = 1 + 0.08 * Math.sin(this.animTime * 6);
        marker.setPosition(mid.x, mid.y - 24 * mapScale).setScale(0.11 * mapScale * pulse).setVisible(true);
      } else if (marker) {
        marker.setVisible(false);
      }
    }
  }
}

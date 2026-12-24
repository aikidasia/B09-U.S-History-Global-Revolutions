import EventEmitter from 'eventemitter3';
import {
  CHART_HEIGHT,
  CHART_WIDTH,
  COMMODITIES,
  COMMODITY_ORDER,
  PORTS,
  SEASONS,
  VESSEL_SPECS,
  WAREHOUSE_CAPACITIES,
  WAREHOUSE_COSTS,
  explainGeographyMismatch,
} from '../data/worldData';
import {
  CommodityId,
  CrownContract,
  GameSnapshot,
  PatrolState,
  PortState,
  SeasonId,
  ShippingMode,
  VesselState,
} from '../types';

export interface SimEvents {
  stateChanged: () => void;
  alert: (payload: { type: 'error' | 'info' | 'success'; text: string }) => void;
  mapCallout: (payload: { x: number; y: number; text: string; color: string }) => void;
  sfx: (key: 'bell' | 'parchment' | 'coin' | 'sail' | 'horn' | 'season') => void;
  cropFailed: (payload: { portId: string; x: number; y: number; reason: string }) => void;
  patrolIntercept: (payload: { vesselId: string; x: number; y: number }) => void;
  seasonChanged: (season: SeasonId, year: number) => void;
  gameOver: (won: boolean, reason: string) => void;
}

const SHIP_NAMES = [
  'Sloop Abigail',
  'Sloop Providence',
  'Sloop Mayflower II',
  'Sloop Endeavour',
  'Sloop Fairwind',
];

function emptyStockpile(): Record<CommodityId, number> {
  return {
    timber: 0,
    fish: 0,
    wheat: 0,
    iron: 0,
    tobacco: 0,
    rice: 0,
    indigo: 0,
  };
}

export class TradeSim extends EventEmitter<SimEvents> {
  public screen: 'title' | 'playing' | 'gameover' = 'title';
  public gold = 180;
  public score = 0;
  public reputation = 3;
  public readonly maxReputation = 5;
  public contractsCompleted = 0;
  public readonly contractsTarget = 6;
  public year = 1;
  public seasonIndex = 0; // 0..3
  public seasonElapsed = 0;
  public speedMultiplier: 1 | 2 = 1;
  public paused = false;

  public ports = new Map<string, PortState>();
  public vessels: VesselState[] = [];
  public patrols: PatrolState[] = [];
  public contracts: CrownContract[] = [];

  public selectedPortId: string | null = null;
  public selectedVesselId: string | null = null;
  public lastFailureReason: string | null = null;

  private nextContractSeq = 1;
  private nextShipSeq = 1;

  constructor() {
    super();
    this.resetWorld();
  }

  public resetWorld(): void {
    this.gold = 180;
    this.score = 0;
    this.reputation = 3;
    this.contractsCompleted = 0;
    this.year = 1;
    this.seasonIndex = 0;
    this.seasonElapsed = 0;
    this.speedMultiplier = 1;
    this.paused = false;
    this.selectedPortId = null;
    this.selectedVesselId = null;
    this.lastFailureReason = null;
    this.nextContractSeq = 1;
    this.nextShipSeq = 1;

    this.ports.clear();
    for (const def of PORTS) {
      const stock = emptyStockpile();
      // Give each port modest starting inventory for its native starting industry
      for (const ind of def.startingIndustries) {
        stock[ind] = 4;
      }
      this.ports.set(def.id, {
        def,
        industries: [...def.startingIndustries],
        warehouseLevel: 1,
        stockpile: stock,
        productionAccum: emptyStockpile(),
      });
    }

    this.vessels = [];
    this.spawnVessel('portsmouth', 'charleston', 'timber', 'legal');
    this.spawnVessel('philadelphia', 'boston', 'wheat', 'legal');

    // Two Royal Navy Patrol frigates sailing offshore lanes
    this.patrols = [
      {
        id: 'patrol_north',
        name: 'HMS Vigilant',
        waypoints: [
          { nx: 0.72, ny: 0.14 },
          { nx: 0.62, ny: 0.28 },
          { nx: 0.54, ny: 0.44 },
          { nx: 0.66, ny: 0.34 },
        ],
        segmentIndex: 0,
        t: 0,
        x: 0.72 * CHART_WIDTH,
        y: 0.14 * CHART_HEIGHT,
        detectRadius: 112,
      },
      {
        id: 'patrol_south',
        name: 'HMS Crown',
        waypoints: [
          { nx: 0.50, ny: 0.52 },
          { nx: 0.56, ny: 0.72 },
          { nx: 0.47, ny: 0.85 },
          { nx: 0.45, ny: 0.64 },
        ],
        segmentIndex: 0,
        t: 0.3,
        x: 0.50 * CHART_WIDTH,
        y: 0.52 * CHART_HEIGHT,
        detectRadius: 112,
      },
    ];

    this.contracts = [];
    this.contracts.push(this.createInitialContract(0));
    this.contracts.push(this.createInitialContract(1));

    this.emit('stateChanged');
  }

  public startGame(): void {
    this.resetWorld();
    this.screen = 'playing';
    this.emit('sfx', 'bell');
    this.emit('alert', {
      type: 'info',
      text: 'Welcome, Factor! Click any port to assign regional industries, or select a sloop to route cargo for Crown Contracts.',
    });
    this.emit('stateChanged');
  }

  public get currentSeason(): SeasonId {
    return SEASONS[this.seasonIndex].id;
  }

  public getPortWorldPos(portId: string): { x: number; y: number; dockX: number; dockY: number } {
    const p = this.ports.get(portId);
    if (!p) return { x: 0, y: 0, dockX: 0, dockY: 0 };
    const x = p.def.nx * CHART_WIDTH;
    const y = p.def.ny * CHART_HEIGHT;
    return { x, y, dockX: x + p.def.dockOffsetX, dockY: y + p.def.dockOffsetY };
  }

  /**
   * Compute a smooth curved offshore sea lane (Quadratic Bezier) between two ports
   * so sloops stay in the Atlantic ocean and never cross inland peninsulas.
   */
  public getSeaLanePoint(
    fromId: string,
    toId: string,
    t: number,
    mode: ShippingMode
  ): { x: number; y: number; dx: number; dy: number } {
    const a = this.getPortWorldPos(fromId);
    const b = this.getPortWorldPos(toId);
    const p0x = a.dockX;
    const p0y = a.dockY;
    const p2x = b.dockX;
    const p2y = b.dockY;

    const dist = Math.hypot(p2x - p0x, p2y - p0y);
    // Curve eastward into the Atlantic; legal customs routes swing slightly further offshore
    const bulge = Math.max(70, dist * (mode === 'legal' ? 0.34 : 0.22));
    const midX = (p0x + p2x) * 0.5;
    const midY = (p0y + p2y) * 0.5;
    // Push control point seaward (positive X in our chart)
    const cx = Math.min(CHART_WIDTH * 0.84, Math.max(p0x, p2x) * 0.35 + midX * 0.65 + bulge);
    const cy = midY;

    const u = 1 - t;
    const x = u * u * p0x + 2 * u * t * cx + t * t * p2x;
    const y = u * u * p0y + 2 * u * t * cy + t * t * p2y;
    const dx = 2 * u * (cx - p0x) + 2 * t * (p2x - cx);
    const dy = 2 * u * (cy - p0y) + 2 * t * (p2y - cy);
    return { x, y, dx, dy };
  }

  public getSeaLaneLength(fromId: string, toId: string, mode: ShippingMode): number {
    let len = 0;
    let prev = this.getSeaLanePoint(fromId, toId, 0, mode);
    const steps = 12;
    for (let i = 1; i <= steps; i++) {
      const pt = this.getSeaLanePoint(fromId, toId, i / steps, mode);
      len += Math.hypot(pt.x - prev.x, pt.y - prev.y);
      prev = pt;
    }
    return Math.max(120, len);
  }

  private spawnVessel(
    originPortId: string,
    destPortId: string,
    commodity: CommodityId | 'auto',
    mode: ShippingMode
  ): VesselState {
    const idx = this.nextShipSeq++;
    const name = SHIP_NAMES[(idx - 1) % SHIP_NAMES.length] || `Sloop #${idx}`;
    const pos = this.getPortWorldPos(originPortId);
    const vessel: VesselState = {
      id: `ship_${idx}`,
      name,
      vesselClass: 'sloop',
      originPortId,
      destPortId,
      commodity,
      mode,
      leg: 'to_dest',
      progress: 0.08 * (idx % 3),
      x: pos.dockX,
      y: pos.dockY,
      angle: 0,
      carrying: null,
      statusText: 'Loading at dock',
      interceptCooldown: 0,
    };
    this.tryLoadVessel(vessel);
    this.vessels.push(vessel);
    return vessel;
  }

  public assignIndustry(portId: string, commodity: CommodityId): { ok: boolean; message: string } {
    const port = this.ports.get(portId);
    if (!port) return { ok: false, message: 'Port not found.' };

    const comm = COMMODITIES[commodity];
    // Already assigned? Toggle off if more than 1 industry, or inform
    if (port.industries.includes(commodity)) {
      if (port.industries.length <= 1) {
        return { ok: false, message: `${port.def.name} must keep at least one active industry.` };
      }
      port.industries = port.industries.filter((c) => c !== commodity);
      this.emit('sfx', 'parchment');
      this.emit('alert', {
        type: 'info',
        text: `Closed ${comm.name} works at ${port.def.name}.`,
      });
      this.emit('stateChanged');
      return { ok: true, message: `Removed ${comm.name}.` };
    }

    // Check regional geography viability!
    if (!port.def.viableCommodities.includes(commodity)) {
      const reason = explainGeographyMismatch(port.def, comm);
      this.lastFailureReason = reason;
      const pos = this.getPortWorldPos(portId);
      this.emit('sfx', 'horn');
      this.emit('cropFailed', { portId, x: pos.x, y: pos.y, reason });
      this.emit('mapCallout', {
        x: pos.x,
        y: pos.y - 26,
        text: comm.warmCrop ? `✗ ${comm.name} Withered!` : `✗ Unsuitable Geography`,
        color: '#b52822',
      });
      this.emit('alert', { type: 'error', text: reason });
      this.emit('stateChanged');
      return { ok: false, message: reason };
    }

    const maxSlots = port.warehouseLevel >= 2 ? 3 : 2;
    if (port.industries.length >= maxSlots) {
      const msg = `${port.def.name} has ${maxSlots}/${maxSlots} industry slots full. Upgrade its Warehouse to unlock a 3rd slot, or click an active industry to replace it.`;
      this.emit('alert', { type: 'info', text: msg });
      return { ok: false, message: msg };
    }

    const buildCost = 25;
    if (this.gold < buildCost) {
      const msg = `Need £${buildCost} Sterling to establish ${comm.name} at ${port.def.name}.`;
      this.emit('alert', { type: 'error', text: msg });
      return { ok: false, message: msg };
    }

    this.gold -= buildCost;
    port.industries.push(commodity);
    port.stockpile[commodity] = Math.min(
      WAREHOUSE_CAPACITIES[port.warehouseLevel],
      port.stockpile[commodity] + 2
    );
    const pos = this.getPortWorldPos(portId);
    this.emit('sfx', 'coin');
    this.emit('mapCallout', {
      x: pos.x,
      y: pos.y - 26,
      text: `+ ${comm.name} Established`,
      color: '#255c31',
    });
    this.emit('alert', {
      type: 'success',
      text: `${comm.name} established in ${port.def.name}! Producing steady yields for regional trade.`,
    });
    this.emit('stateChanged');
    return { ok: true, message: `${comm.name} established.` };
  }

  public upgradeWarehouse(portId: string): boolean {
    const port = this.ports.get(portId);
    if (!port || port.warehouseLevel >= 3) return false;
    const nextLvl = port.warehouseLevel + 1;
    const cost = WAREHOUSE_COSTS[nextLvl];
    if (this.gold < cost) {
      this.emit('alert', { type: 'error', text: `Need £${cost} to upgrade ${port.def.name} Warehouse.` });
      return false;
    }
    this.gold -= cost;
    port.warehouseLevel = nextLvl;
    const pos = this.getPortWorldPos(portId);
    this.emit('sfx', 'coin');
    this.emit('mapCallout', {
      x: pos.x,
      y: pos.y - 28,
      text: `Warehouse Lvl ${nextLvl}!`,
      color: '#8f6b24',
    });
    this.emit('alert', {
      type: 'success',
      text: `${port.def.name} Warehouse expanded to Level ${nextLvl} (Capacity ${WAREHOUSE_CAPACITIES[nextLvl]}).`,
    });
    this.emit('stateChanged');
    return true;
  }

  public buySloop(): boolean {
    if (this.vessels.length >= 5) {
      this.emit('alert', { type: 'info', text: 'Fleet limit reached (5 vessels).' });
      return false;
    }
    const cost = VESSEL_SPECS.sloop.buyCost;
    if (this.gold < cost) {
      this.emit('alert', { type: 'error', text: `Need £${cost} Sterling to commission a new Merchant Sloop.` });
      return false;
    }
    this.gold -= cost;
    const v = this.spawnVessel('charleston', 'boston', 'auto', 'legal');
    this.selectedVesselId = v.id;
    this.selectedPortId = null;
    this.emit('sfx', 'sail');
    this.emit('alert', {
      type: 'success',
      text: `Commissioned ${v.name}! Set its trade route in the Inspector.`,
    });
    this.emit('stateChanged');
    return true;
  }

  public upgradeVesselToBrigantine(vesselId: string): boolean {
    const v = this.vessels.find((s) => s.id === vesselId);
    if (!v || v.vesselClass === 'brigantine') return false;
    const cost = VESSEL_SPECS.brigantine.upgradeCost;
    if (this.gold < cost) {
      this.emit('alert', { type: 'error', text: `Need £${cost} to refit ${v.name} into a Brigantine.` });
      return false;
    }
    this.gold -= cost;
    v.vesselClass = 'brigantine';
    v.name = v.name.replace('Sloop', 'Brigantine');
    this.emit('sfx', 'bell');
    this.emit('mapCallout', {
      x: v.x,
      y: v.y - 24,
      text: 'Upgraded to Brigantine!',
      color: '#8f6b24',
    });
    this.emit('alert', {
      type: 'success',
      text: `${v.name} refitted! Cargo capacity doubled (12) and faster coastal speed.`,
    });
    this.emit('stateChanged');
    return true;
  }

  public updateVesselRoute(
    vesselId: string,
    originPortId: string,
    destPortId: string,
    commodity: CommodityId | 'auto',
    mode: ShippingMode
  ): void {
    const v = this.vessels.find((s) => s.id === vesselId);
    if (!v || originPortId === destPortId) return;
    const routeChanged = v.originPortId !== originPortId || v.destPortId !== destPortId;
    v.originPortId = originPortId;
    v.destPortId = destPortId;
    v.commodity = commodity;
    v.mode = mode;
    if (routeChanged) {
      v.leg = 'to_dest';
      v.progress = 0;
      v.carrying = null;
      this.tryLoadVessel(v);
    }
    this.emit('sfx', 'sail');
    this.emit('stateChanged');
  }

  public selectPort(portId: string | null): void {
    this.selectedPortId = portId;
    if (portId) {
      this.selectedVesselId = null;
      this.emit('sfx', 'parchment');
    }
    this.emit('stateChanged');
  }

  public selectVessel(vesselId: string | null): void {
    this.selectedVesselId = vesselId;
    if (vesselId) {
      this.selectedPortId = null;
      this.emit('sfx', 'parchment');
    }
    this.emit('stateChanged');
  }

  public toggleSpeed(): void {
    this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
    this.emit('sfx', 'parchment');
    this.emit('stateChanged');
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    this.emit('stateChanged');
  }

  /**
   * Main fixed-step simulation advance (seconds).
   */
  public step(rawDt: number): void {
    if (rawDt <= 0) return;

    // On title screen, gently animate ships & patrols for a live map backdrop
    if (this.screen === 'title') {
      this.stepPatrols(rawDt * 0.6);
      this.stepVessels(rawDt * 0.5, true);
      return;
    }

    if (this.screen !== 'playing' || this.paused) return;

    const dt = rawDt * this.speedMultiplier;
    this.stepSeason(dt);
    this.stepProduction(dt);
    this.stepPatrols(dt);
    this.stepVessels(dt, false);
  }

  private stepSeason(dt: number): void {
    const cur = SEASONS[this.seasonIndex];
    this.seasonElapsed += dt;
    if (this.seasonElapsed >= cur.durationSec) {
      this.seasonElapsed -= cur.durationSec;
      this.seasonIndex = (this.seasonIndex + 1) % SEASONS.length;
      if (this.seasonIndex === 0) {
        this.year += 1;
      }
      const next = SEASONS[this.seasonIndex];
      this.emit('sfx', 'season');
      this.emit('seasonChanged', next.id, this.year);
      this.emit('alert', {
        type: 'info',
        text: `${next.label}, Year ${this.year}: ${next.subtitle}.`,
      });
      this.checkContractDeadlines();
      this.emit('stateChanged');
    }
  }

  private stepProduction(dt: number): void {
    const season = this.currentSeason;
    let changed = false;

    for (const port of this.ports.values()) {
      const cap = WAREHOUSE_CAPACITIES[port.warehouseLevel];
      const totalStored = COMMODITY_ORDER.reduce((acc, c) => acc + port.stockpile[c], 0);
      if (totalStored >= cap) continue;

      for (const commId of port.industries) {
        const comm = COMMODITIES[commId];
        // Base rate: ~0.48 units/sec (~2.1s per unit)
        let rate = 0.48 * (1 + (port.warehouseLevel - 1) * 0.18);
        if (season === 'autumn' && (comm.warmCrop || commId === 'wheat')) {
          rate *= 1.5; // Autumn harvest rush!
        } else if (season === 'winter' && port.def.region === 'new_england') {
          rate *= 0.6; // Northern winter freeze
        } else if (season === 'winter' && port.def.region === 'middle' && commId === 'wheat') {
          rate *= 0.7;
        }

        port.productionAccum[commId] += rate * dt;
        if (port.productionAccum[commId] >= 1) {
          const gained = Math.floor(port.productionAccum[commId]);
          port.productionAccum[commId] -= gained;
          const space = Math.max(0, cap - totalStored);
          const actual = Math.min(gained, space);
          if (actual > 0) {
            port.stockpile[commId] += actual;
            changed = true;
          }
        }
      }
    }

    if (changed) {
      this.emit('stateChanged');
    }
  }

  private stepPatrols(dt: number): void {
    const speed = 78;
    for (const p of this.patrols) {
      const a = p.waypoints[p.segmentIndex];
      const b = p.waypoints[(p.segmentIndex + 1) % p.waypoints.length];
      const ax = a.nx * CHART_WIDTH;
      const ay = a.ny * CHART_HEIGHT;
      const bx = b.nx * CHART_WIDTH;
      const by = b.ny * CHART_HEIGHT;
      const segLen = Math.max(10, Math.hypot(bx - ax, by - ay));
      p.t += (speed * dt) / segLen;
      if (p.t >= 1) {
        p.t -= 1;
        p.segmentIndex = (p.segmentIndex + 1) % p.waypoints.length;
      }
      const na = p.waypoints[p.segmentIndex];
      const nb = p.waypoints[(p.segmentIndex + 1) % p.waypoints.length];
      p.x = (na.nx + (nb.nx - na.nx) * p.t) * CHART_WIDTH;
      p.y = (na.ny + (nb.ny - na.ny) * p.t) * CHART_HEIGHT;
    }
  }

  private stepVessels(dt: number, demoMode: boolean): void {
    const season = this.currentSeason;
    const windMult = season === 'summer' ? 1.15 : season === 'winter' ? 0.85 : 1.0;

    for (const v of this.vessels) {
      if (v.interceptCooldown > 0) v.interceptCooldown = Math.max(0, v.interceptCooldown - dt);

      const fromId = v.leg === 'to_dest' ? v.originPortId : v.destPortId;
      const toId = v.leg === 'to_dest' ? v.destPortId : v.originPortId;
      const spec = VESSEL_SPECS[v.vesselClass];
      const modeMult = v.mode === 'smuggle' ? 1.24 : 0.94;
      const laneLen = this.getSeaLaneLength(fromId, toId, v.mode);
      const speed = spec.speedPxPerSec * windMult * modeMult;

      // If waiting at origin with no cargo in real gameplay, try loading periodically
      if (!demoMode && v.leg === 'to_dest' && v.progress === 0 && !v.carrying) {
        this.tryLoadVessel(v);
        if (!v.carrying) {
          const pos = this.getPortWorldPos(v.originPortId);
          v.x = pos.dockX;
          v.y = pos.dockY;
          v.statusText = 'Awaiting cargo';
          continue;
        }
      }

      v.progress += (speed * dt) / laneLen;
      const pt = this.getSeaLanePoint(fromId, toId, Math.min(1, v.progress), v.mode);
      v.x = pt.x;
      v.y = pt.y;
      v.angle = Math.atan2(pt.dy, pt.dx);

      // Check Royal Patrol interception on smuggling enumerated goods!
      if (
        !demoMode &&
        v.mode === 'smuggle' &&
        v.carrying &&
        COMMODITIES[v.carrying.commodity].enumerated &&
        v.interceptCooldown <= 0
      ) {
        for (const patrol of this.patrols) {
          const d = Math.hypot(v.x - patrol.x, v.y - patrol.y);
          if (d < patrol.detectRadius) {
            this.handlePatrolInterception(v, patrol);
            break;
          }
        }
      }

      if (v.progress >= 1) {
        v.progress = 0;
        if (v.leg === 'to_dest') {
          if (!demoMode) this.deliverCargo(v);
          v.leg = 'to_origin';
          v.statusText = `Returning to ${this.ports.get(v.originPortId)?.def.name ?? ''}`;
        } else {
          v.leg = 'to_dest';
          if (!demoMode) this.tryLoadVessel(v);
        }
      }
    }
  }

  private tryLoadVessel(v: VesselState): void {
    const origin = this.ports.get(v.originPortId);
    if (!origin) return;
    const cap = VESSEL_SPECS[v.vesselClass].capacity;

    let chosen: CommodityId | null = null;
    if (v.commodity !== 'auto') {
      if (origin.stockpile[v.commodity] > 0) chosen = v.commodity;
    } else {
      // Pick commodity needed by an active contract at destPort, or highest stockpile
      const needed = this.contracts
        .filter((c) => !c.completed && c.destPortId === v.destPortId)
        .flatMap((c) => c.items.filter((i) => i.delivered < i.required).map((i) => i.commodity));
      for (const n of needed) {
        if (origin.stockpile[n] > 0) {
          chosen = n;
          break;
        }
      }
      if (!chosen) {
        let bestAmt = 0;
        for (const c of COMMODITY_ORDER) {
          if (origin.stockpile[c] > bestAmt) {
            bestAmt = origin.stockpile[c];
            chosen = c;
          }
        }
      }
    }

    if (chosen && origin.stockpile[chosen] > 0) {
      const take = Math.min(cap, origin.stockpile[chosen]);
      origin.stockpile[chosen] -= take;
      v.carrying = { commodity: chosen, amount: take };
      v.statusText = `Hauling ${take} ${COMMODITIES[chosen].name}`;
    } else {
      v.carrying = null;
      v.statusText = 'Awaiting cargo';
    }
  }

  private deliverCargo(v: VesselState): void {
    if (!v.carrying) return;
    const dest = this.ports.get(v.destPortId);
    const origin = this.ports.get(v.originPortId);
    if (!dest) return;

    const { commodity, amount } = v.carrying;
    const comm = COMMODITIES[commodity];
    v.carrying = null;

    // Cross-region trade bonus!
    const crossRegionMult = origin && origin.def.region !== dest.def.region ? 1.35 : 1.0;
    let gross = Math.round(amount * comm.baseValue * crossRegionMult);
    let taxNote = '';

    // Navigation Acts: Enumerated goods legally cleared pay 15% Crown customs duty
    if (comm.enumerated && v.mode === 'legal') {
      const duty = Math.round(gross * 0.15);
      gross -= duty;
      taxNote = ` (-£${duty} Duty)`;
    } else if (comm.enumerated && v.mode === 'smuggle') {
      gross = Math.round(gross * 1.15); // Tax-free black market premium
      taxNote = ' (Smuggled!)';
    }

    this.gold += gross;
    this.score += gross;

    const pos = this.getPortWorldPos(dest.def.id);
    this.emit('sfx', 'coin');
    this.emit('mapCallout', {
      x: pos.x,
      y: pos.y - 24,
      text: `+£${gross} (${amount} ${comm.name})${taxNote}`,
      color: '#255c31',
    });

    // Credit active Crown Contracts targeting this port
    for (const contract of this.contracts) {
      if (contract.completed || contract.destPortId !== dest.def.id) continue;
      for (const item of contract.items) {
        if (item.commodity === commodity && item.delivered < item.required) {
          item.delivered = Math.min(item.required, item.delivered + amount);
        }
      }
      if (contract.items.every((i) => i.delivered >= i.required)) {
        this.completeContract(contract);
      }
    }

    this.emit('stateChanged');
  }

  private handlePatrolInterception(v: VesselState, patrol: PatrolState): void {
    const lost = v.carrying;
    v.carrying = null;
    v.interceptCooldown = 9;
    const fine = Math.min(this.gold, 35);
    this.gold -= fine;

    this.emit('sfx', 'horn');
    this.emit('patrolIntercept', { vesselId: v.id, x: v.x, y: v.y });
    this.emit('mapCallout', {
      x: v.x,
      y: v.y - 26,
      text: `SEIZED! -£${fine}`,
      color: '#b52822',
    });
    this.emit('alert', {
      type: 'error',
      text: `${patrol.name} intercepted ${v.name} smuggling ${lost ? COMMODITIES[lost.commodity].name : 'goods'}! Cargo confiscated & £${fine} Navigation Act fine levied.`,
    });
    this.emit('stateChanged');
  }

  private completeContract(contract: CrownContract): void {
    contract.completed = true;
    this.contractsCompleted += 1;
    this.gold += contract.rewardGold;
    this.score += contract.rewardGold * 2;
    this.reputation = Math.min(this.maxReputation, this.reputation + 1);

    this.emit('sfx', 'bell');
    this.emit('alert', {
      type: 'success',
      text: `Crown Contract Fulfilled: "${contract.title}"! Earned £${contract.rewardGold} & +1 Reputation.`,
    });

    if (this.contractsCompleted >= this.contractsTarget) {
      this.screen = 'gameover';
      this.emit(
        'gameOver',
        true,
        `You fulfilled all ${this.contractsTarget} Royal Crown Contracts and mastered colonial regional specialization across the Thirteen Colonies!`
      );
      this.emit('stateChanged');
      return;
    }

    // Replace with a fresh contract
    this.contracts = this.contracts.filter((c) => !c.completed);
    while (this.contracts.length < 2) {
      this.contracts.push(this.generateDynamicContract());
    }
  }

  private checkContractDeadlines(): void {
    const expired: CrownContract[] = [];
    for (const c of this.contracts) {
      if (c.completed) continue;
      if (
        this.year > c.deadlineYear ||
        (this.year === c.deadlineYear && this.seasonIndex > c.deadlineSeasonIndex)
      ) {
        expired.push(c);
      }
    }

    for (const c of expired) {
      this.reputation = Math.max(0, this.reputation - 1);
      this.emit('sfx', 'horn');
      this.emit('alert', {
        type: 'error',
        text: `Contract Expired: "${c.title}" missed its Crown deadline! -1 Reputation.`,
      });
    }

    if (expired.length > 0) {
      this.contracts = this.contracts.filter((c) => !expired.includes(c));
      if (this.reputation <= 0) {
        this.screen = 'gameover';
        this.emit(
          'gameOver',
          false,
          'Your Royal Factor Charter was revoked after too many missed Crown deadlines. Reorganize your regional ports and try again!'
        );
        return;
      }
      while (this.contracts.length < 2) {
        this.contracts.push(this.generateDynamicContract());
      }
    }
  }

  private createInitialContract(idx: number): CrownContract {
    const seq = this.nextContractSeq++;
    if (idx === 0) {
      return {
        id: `contract_${seq}`,
        title: 'Southern Shipyard Timber',
        destPortId: 'charleston',
        items: [{ commodity: 'timber', required: 10, delivered: 0 }],
        rewardGold: 95,
        deadlineYear: 1,
        deadlineSeasonIndex: 3, // End of Winter Yr 1
        completed: false,
      };
    }
    return {
      id: `contract_${seq}`,
      title: 'Boston Winter Grain',
      destPortId: 'boston',
      items: [{ commodity: 'wheat', required: 10, delivered: 0 }],
      rewardGold: 105,
      deadlineYear: 2,
      deadlineSeasonIndex: 0, // Spring Yr 2
      completed: false,
    };
  }

  private generateDynamicContract(): CrownContract {
    const seq = this.nextContractSeq++;
    const templates: Array<{
      title: string;
      destPortId: string;
      items: Array<{ commodity: CommodityId; required: number }>;
      rewardGold: number;
    }> = [
      {
        title: 'Royal Navy Tobacco Export',
        destPortId: 'boston',
        items: [{ commodity: 'tobacco', required: 10, delivered: 0 } as any],
        rewardGold: 135,
      },
      {
        title: 'New York Dye & Grain',
        destPortId: 'new_york',
        items: [
          { commodity: 'indigo', required: 8 },
          { commodity: 'fish', required: 8 },
        ],
        rewardGold: 150,
      },
      {
        title: 'Charleston Iron & Timber',
        destPortId: 'charleston',
        items: [
          { commodity: 'iron', required: 8 },
          { commodity: 'timber', required: 8 },
        ],
        rewardGold: 145,
      },
      {
        title: 'Philadelphia Carolina Rice',
        destPortId: 'philadelphia',
        items: [{ commodity: 'rice', required: 12 }],
        rewardGold: 130,
      },
      {
        title: 'Williamsburg Northern Cod',
        destPortId: 'williamsburg',
        items: [
          { commodity: 'fish', required: 10 },
          { commodity: 'wheat', required: 8 },
        ],
        rewardGold: 140,
      },
    ];

    const tpl = templates[(seq - 3) % templates.length];
    // Give 3 seasons from current time
    let totalSeasons = (this.year - 1) * 4 + this.seasonIndex + 3;
    const deadlineYear = Math.floor(totalSeasons / 4) + 1;
    const deadlineSeasonIndex = totalSeasons % 4;

    return {
      id: `contract_${seq}`,
      title: tpl.title,
      destPortId: tpl.destPortId,
      items: tpl.items.map((i) => ({ commodity: i.commodity, required: i.required, delivered: 0 })),
      rewardGold: tpl.rewardGold,
      deadlineYear,
      deadlineSeasonIndex,
      completed: false,
    };
  }

  public getSnapshot(): GameSnapshot {
    const cur = SEASONS[this.seasonIndex];
    return {
      screen: this.screen,
      score: this.score,
      gold: this.gold,
      reputation: this.reputation,
      maxReputation: this.maxReputation,
      contractsCompleted: this.contractsCompleted,
      contractsTarget: this.contractsTarget,
      year: this.year,
      season: cur.id,
      seasonProgress: Math.min(1, this.seasonElapsed / cur.durationSec),
      speedMultiplier: this.speedMultiplier,
      paused: this.paused,
      portsCount: this.ports.size,
      vesselsCount: this.vessels.length,
      selectedPortId: this.selectedPortId,
      selectedVesselId: this.selectedVesselId,
      lastFailureReason: this.lastFailureReason,
    };
  }
}

import EventEmitter from 'eventemitter3';
import {
  ActivePressureEvent,
  CheckpointState,
  ChurchState,
  FloatingCallout,
  MechanicVanState,
  RouteState,
  ScreenState,
  SimSnapshot,
  WagonState,
  WalkingGroup,
} from './types';
import {
  computeRoutePath,
  EDGE_BY_ID,
  findEdgeBetween,
  formatBoycottDate,
  GARAGE_POS,
  HISTORICAL_MILESTONES,
  MAP_NODES,
  NODE_BY_ID,
  ROAD_EDGES,
  ROUTE_COLORS,
} from './mapData';
import type { SfxName } from './audio';

export interface SimEvents {
  sfx: (name: SfxName, rate?: number) => void;
  callout: (c: FloatingCallout) => void;
  banner: (title: string, desc: string, isAlert: boolean) => void;
  rallyRipple: () => void;
  supplyRipple: () => void;
  snapshot: (snap: SimSnapshot) => void;
}

const WAGON_SPRITES: Array<'wagon_base' | 'wagon_ochre' | 'wagon_burgundy'> = [
  'wagon_base',
  'wagon_ochre',
  'wagon_burgundy',
];

export class BoycottSim extends EventEmitter<SimEvents> {
  screen: ScreenState = 'title';
  day = 1;
  readonly maxDays = 381;
  private dayAccum = 0;
  private readonly secondsPerDay = 0.65;

  coverage = 96;
  momentum = 100;
  fuel = 88;
  tires = 88;
  cash = 120;
  score = 0;
  totalRidersServed = 0;
  private coverageSamples = 0;
  private coverageSum = 0;

  paused = false;
  speedMultiplier = 1;
  maxFleet = 10;

  rallyCooldown = 0;
  supplyCooldown = 0;

  churches: Map<string, ChurchState> = new Map();
  routes: RouteState[] = [];
  wagons: WagonState[] = [];
  checkpoints: CheckpointState[] = [];
  walkers: WalkingGroup[] = [];
  mechanic: MechanicVanState;

  activeEvent: ActivePressureEvent | null = null;
  private triggeredMilestones = new Set<string>();

  private nextId = 1;
  private checkpointSpawnTimer = 14;
  private breakdownCheckTimer = 10;
  private lastMilestoneDay = 0;
  private uiEmitAccum = 0;

  // Deterministic PRNG (Mulberry32) so sim(seconds) is repeatable
  private rngState = 19551205;

  constructor() {
    super();
    this.mechanic = {
      active: false,
      targetWagonId: null,
      x: GARAGE_POS.x,
      y: GARAGE_POS.y,
      angle: 0,
      homeX: GARAGE_POS.x,
      homeY: GARAGE_POS.y,
      returning: false,
      repairProgress: 0,
    };
    this.resetWorld('title');
  }

  private rand(): number {
    let t = (this.rngState += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  resetWorld(initialScreen: ScreenState = 'playing'): void {
    this.rngState = 19551205;
    this.screen = initialScreen;
    this.day = 1;
    this.dayAccum = 0;
    this.coverage = 96;
    this.momentum = 100;
    this.fuel = 88;
    this.tires = 88;
    this.cash = 120;
    this.score = 0;
    this.totalRidersServed = 0;
    this.coverageSamples = 0;
    this.coverageSum = 0;
    this.paused = false;
    this.speedMultiplier = 1;
    this.rallyCooldown = 0;
    this.supplyCooldown = 0;
    this.activeEvent = null;
    this.triggeredMilestones.clear();
    this.nextId = 1;
    this.checkpointSpawnTimer = 13;
    this.breakdownCheckTimer = 11;
    this.lastMilestoneDay = 1;

    this.churches.clear();
    for (const node of MAP_NODES) {
      if (node.kind === 'church') {
        this.churches.set(node.id, {
          nodeId: node.id,
          waitingRiders: 3 + Math.floor(this.rand() * 3),
          maxQueue: 22,
          demandRate: 0.24 + this.rand() * 0.08,
          pulseTimer: this.rand() * 6,
        });
      }
    }

    this.routes = [];
    this.wagons = [];
    this.checkpoints = [];
    this.walkers = [];
    this.mechanic = {
      active: false,
      targetWagonId: null,
      x: GARAGE_POS.x,
      y: GARAGE_POS.y,
      angle: 0,
      homeX: GARAGE_POS.x,
      homeY: GARAGE_POS.y,
      returning: false,
      repairProgress: 0,
    };

    // Seed 4 active starter carpool routes so Montgomery is immediately alive
    this.createRouteInternal('holt', 'downtown', true);
    this.createRouteInternal('dexter', 'capitol_hill', true);
    this.createRouteInternal('first_baptist', 'mill_district', true);
    this.createRouteInternal('st_jude', 'cloverdale', true);

    this.emitSnapshot();
  }

  start(): void {
    if (this.screen !== 'playing') {
      this.resetWorld('playing');
      this.emit('sfx', 'day_chime');
      this.emit(
        'banner',
        'Day 1 — Montgomery Bus Boycott Begins!',
        'Pin routes from glowing Church Hubs to Workplaces. Keep daily rider coverage at 90% or higher!',
        false,
      );
    }
  }

  restart(): void {
    this.resetWorld('playing');
    this.emit('sfx', 'day_chime');
    this.emit(
      'banner',
      'New Dispatch Board Ready',
      'Coordinate volunteer station wagons across Montgomery for 381 consecutive days!',
      false,
    );
  }

  togglePause(): boolean {
    if (this.screen !== 'playing') return false;
    this.paused = !this.paused;
    this.emit('sfx', 'pin_click');
    this.emitSnapshot();
    return this.paused;
  }

  setPaused(p: boolean): void {
    this.paused = p;
    this.emitSnapshot();
  }

  toggleSpeed(): number {
    this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
    this.emit('sfx', 'pin_click', this.speedMultiplier === 2 ? 1.15 : 0.95);
    this.emitSnapshot();
    return this.speedMultiplier;
  }

  private getBlockedEdges(): Set<string> {
    return new Set(this.checkpoints.map((c) => c.edgeId));
  }

  private createRouteInternal(churchId: string, workplaceId: string, freeStarter = false): RouteState | null {
    const existing = this.routes.find(
      (r) => r.churchId === churchId && r.workplaceId === workplaceId,
    );
    if (existing) {
      // If route already exists, try adding another wagon to boost capacity
      if (this.wagons.length < this.maxFleet) {
        const cost = freeStarter ? 0 : Math.round(35 * this.getCostMultiplier());
        if (this.cash >= cost) {
          this.cash -= cost;
          this.spawnWagonOnRoute(existing);
          this.emit('sfx', 'dispatch');
          const cNode = NODE_BY_ID[churchId];
          this.emitCallout(cNode.x, cNode.y - 34, '+1 WAGON ADDED', '#2e6f56');
          this.emitSnapshot();
          return existing;
        }
      }
      // Otherwise toggle backroads as a helpful action
      this.toggleRouteBackroads(existing.id);
      return existing;
    }

    const color = ROUTE_COLORS[this.routes.length % ROUTE_COLORS.length];
    const pathNodes = computeRoutePath(churchId, workplaceId, false, this.getBlockedEdges());
    const route: RouteState = {
      id: `route_${this.nextId++}`,
      churchId,
      workplaceId,
      useBackroads: false,
      color,
      pathNodes,
      wagonIds: [],
    };
    this.routes.push(route);

    if (freeStarter || this.wagons.length < this.maxFleet) {
      const cost = freeStarter ? 0 : Math.round(30 * this.getCostMultiplier());
      if (freeStarter || this.cash >= cost) {
        if (!freeStarter) this.cash -= cost;
        this.spawnWagonOnRoute(route);
      } else {
        // Reassign a wagon from a route with 2+ wagons if player is out of cash
        const donor = this.routes.find((r) => r.id !== route.id && r.wagonIds.length > 1);
        if (donor) {
          const movedId = donor.wagonIds.pop()!;
          const w = this.wagons.find((wg) => wg.id === movedId);
          if (w) {
            w.routeId = route.id;
            w.segmentIndex = 0;
            w.segmentT = 0;
            w.status = 'to_workplace';
            route.wagonIds.push(w.id);
          }
        } else {
          // Allow free dispatch if fewer than 6 routes so player can always cover all 6 churches
          if (this.routes.length <= 6) {
            this.spawnWagonOnRoute(route);
          }
        }
      }
    } else {
      // Fleet full: reassign from a multi-wagon route
      const donor = this.routes.find((r) => r.id !== route.id && r.wagonIds.length > 1);
      if (donor) {
        const movedId = donor.wagonIds.pop()!;
        const w = this.wagons.find((wg) => wg.id === movedId);
        if (w) {
          w.routeId = route.id;
          w.segmentIndex = 0;
          w.segmentT = 0;
          w.status = 'to_workplace';
          route.wagonIds.push(w.id);
        }
      }
    }

    if (!freeStarter) {
      this.emit('sfx', 'dispatch');
      const cNode = NODE_BY_ID[churchId];
      const wNode = NODE_BY_ID[workplaceId];
      this.emitCallout(
        (cNode.x + wNode.x) * 0.5,
        (cNode.y + wNode.y) * 0.5 - 20,
        'ROUTE PINNED!',
        '#1d3557',
      );
      this.emitSnapshot();
    }
    return route;
  }

  pinRoute(churchId: string, workplaceId: string): boolean {
    if (this.screen !== 'playing') return false;
    const cNode = NODE_BY_ID[churchId];
    const wNode = NODE_BY_ID[workplaceId];
    if (!cNode || !wNode || cNode.kind !== 'church' || wNode.kind !== 'workplace') {
      return false;
    }
    this.createRouteInternal(churchId, workplaceId, false);
    return true;
  }

  private spawnWagonOnRoute(route: RouteState): WagonState {
    const startNode = NODE_BY_ID[route.churchId];
    const nextNode = NODE_BY_ID[route.pathNodes[1] ?? route.workplaceId];
    const spriteKey = WAGON_SPRITES[this.wagons.length % WAGON_SPRITES.length];
    const w: WagonState = {
      id: `wagon_${this.nextId++}`,
      routeId: route.id,
      spriteKey,
      status: 'to_workplace',
      passengers: 5,
      capacity: 7,
      segmentIndex: 0,
      segmentT: (route.wagonIds.length * 0.35) % 0.7,
      x: startNode.x,
      y: startNode.y,
      angle: Math.atan2(nextNode.y - startNode.y, nextNode.x - startNode.x),
      delayTimer: 0,
      breakdownTimer: 0,
      ridersWalked: false,
    };
    this.wagons.push(w);
    route.wagonIds.push(w.id);
    return w;
  }

  recruitWagon(): boolean {
    if (this.screen !== 'playing') return false;
    const cost = Math.round(40 * this.getCostMultiplier());
    if (this.wagons.length >= this.maxFleet || this.cash < cost) {
      this.emit('sfx', 'alert', 0.85);
      return false;
    }
    // Find busiest church without enough wagons
    let busiestChurch: ChurchState | null = null;
    for (const c of this.churches.values()) {
      if (!busiestChurch || c.waitingRiders > busiestChurch.waitingRiders) {
        busiestChurch = c;
      }
    }
    let targetRoute = this.routes.find((r) => r.churchId === busiestChurch?.nodeId);
    if (!targetRoute && busiestChurch) {
      // Auto-pin to nearest workplace
      const workplaces = MAP_NODES.filter((n) => n.kind === 'workplace');
      const cNode = NODE_BY_ID[busiestChurch.nodeId];
      workplaces.sort(
        (a, b) => Math.hypot(a.x - cNode.x, a.y - cNode.y) - Math.hypot(b.x - cNode.x, b.y - cNode.y),
      );
      this.cash -= cost;
      targetRoute = this.createRouteInternal(busiestChurch.nodeId, workplaces[0].id, true) ?? undefined;
      if (targetRoute) {
        this.emit('sfx', 'dispatch');
        this.emitCallout(cNode.x, cNode.y - 36, 'NEW VOLUNTEER WAGON!', '#2e6f56');
        this.emitSnapshot();
        return true;
      }
      return false;
    }
    if (!targetRoute) targetRoute = this.routes[0];
    if (!targetRoute) return false;

    this.cash -= cost;
    this.spawnWagonOnRoute(targetRoute);
    this.emit('sfx', 'dispatch');
    const cNode = NODE_BY_ID[targetRoute.churchId];
    this.emitCallout(cNode.x, cNode.y - 36, '+1 VOLUNTEER WAGON', '#2e6f56');
    this.emitSnapshot();
    return true;
  }

  toggleRouteBackroads(routeId: string): boolean {
    const route = this.routes.find((r) => r.id === routeId);
    if (!route) return false;
    route.useBackroads = !route.useBackroads;
    route.pathNodes = computeRoutePath(
      route.churchId,
      route.workplaceId,
      route.useBackroads,
      this.getBlockedEdges(),
    );
    // Reset wagon segment indices safely to match new path length
    for (const wid of route.wagonIds) {
      const w = this.wagons.find((wg) => wg.id === wid);
      if (w) {
        w.segmentIndex = Math.min(w.segmentIndex, Math.max(0, route.pathNodes.length - 2));
        w.segmentT = 0;
        if (w.status === 'delayed') {
          w.status = 'to_workplace';
          w.delayTimer = 0;
        }
      }
    }
    this.emit('sfx', 'pin_click', route.useBackroads ? 1.15 : 0.92);
    const midIdx = Math.floor(route.pathNodes.length / 2);
    const midNode = NODE_BY_ID[route.pathNodes[midIdx]];
    this.emitCallout(
      midNode.x,
      midNode.y - 24,
      route.useBackroads ? 'BACKROADS DETOUR!' : 'MAIN AVENUE',
      route.useBackroads ? '#2e6f56' : '#1d3557',
    );
    this.emitSnapshot();
    return true;
  }

  scrambleAroundCheckpoint(checkpointId: string): boolean {
    const cp = this.checkpoints.find((c) => c.id === checkpointId);
    if (!cp) return false;

    const blocked = this.getBlockedEdges();
    let rerouted = 0;
    for (const route of this.routes) {
      if (this.routeUsesEdge(route, cp.edgeId)) {
        route.useBackroads = true;
        route.pathNodes = computeRoutePath(route.churchId, route.workplaceId, true, blocked);
        for (const wid of route.wagonIds) {
          const w = this.wagons.find((wg) => wg.id === wid);
          if (w) {
            w.segmentIndex = 0;
            w.segmentT = 0;
            if (w.status === 'delayed') {
              w.status = 'to_workplace';
              w.delayTimer = 0;
            }
          }
        }
        rerouted++;
      }
    }

    // Even if no route currently crossed it, mark checkpoint bypassed visually by shortening its timer
    cp.timeLeft = Math.min(cp.timeLeft, 3.5);
    this.emit('sfx', 'pin_click', 1.2);
    this.emitCallout(
      cp.x,
      cp.y - 28,
      rerouted > 0 ? `SCRAMBLED ${rerouted} ROUTE${rerouted > 1 ? 'S' : ''}!` : 'BACKROADS MARKED!',
      '#2e6f56',
    );
    this.emitSnapshot();
    return true;
  }

  private routeUsesEdge(route: RouteState, edgeId: string): boolean {
    for (let i = 0; i < route.pathNodes.length - 1; i++) {
      const e = findEdgeBetween(route.pathNodes[i], route.pathNodes[i + 1]);
      if (e && e.id === edgeId) return true;
    }
    return false;
  }

  deployMechanic(targetWagonId?: string): boolean {
    if (this.screen !== 'playing') return false;
    if (this.mechanic.active && !this.mechanic.returning) return false;

    const broken = targetWagonId
      ? this.wagons.find((w) => w.id === targetWagonId && w.status === 'broken')
      : this.wagons.find((w) => w.status === 'broken');

    if (!broken) {
      this.emitCallout(GARAGE_POS.x, GARAGE_POS.y - 26, 'NO BREAKDOWNS', '#5a4a3a');
      return false;
    }

    const cost = Math.round(20 * this.getCostMultiplier());
    if (this.cash < cost) {
      // If low on cash, let riders walk to nearest church hub automatically!
      this.walkRidersFromWagon(broken.id);
      return false;
    }

    this.cash -= cost;
    this.mechanic.active = true;
    this.mechanic.returning = false;
    this.mechanic.targetWagonId = broken.id;
    this.mechanic.repairProgress = 0;
    this.emit('sfx', 'dispatch', 1.1);
    this.emitCallout(this.mechanic.x, this.mechanic.y - 26, 'MECHANIC VAN EN ROUTE!', '#b83b2d');
    this.emitSnapshot();
    return true;
  }

  walkRidersFromWagon(wagonId: string): boolean {
    const w = this.wagons.find((wg) => wg.id === wagonId && wg.status === 'broken');
    if (!w || w.ridersWalked) return false;

    // Find nearest church hub
    let nearestId = 'holt';
    let bestD = Infinity;
    for (const node of MAP_NODES) {
      if (node.kind !== 'church') continue;
      const d = Math.hypot(node.x - w.x, node.y - w.y);
      if (d < bestD) {
        bestD = d;
        nearestId = node.id;
      }
    }
    const target = NODE_BY_ID[nearestId];
    w.ridersWalked = true;
    const count = Math.max(2, w.passengers);
    w.passengers = 0;

    this.walkers.push({
      id: `walk_${this.nextId++}`,
      x: w.x,
      y: w.y,
      targetNodeId: nearestId,
      targetX: target.x,
      targetY: target.y,
      count,
    });
    this.emit('sfx', 'pin_click', 1.05);
    this.emitCallout(w.x, w.y - 24, `RIDERS WALKING TO ${target.shortName.toUpperCase()}`, '#d9822b');
    return true;
  }

  triggerSundayRally(): boolean {
    if (this.screen !== 'playing' || this.rallyCooldown > 0) return false;
    const raised = 75 + Math.floor(this.rand() * 20);
    this.cash += raised;
    this.momentum = Math.min(100, this.momentum + 14);
    this.coverage = Math.min(100, this.coverage + 2.5);
    this.rallyCooldown = 22;

    this.emit('sfx', 'rally');
    this.emit('rallyRipple');
    this.emit(
      'banner',
      'Sunday Church Rally!',
      `Local parishioners contributed $${raised} in emergency carpool funds & boosted community morale!`,
      false,
    );
    this.emitSnapshot();
    return true;
  }

  triggerMidnightSupply(): boolean {
    if (this.screen !== 'playing' || this.supplyCooldown > 0) return false;
    const cost = Math.round(25 * this.getCostMultiplier());
    if (this.cash < cost) {
      this.emit('sfx', 'alert', 0.85);
      this.emitCallout(GARAGE_POS.x, GARAGE_POS.y - 26, `NEED $${cost} CASH`, '#b83b2d');
      return false;
    }
    this.cash -= cost;
    this.fuel = Math.min(100, this.fuel + 46);
    this.tires = Math.min(100, this.tires + 46);
    this.supplyCooldown = 16;

    this.emit('sfx', 'supply');
    this.emit('supplyRipple');
    this.emit(
      'banner',
      'Midnight Church Supply Run Complete!',
      'Fuel barrels and spare tires distributed across Montgomery dispatch stations.',
      false,
    );
    this.emitSnapshot();
    return true;
  }

  private getDemandMultiplier(): number {
    const progressScale = 1 + (this.day / this.maxDays) * 0.45;
    return progressScale * (this.activeEvent?.demandMultiplier ?? 1);
  }

  private getCostMultiplier(): number {
    return this.activeEvent?.costMultiplier ?? 1;
  }

  private getBreakdownMultiplier(): number {
    const tirePenalty = this.tires < 30 ? 2.1 : this.tires < 55 ? 1.35 : 1.0;
    return tirePenalty * (this.activeEvent?.breakdownMultiplier ?? 1);
  }

  step(rawDt: number): void {
    const clamped = Math.min(0.1, Math.max(0, rawDt));
    if (this.screen === 'title') {
      // Keep wagons gently rolling in the background on the title screen for a live world!
      this.stepWagonsVisualOnly(clamped * 0.75);
      return;
    }
    if (this.screen !== 'playing' || this.paused) return;

    const dt = clamped * this.speedMultiplier;

    // 1. Advance 381-day boycott timeline
    this.dayAccum += dt;
    while (this.dayAccum >= this.secondsPerDay && this.day < this.maxDays) {
      this.dayAccum -= this.secondsPerDay;
      this.day += 1;
      this.onDayAdvanced();
      if (this.day >= this.maxDays) {
        this.screen = 'victory';
        this.emit('sfx', 'victory');
        this.emitSnapshot();
        return;
      }
    }

    // 2. Cooldowns & active pressure event
    if (this.rallyCooldown > 0) this.rallyCooldown = Math.max(0, this.rallyCooldown - dt);
    if (this.supplyCooldown > 0) this.supplyCooldown = Math.max(0, this.supplyCooldown - dt);
    if (this.activeEvent) {
      this.activeEvent.timeLeft -= dt;
      if (this.activeEvent.timeLeft <= 0) {
        this.activeEvent = null;
      }
    }

    // 3. Rider demand at church pickup hubs
    const demandMult = this.getDemandMultiplier();
    let totalWaiting = 0;
    let totalMax = 0;
    for (const church of this.churches.values()) {
      church.pulseTimer += dt;
      const servedByRoutes = this.routes.filter((r) => r.churchId === church.nodeId).length;
      // Unserved hubs still gather riders, encouraging players to connect all 6 hubs
      const rate = church.demandRate * demandMult * (servedByRoutes === 0 ? 0.65 : 1.0);
      church.waitingRiders = Math.min(church.maxQueue, church.waitingRiders + rate * dt);
      totalWaiting += church.waitingRiders;
      totalMax += church.maxQueue;
    }

    // 4. Spawn Patrol Checkpoints periodically on Main Avenues
    this.checkpointSpawnTimer -= dt;
    if (this.checkpointSpawnTimer <= 0 && this.checkpoints.length < 2) {
      this.spawnCheckpoint();
      this.checkpointSpawnTimer = Math.max(11, 20 - (this.day / this.maxDays) * 7);
    }
    for (let i = this.checkpoints.length - 1; i >= 0; i--) {
      this.checkpoints[i].timeLeft -= dt;
      if (this.checkpoints[i].timeLeft <= 0) {
        this.checkpoints.splice(i, 1);
      }
    }

    // 5. Occasional wagon breakdowns
    this.breakdownCheckTimer -= dt;
    if (this.breakdownCheckTimer <= 0) {
      this.breakdownCheckTimer = Math.max(7, 15 / this.getBreakdownMultiplier());
      const candidates = this.wagons.filter((w) => w.status === 'to_workplace' || w.status === 'to_church');
      const brokenCount = this.wagons.filter((w) => w.status === 'broken').length;
      if (candidates.length > 1 && brokenCount < 2 && this.rand() < 0.55) {
        const picked = candidates[Math.floor(this.rand() * candidates.length)];
        picked.status = 'broken';
        picked.breakdownTimer = 0;
        picked.ridersWalked = false;
        this.emit('sfx', 'alert');
        this.emitCallout(picked.x, picked.y - 26, 'BREAKDOWN! SEND MECHANIC', '#b83b2d');
      }
    }

    // 6. Move wagons along routes
    this.stepWagons(dt);

    // 7. Move Mobile Mechanic Van
    this.stepMechanic(dt);

    // 8. Move walking riders back to nearest church hub
    this.stepWalkers(dt);

    // 9. Update Coverage & Boycott Momentum
    const queueRatio = totalWaiting / Math.max(1, totalMax);
    const brokenPenalty = this.wagons.filter((w) => w.status === 'broken').length * 3.5;
    const fuelPenalty = this.fuel < 15 ? 7 : 0;
    const targetCoverage = Math.max(
      45,
      Math.min(100, 102 - queueRatio * 42 - brokenPenalty - fuelPenalty),
    );
    this.coverage += (targetCoverage - this.coverage) * Math.min(1, dt * 0.9);
    this.coverageSamples++;
    this.coverageSum += this.coverage;

    if (this.coverage >= 90) {
      this.momentum = Math.min(100, this.momentum + dt * 1.4);
    } else {
      const shortfall = 90 - this.coverage;
      this.momentum = Math.max(0, this.momentum - (1.2 + shortfall * 0.28) * dt);
      if (this.momentum <= 0) {
        this.screen = 'gameover';
        this.emit('sfx', 'alert', 0.75);
        this.emitSnapshot();
        return;
      }
    }

    // 10. Emit throttled UI snapshots (~12 Hz)
    this.uiEmitAccum += clamped;
    if (this.uiEmitAccum >= 0.08) {
      this.uiEmitAccum = 0;
      this.emitSnapshot();
    }
  }

  private onDayAdvanced(): void {
    // Gentle daily community pledges & resource upkeep
    if (this.day % 5 === 0) {
      this.cash += 8;
    }
    if (this.day - this.lastMilestoneDay >= 50) {
      this.lastMilestoneDay = this.day;
      this.emit('sfx', 'day_chime');
    }

    // Check historical milestones
    for (const m of HISTORICAL_MILESTONES) {
      if (this.day >= m.day && !this.triggeredMilestones.has(m.id)) {
        this.triggeredMilestones.add(m.id);
        this.activeEvent = {
          id: m.id,
          title: m.title,
          description: m.description,
          timeLeft: m.duration,
          demandMultiplier: m.demandMultiplier,
          costMultiplier: m.costMultiplier,
          breakdownMultiplier: m.breakdownMultiplier,
        };
        this.emit('sfx', m.isAlert ? 'alert' : 'day_chime');
        this.emit('banner', m.title, m.description, m.isAlert);
      }
    }
  }

  private spawnCheckpoint(): void {
    // Pick a main avenue edge currently used by at least one non-backroad route
    const usedMainEdges = new Set<string>();
    for (const r of this.routes) {
      for (let i = 0; i < r.pathNodes.length - 1; i++) {
        const e = findEdgeBetween(r.pathNodes[i], r.pathNodes[i + 1]);
        if (e && e.kind === 'main') usedMainEdges.add(e.id);
      }
    }
    const pool = usedMainEdges.size > 0
      ? Array.from(usedMainEdges)
      : ROAD_EDGES.filter((e) => e.kind === 'main').map((e) => e.id);

    const existingEdges = new Set(this.checkpoints.map((c) => c.edgeId));
    const available = pool.filter((id) => !existingEdges.has(id));
    if (available.length === 0) return;

    const edgeId = available[Math.floor(this.rand() * available.length)];
    const edge = EDGE_BY_ID[edgeId];
    const a = NODE_BY_ID[edge.from];
    const b = NODE_BY_ID[edge.to];
    const cp: CheckpointState = {
      id: `cp_${this.nextId++}`,
      edgeId,
      x: (a.x + b.x) * 0.5,
      y: (a.y + b.y) * 0.5,
      timeLeft: 26,
      finesIssued: 0,
    };
    this.checkpoints.push(cp);
    this.emit('sfx', 'alert', 1.05);
    this.emitCallout(cp.x, cp.y - 28, 'PATROL CHECKPOINT! CLICK TO REROUTE', '#b83b2d');
  }

  private stepWagonsVisualOnly(dt: number): void {
    for (const w of this.wagons) {
      const route = this.routes.find((r) => r.id === w.routeId);
      if (!route || route.pathNodes.length < 2) continue;
      this.advanceWagonAlongPath(w, route, dt, 105, false);
    }
  }

  private stepWagons(dt: number): void {
    const fuelFactor = this.fuel <= 2 ? 0.45 : this.fuel < 20 ? 0.72 : 1.0;
    const baseSpeed = 132 * fuelFactor;

    for (const w of this.wagons) {
      const route = this.routes.find((r) => r.id === w.routeId);
      if (!route || route.pathNodes.length < 2) continue;

      if (w.status === 'broken') {
        w.breakdownTimer += dt;
        // Auto-walk riders after 8s if player hasn't clicked
        if (w.breakdownTimer > 8 && !w.ridersWalked) {
          this.walkRidersFromWagon(w.id);
        }
        continue;
      }

      if (w.status === 'delayed') {
        w.delayTimer -= dt;
        if (w.delayTimer <= 0) {
          w.status = 'to_workplace';
        }
        continue;
      }

      // Gentle fuel & tire wear
      this.fuel = Math.max(0, this.fuel - 0.14 * dt);
      this.tires = Math.max(0, this.tires - 0.11 * dt);

      const speed = route.useBackroads ? baseSpeed * 0.88 : baseSpeed;
      this.advanceWagonAlongPath(w, route, dt, speed, true);
    }
  }

  private advanceWagonAlongPath(
    w: WagonState,
    route: RouteState,
    dt: number,
    speed: number,
    gameplay: boolean,
  ): void {
    const forward = w.status === 'to_workplace';
    const nodes = forward ? route.pathNodes : [...route.pathNodes].reverse();
    const maxSeg = nodes.length - 2;
    if (w.segmentIndex > maxSeg) w.segmentIndex = maxSeg;

    const fromNode = NODE_BY_ID[nodes[w.segmentIndex]];
    const toNode = NODE_BY_ID[nodes[w.segmentIndex + 1]];
    const segLen = Math.max(1, Math.hypot(toNode.x - fromNode.x, toNode.y - fromNode.y));

    const prevT = w.segmentT;
    w.segmentT += (speed * dt) / segLen;

    // Check patrol checkpoint collision near midpoint of edge
    if (gameplay && prevT < 0.5 && w.segmentT >= 0.5) {
      const edge = findEdgeBetween(fromNode.id, toNode.id);
      if (edge) {
        const cp = this.checkpoints.find((c) => c.edgeId === edge.id);
        if (cp) {
          w.status = 'delayed';
          w.delayTimer = 3.2;
          cp.finesIssued++;
          const fine = 8;
          this.cash = Math.max(0, this.cash - fine);
          this.emit('sfx', 'alert', 0.95);
          this.emitCallout(cp.x, cp.y - 24, `DELAYED! -$${fine} FINE`, '#b83b2d');
        }
      }
    }

    if (w.segmentT >= 1) {
      w.segmentT -= 1;
      w.segmentIndex += 1;

      if (w.segmentIndex >= nodes.length - 1) {
        w.segmentIndex = 0;
        w.segmentT = 0;

        if (forward) {
          // Arrived at Workplace — drop off riders!
          if (gameplay && w.passengers > 0) {
            const delivered = w.passengers;
            this.totalRidersServed += delivered * 18; // scaled to represent 40,000 daily riders
            this.score += delivered * 10;
            this.cash += 3;
            this.coverage = Math.min(100, this.coverage + 0.65);
            this.emit('sfx', 'dropoff');
            this.emitCallout(toNode.x, toNode.y - 34, `+${delivered * 18} RIDERS`, '#2e6f56');
          }
          w.passengers = 0;
          w.status = 'to_church';
        } else {
          // Returned to Church Hub — pick up waiting riders!
          const church = this.churches.get(route.churchId);
          if (church && gameplay) {
            const take = Math.min(w.capacity, Math.ceil(church.waitingRiders));
            church.waitingRiders = Math.max(0, church.waitingRiders - take);
            w.passengers = Math.max(2, take);
          } else {
            w.passengers = 5;
          }
          w.status = 'to_workplace';
        }
      }
    }

    const curNodes = w.status === 'to_workplace' ? route.pathNodes : [...route.pathNodes].reverse();
    const sIdx = Math.min(w.segmentIndex, curNodes.length - 2);
    const a = NODE_BY_ID[curNodes[sIdx]];
    const b = NODE_BY_ID[curNodes[sIdx + 1]];
    w.x = a.x + (b.x - a.x) * w.segmentT;
    w.y = a.y + (b.y - a.y) * w.segmentT;
    w.angle = Math.atan2(b.y - a.y, b.x - a.x);
  }

  private stepMechanic(dt: number): void {
    const m = this.mechanic;
    if (!m.active) return;

    const speed = 240;
    if (!m.returning && m.targetWagonId) {
      const target = this.wagons.find((w) => w.id === m.targetWagonId);
      if (!target || target.status !== 'broken') {
        m.returning = true;
        m.targetWagonId = null;
        return;
      }
      const dx = target.x - m.x;
      const dy = target.y - m.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 14) {
        m.angle = Math.atan2(dy, dx);
        m.x += (dx / dist) * speed * dt;
        m.y += (dy / dist) * speed * dt;
      } else {
        m.repairProgress += dt;
        if (m.repairProgress >= 1.1) {
          target.status = 'to_workplace';
          target.breakdownTimer = 0;
          target.ridersWalked = false;
          this.tires = Math.min(100, this.tires + 6);
          this.emit('sfx', 'repair');
          this.emitCallout(target.x, target.y - 28, 'REPAIRED ON SITE!', '#2e6f56');
          m.returning = true;
          m.targetWagonId = null;
          this.emitSnapshot();
        }
      }
    } else {
      const dx = m.homeX - m.x;
      const dy = m.homeY - m.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 10) {
        m.angle = Math.atan2(dy, dx);
        m.x += (dx / dist) * speed * dt;
        m.y += (dy / dist) * speed * dt;
      } else {
        m.x = m.homeX;
        m.y = m.homeY;
        m.active = false;
        m.returning = false;
      }
    }
  }

  private stepWalkers(dt: number): void {
    const walkSpeed = 58;
    for (let i = this.walkers.length - 1; i >= 0; i--) {
      const g = this.walkers[i];
      const dx = g.targetX - g.x;
      const dy = g.targetY - g.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 16) {
        const church = this.churches.get(g.targetNodeId);
        if (church) {
          church.waitingRiders = Math.min(church.maxQueue, church.waitingRiders + g.count * 0.5);
        }
        this.coverage = Math.min(100, this.coverage + 0.8);
        this.walkers.splice(i, 1);
      } else {
        g.x += (dx / dist) * walkSpeed * dt;
        g.y += (dy / dist) * walkSpeed * dt;
      }
    }
  }

  private emitCallout(x: number, y: number, text: string, color: string): void {
    this.emit('callout', { id: this.nextId++, x, y, text, color });
  }

  getSnapshot(): SimSnapshot {
    const avgCoverage =
      this.coverageSamples > 0 ? Math.round(this.coverageSum / this.coverageSamples) : Math.round(this.coverage);
    return {
      screen: this.screen,
      day: this.day,
      maxDays: this.maxDays,
      dateLabel: formatBoycottDate(this.day),
      coverage: Math.round(this.coverage),
      momentum: Math.round(this.momentum),
      fuel: Math.round(this.fuel),
      tires: Math.round(this.tires),
      cash: Math.round(this.cash),
      score: Math.round(this.score),
      totalRidersServed: Math.round(this.totalRidersServed),
      avgCoverage,
      fleetCount: this.wagons.length,
      maxFleet: this.maxFleet,
      paused: this.paused,
      speedMultiplier: this.speedMultiplier,
      rallyCooldown: Math.ceil(this.rallyCooldown),
      supplyCooldown: Math.ceil(this.supplyCooldown),
      mechanicBusy: this.mechanic.active && !this.mechanic.returning,
      brokenCount: this.wagons.filter((w) => w.status === 'broken').length,
      checkpointCount: this.checkpoints.length,
      activeEvent: this.activeEvent ? { ...this.activeEvent } : null,
    };
  }

  emitSnapshot(): void {
    this.emit('snapshot', this.getSnapshot());
  }
}

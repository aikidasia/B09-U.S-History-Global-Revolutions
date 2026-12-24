import EventEmitter from 'eventemitter3';
import {
  HUB_DEFINITIONS,
  RAIL_EDGE_DEFINITIONS,
  HISTORICAL_EVENTS,
  MONTH_NAMES,
} from '../data/mapData';
import {
  DispatchType,
  GameStateSnapshot,
  HubId,
  HubState,
  RailEdgeState,
  RepairCrewUnit,
  Season,
  TrainUnit,
} from '../types';

export interface SimEvents {
  state_changed: (snapshot: GameStateSnapshot) => void;
  train_dispatched: (train: TrainUnit) => void;
  train_arrived: (data: { train: TrainUnit; captured: boolean; hubId: HubId; delta: number }) => void;
  cargo_lost: (data: { edgeId: string; hubId: HubId }) => void;
  rail_sabotaged: (edge: RailEdgeState) => void;
  rail_repaired: (edge: RailEdgeState) => void;
  bridge_flooded: (edge: RailEdgeState) => void;
  hub_captured: (hub: HubState) => void;
  turning_point: (data: { hub: HubState; title: string; body: string }) => void;
  historical_dispatch: (data: { title: string; text: string }) => void;
  telegraph_sent: (data: { type: DispatchType; message: string }) => void;
  blockade_changed: (hub: HubState) => void;
  coal_shortage: (active: boolean) => void;
  game_over: (snapshot: GameStateSnapshot) => void;
}

const SECONDS_PER_MONTH = 4.6;
const MAX_MONTHS = 48; // Apr 1861 (0) -> Apr 1865 (48)

export class LogisticsSim extends EventEmitter<SimEvents> {
  public screen: 'title' | 'playing' | 'gameover' = 'title';
  public outcome: 'none' | 'victory' | 'defeat' = 'none';
  public outcomeReason = '';
  public speed: 0 | 1 | 2 = 1;
  public score = 0;

  public hubs: Map<HubId, HubState> = new Map();
  public edges: Map<string, RailEdgeState> = new Map();
  public trains: TrainUnit[] = [];
  public repairCrews: RepairCrewUnit[] = [];

  public selectedHub: HubId | null = null;
  public coal = 85;
  public coalShortage = false;
  public priorityRailTimer = 0;
  public maxSquadrons = 2;

  public monthElapsed = 0;
  public monthIndex = 0;
  public trainsDelivered = 0;
  public railsRepaired = 0;

  public cooldowns: Record<DispatchType, number> = {
    boost_readiness: 0,
    priority_coal: 0,
    coordinate_offensive: 0,
  };
  public readonly maxCooldowns: Record<DispatchType, number> = {
    boost_readiness: 9,
    priority_coal: 12,
    coordinate_offensive: 15,
  };

  private nextUnitId = 1;
  private raidTimer = 11;
  private floodTimer = 6.5;
  private triggeredEvents: Set<number> = new Set();
  private rngState = 18610412;

  constructor() {
    super();
    this.reset(false);
  }

  private rand(): number {
    // Deterministic LCG for reproducible playtest simulations
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 0xffffffff;
  }

  public reset(startPlaying = false): void {
    this.screen = startPlaying ? 'playing' : 'title';
    this.outcome = 'none';
    this.outcomeReason = '';
    this.speed = 1;
    this.score = 0;
    this.coal = 85;
    this.coalShortage = false;
    this.priorityRailTimer = 0;
    this.maxSquadrons = 2;
    this.monthElapsed = 0;
    this.monthIndex = 0;
    this.trainsDelivered = 0;
    this.railsRepaired = 0;
    this.selectedHub = null;
    this.trains = [];
    this.repairCrews = [];
    this.nextUnitId = 1;
    this.raidTimer = 11;
    this.floodTimer = 6.5;
    this.triggeredEvents.clear();
    this.rngState = 18610412;

    this.cooldowns = {
      boost_readiness: 0,
      priority_coal: 0,
      coordinate_offensive: 0,
    };

    this.hubs.clear();
    for (const def of HUB_DEFINITIONS) {
      this.hubs.set(def.id, {
        ...def,
        faction: def.initialFaction,
        supply: def.initialSupply,
        blockaded: def.id === 'new_orleans' || def.id === 'charleston',
        raidWarningTimer: 0,
        highlightTimer: 0,
      });
    }

    this.edges.clear();
    for (const def of RAIL_EDGE_DEFINITIONS) {
      this.edges.set(def.id, {
        ...def,
        sabotaged: false,
        floodedTimer: 0,
        repairProgress: 0,
        beingRepaired: false,
      });
    }

    // Trigger April 1861 opening dispatch
    this.triggeredEvents.add(0);
    if (startPlaying) {
      this.emit('historical_dispatch', {
        title: HISTORICAL_EVENTS[0].title,
        text: HISTORICAL_EVENTS[0].text,
      });
    }
    this.emit('state_changed', this.getSnapshot());
  }

  public startGame(): void {
    if (this.screen !== 'playing') {
      this.reset(true);
    }
  }

  public setSpeed(speed: 0 | 1 | 2): void {
    this.speed = speed;
    this.emit('state_changed', this.getSnapshot());
  }

  public getSeason(monthIdx = this.monthIndex): Season {
    // monthIdx 0 = Apr (index 3)
    const calMonth = (3 + monthIdx) % 12; // 0=Jan..11=Dec
    if (calMonth >= 2 && calMonth <= 4) return 'spring';
    if (calMonth >= 5 && calMonth <= 7) return 'summer';
    if (calMonth >= 8 && calMonth <= 10) return 'autumn';
    return 'winter';
  }

  public getDateLabel(monthIdx = this.monthIndex): string {
    const totalMonths = 3 + monthIdx;
    const year = 1861 + Math.floor(totalMonths / 12);
    const calMonth = totalMonths % 12;
    return `${MONTH_NAMES[calMonth]} ${year}`;
  }

  public getActiveBlockades(): number {
    let count = 0;
    for (const h of this.hubs.values()) {
      if (h.isPort && (h.blockaded || h.faction === 'union')) {
        count++;
      }
    }
    return count;
  }

  public getCsaReinforceRate(): number {
    let rate = 1.0;
    const vicksburg = this.hubs.get('vicksburg');
    const atlanta = this.hubs.get('atlanta');
    // Strategic turning points cut opposing reinforcement speed by 50% each
    if (vicksburg && vicksburg.faction === 'union') rate *= 0.5;
    if (atlanta && atlanta.faction === 'union') rate *= 0.5;
    // Blockade chokes cotton diplomacy imports
    const blockades = this.getActiveBlockades();
    const blockadePenalty = 1.0 - blockades * 0.1; // up to -30% additional choke
    return Math.max(0.15, rate * blockadePenalty);
  }

  public getEdgeBetween(a: HubId, b: HubId): RailEdgeState | undefined {
    for (const edge of this.edges.values()) {
      if ((edge.from === a && edge.to === b) || (edge.from === b && edge.to === a)) {
        return edge;
      }
    }
    return undefined;
  }

  public findRailPath(from: HubId, to: HubId): HubId[] | null {
    if (from === to) return null;
    const queue: HubId[][] = [[from]];
    const visited = new Set<HubId>([from]);

    while (queue.length > 0) {
      const path = queue.shift()!;
      const curr = path[path.length - 1];
      if (curr === to) return path;

      // Cannot traverse through an enemy hub unless it is the final destination
      const currHub = this.hubs.get(curr);
      if (curr !== from && currHub && currHub.faction !== 'union') {
        continue;
      }

      for (const edge of this.edges.values()) {
        if (edge.sabotaged) continue;
        let next: HubId | null = null;
        if (edge.from === curr) next = edge.to;
        else if (edge.to === curr) next = edge.from;
        if (!next || visited.has(next)) continue;

        const nextHub = this.hubs.get(next);
        if (!nextHub) continue;
        // Allow stepping into Union hubs or the target Confederate hub
        if (nextHub.faction === 'union' || next === to) {
          visited.add(next);
          queue.push([...path, next]);
        }
      }
    }
    return null;
  }

  public selectHub(hubId: HubId | null): void {
    this.selectedHub = hubId;
    this.emit('state_changed', this.getSnapshot());
  }

  public handleHubClick(hubId: HubId): { action: string; ok: boolean } {
    if (this.screen !== 'playing') return { action: 'ignored', ok: false };
    const clicked = this.hubs.get(hubId);
    if (!clicked) return { action: 'none', ok: false };

    // If a Union hub is already selected and we click another hub, try to dispatch a train!
    if (this.selectedHub && this.selectedHub !== hubId) {
      const origin = this.hubs.get(this.selectedHub);
      if (origin && origin.faction === 'union') {
        const sent = this.dispatchTrain(this.selectedHub, hubId);
        if (sent) {
          return { action: 'dispatch', ok: true };
        }
      }
    }

    // If clicking a Confederate hub without a selected origin, auto-route from nearest connected Union hub
    if (clicked.faction === 'confederate') {
      if (clicked.isPort && this.selectedHub === hubId) {
        // Clicking an already-selected port toggles blockade
        const ok = this.toggleBlockade(hubId);
        return { action: 'blockade', ok };
      }
      const bestOrigin = this.findNearestUnionOrigin(hubId);
      if (bestOrigin) {
        const sent = this.dispatchTrain(bestOrigin, hubId);
        if (sent) {
          this.selectedHub = bestOrigin;
          return { action: 'auto_dispatch', ok: true };
        }
      }
      this.selectedHub = hubId;
      this.emit('state_changed', this.getSnapshot());
      return { action: 'select', ok: true };
    }

    // Select Union hub
    this.selectedHub = hubId;
    this.emit('state_changed', this.getSnapshot());
    return { action: 'select', ok: true };
  }

  private findNearestUnionOrigin(target: HubId): HubId | null {
    let bestHub: HubId | null = null;
    let bestLen = Infinity;
    for (const h of this.hubs.values()) {
      if (h.faction !== 'union' || h.supply < 20) continue;
      const path = this.findRailPath(h.id, target);
      if (path && path.length < bestLen) {
        bestLen = path.length;
        bestHub = h.id;
      }
    }
    return bestHub;
  }

  public dispatchTrain(from: HubId, to: HubId): boolean {
    if (this.screen !== 'playing') return false;
    const origin = this.hubs.get(from);
    const target = this.hubs.get(to);
    if (!origin || !target || origin.faction !== 'union') return false;

    const path = this.findRailPath(from, to);
    if (!path || path.length < 2) {
      this.emit('telegraph_sent', {
        type: 'boost_readiness',
        message: `No intact rail route from ${origin.name} to ${target.name} — repair sabotaged rails first!`,
      });
      return false;
    }

    const coalCost = 12;
    if (this.coal < coalCost) {
      this.coalShortage = true;
      this.emit('coal_shortage', true);
      this.emit('telegraph_sent', {
        type: 'priority_coal',
        message: 'Coal reserve too low to dispatch! Use [2] Coal Surge or wait for Northern depots.',
      });
      return false;
    }

    if (this.trains.length >= 10) return false;

    this.coal = Math.max(0, this.coal - coalCost);
    const cargo: TrainUnit['cargo'] =
      target.faction === 'confederate' ? 'munitions' : origin.isDepot ? 'coal' : 'supply';

    const train: TrainUnit = {
      id: this.nextUnitId++,
      path,
      segmentIndex: 0,
      progress: 0,
      cargo,
      haltedByCoal: false,
      originHub: from,
      targetHub: to,
    };
    this.trains.push(train);
    origin.highlightTimer = 0.6;
    this.emit('train_dispatched', train);
    this.emit('state_changed', this.getSnapshot());
    return true;
  }

  public repairEdge(edgeId: string): boolean {
    if (this.screen !== 'playing') return false;
    const edge = this.edges.get(edgeId);
    if (!edge || !edge.sabotaged || edge.beingRepaired) return false;

    edge.beingRepaired = true;
    edge.repairProgress = 0;
    this.repairCrews.push({
      id: this.nextUnitId++,
      edgeId,
      progress: 0,
    });
    this.emit('state_changed', this.getSnapshot());
    return true;
  }

  public toggleBlockade(portId: HubId): boolean {
    if (this.screen !== 'playing') return false;
    const port = this.hubs.get(portId);
    if (!port || !port.isPort || port.faction === 'union') return false;

    if (port.blockaded) {
      port.blockaded = false;
      this.emit('blockade_changed', port);
      this.emit('state_changed', this.getSnapshot());
      return true;
    }

    // Count currently assigned squadrons on CSA ports
    let used = 0;
    for (const h of this.hubs.values()) {
      if (h.isPort && h.faction === 'confederate' && h.blockaded) used++;
    }
    if (used >= this.maxSquadrons) {
      this.emit('telegraph_sent', {
        type: 'boost_readiness',
        message: `All ${this.maxSquadrons} Ironclad Squadrons deployed! Unassign another port or wait for 1862 naval expansion.`,
      });
      return false;
    }

    port.blockaded = true;
    this.emit('blockade_changed', port);
    this.emit('state_changed', this.getSnapshot());
    return true;
  }

  public sendTelegraph(type: DispatchType): boolean {
    if (this.screen !== 'playing') return false;
    if (this.cooldowns[type] > 0) return false;

    this.cooldowns[type] = this.maxCooldowns[type];
    let message = '';

    if (type === 'boost_readiness') {
      const selected = this.selectedHub ? this.hubs.get(this.selectedHub) : null;
      if (selected && selected.faction === 'union') {
        selected.supply = Math.min(100, selected.supply + 28);
        selected.highlightTimer = 1.2;
        message = `Telegraph to ${selected.name}: Garrison readiness surged (+28%).`;
      } else {
        for (const h of this.hubs.values()) {
          if (h.faction === 'union') {
            h.supply = Math.min(100, h.supply + 15);
            h.highlightTimer = 1.0;
          }
        }
        message = 'Telegraph to all Union depots: General readiness boosted (+15%).';
      }
      this.score += 20;
    } else if (type === 'priority_coal') {
      this.coal = Math.min(100, this.coal + 36);
      this.priorityRailTimer = 10;
      if (this.coalShortage && this.coal >= 10) {
        this.coalShortage = false;
        this.emit('coal_shortage', false);
      }
      for (const t of this.trains) t.haltedByCoal = false;
      message = 'Priority Rail Telegraph: +36 Coal delivered & 1.45× train/repair speed for 10s!';
      this.score += 25;
    } else if (type === 'coordinate_offensive') {
      // Strike all Confederate hubs adjacent to an intact Union rail line
      const blockadeBonus = this.getActiveBlockades() * 4;
      const struck: string[] = [];
      for (const h of this.hubs.values()) {
        if (h.faction !== 'confederate') continue;
        const connectedToUnion = Array.from(this.edges.values()).some((e) => {
          if (e.sabotaged) return false;
          const otherId = e.from === h.id ? e.to : e.to === h.id ? e.from : null;
          if (!otherId) return false;
          return this.hubs.get(otherId)?.faction === 'union';
        });
        if (connectedToUnion) {
          const dmg = 18 + blockadeBonus;
          h.supply = Math.max(0, h.supply - dmg);
          h.highlightTimer = 1.1;
          struck.push(h.name);
          if (h.supply <= 0) {
            this.captureHub(h);
          }
        }
      }
      message =
        struck.length > 0
          ? `Coordinated Offensive Telegram! Frontline pressure on ${struck.join(', ')}.`
          : 'No intact frontline rail connection for offensive — repair tracks first!';
      this.score += 35;
    }

    this.emit('telegraph_sent', { type, message });
    this.emit('state_changed', this.getSnapshot());
    return true;
  }

  public step(dtSeconds: number): void {
    if (this.screen !== 'playing' || this.speed === 0) return;
    const dt = Math.min(dtSeconds, 0.25) * this.speed;
    if (dt <= 0) return;

    // 1. Advance timeline & historical events
    this.monthElapsed += dt;
    while (this.monthElapsed >= SECONDS_PER_MONTH) {
      this.monthElapsed -= SECONDS_PER_MONTH;
      this.monthIndex++;
      this.onMonthAdvance();
      if (this.screen !== 'playing') return;
    }

    const season = this.getSeason();

    // 2. Cooldowns & timers
    for (const key of Object.keys(this.cooldowns) as DispatchType[]) {
      if (this.cooldowns[key] > 0) {
        this.cooldowns[key] = Math.max(0, this.cooldowns[key] - dt);
      }
    }
    if (this.priorityRailTimer > 0) {
      this.priorityRailTimer = Math.max(0, this.priorityRailTimer - dt);
    }

    for (const h of this.hubs.values()) {
      if (h.raidWarningTimer > 0) h.raidWarningTimer = Math.max(0, h.raidWarningTimer - dt);
      if (h.highlightTimer > 0) h.highlightTimer = Math.max(0, h.highlightTimer - dt);
    }

    // 3. Coal economy & shortage logic
    const winterFactor = season === 'winter' ? 0.65 : 1.0;
    let coalIncome = 0;
    for (const h of this.hubs.values()) {
      if (h.faction === 'union' && h.isDepot) {
        coalIncome += 1.35 * winterFactor;
      }
    }
    const activeTrainBurn = this.trains.length * 0.75 * (season === 'winter' ? 1.3 : 1.0);
    this.coal = Math.max(0, Math.min(100, this.coal + (coalIncome - activeTrainBurn) * dt));

    if (this.coal <= 0.5 && !this.coalShortage) {
      this.coalShortage = true;
      for (const t of this.trains) t.haltedByCoal = true;
      this.emit('coal_shortage', true);
    } else if (this.coalShortage && this.coal >= 10) {
      this.coalShortage = false;
      for (const t of this.trains) t.haltedByCoal = false;
      this.emit('coal_shortage', false);
    }

    // 4. Hub passive supply & Confederate reinforcement
    const csaRate = this.getCsaReinforceRate();
    for (const h of this.hubs.values()) {
      if (h.faction === 'union') {
        const regen = h.isDepot ? 2.4 : 0.6;
        h.supply = Math.min(100, h.supply + regen * dt);
      } else {
        // Confederate hubs reinforce faster if unblockaded ports keep cotton diplomacy flowing
        const portBoost = h.isPort && !h.blockaded ? 1.5 : 1.0;
        const regen = 1.65 * csaRate * portBoost;
        h.supply = Math.min(100, h.supply + regen * dt);
      }
    }

    // 5. Flooded bridge timers & Spring Floods
    for (const edge of this.edges.values()) {
      if (edge.floodedTimer > 0) {
        edge.floodedTimer = Math.max(0, edge.floodedTimer - dt);
      }
    }
    if (season === 'spring') {
      this.floodTimer -= dt;
      if (this.floodTimer <= 0) {
        this.floodTimer = 7.5 + this.rand() * 4.0;
        const riverEdges = Array.from(this.edges.values()).filter(
          (e) => e.riverCrossing && e.floodedTimer <= 0 && !e.sabotaged
        );
        if (riverEdges.length > 0) {
          const picked = riverEdges[Math.floor(this.rand() * riverEdges.length)];
          picked.floodedTimer = 7.5;
          this.emit('bridge_flooded', picked);
        }
      }
    }

    // 6. Partisan Raids on isolated / frontline rail segments
    this.raidTimer -= dt * (season === 'summer' ? 1.25 : 1.0);
    if (this.raidTimer <= 0) {
      this.raidTimer = 12.5 + this.rand() * 5.0;
      this.triggerPartisanRaid();
    }

    // 7. Repair crews
    const repairSpeedMult = this.priorityRailTimer > 0 ? 1.5 : 1.0;
    for (let i = this.repairCrews.length - 1; i >= 0; i--) {
      const crew = this.repairCrews[i];
      const edge = this.edges.get(crew.edgeId);
      if (!edge) {
        this.repairCrews.splice(i, 1);
        continue;
      }
      crew.progress += dt * 0.32 * repairSpeedMult;
      edge.repairProgress = Math.min(1, crew.progress);
      if (crew.progress >= 1) {
        edge.sabotaged = false;
        edge.beingRepaired = false;
        edge.repairProgress = 0;
        this.railsRepaired++;
        this.score += 40;
        this.repairCrews.splice(i, 1);
        this.emit('rail_repaired', edge);
      }
    }

    // 8. Move active supply trains
    const priorityMult = this.priorityRailTimer > 0 ? 1.45 : 1.0;
    for (let i = this.trains.length - 1; i >= 0; i--) {
      const train = this.trains[i];
      if (this.coalShortage) {
        train.haltedByCoal = true;
        continue;
      }
      train.haltedByCoal = false;

      const a = train.path[train.segmentIndex];
      const b = train.path[train.segmentIndex + 1];
      const edge = this.getEdgeBetween(a, b);
      if (!edge || edge.sabotaged) {
        // Sabotaged mid-route -> cargo loss!
        this.trains.splice(i, 1);
        this.emit('cargo_lost', { edgeId: edge?.id ?? '', hubId: b });
        continue;
      }

      let segSpeed = 0.42 * priorityMult;
      if (season === 'winter' && edge.isNorthern) segSpeed *= 0.52; // Winter snow slows northern rail
      if (edge.floodedTimer > 0) segSpeed *= 0.16; // Spring flood cuts off / crawls bridge crossings

      train.progress += dt * segSpeed;
      if (train.progress >= 1) {
        train.progress -= 1;
        train.segmentIndex++;
        if (train.segmentIndex >= train.path.length - 1) {
          this.trains.splice(i, 1);
          this.onTrainArrived(train);
        }
      }
    }

    this.checkWinLoss();
    this.emit('state_changed', this.getSnapshot());
  }

  private onMonthAdvance(): void {
    // Jan 1862 (monthIndex 9): unlock 3rd ironclad squadron
    if (this.monthIndex === 9) {
      this.maxSquadrons = 3;
    }

    for (const ev of HISTORICAL_EVENTS) {
      if (ev.monthIndex === this.monthIndex && !this.triggeredEvents.has(ev.monthIndex)) {
        this.triggeredEvents.add(ev.monthIndex);
        this.emit('historical_dispatch', { title: ev.title, text: ev.text });
      }
    }

    if (this.monthIndex >= MAX_MONTHS) {
      this.checkWinLoss(true);
    }
  }

  private triggerPartisanRaid(): void {
    // Limit simultaneous sabotages to 2 so player is never overwhelmed
    let currentSabotaged = 0;
    for (const e of this.edges.values()) {
      if (e.sabotaged) currentSabotaged++;
    }
    if (currentSabotaged >= 2) return;

    // Pick an intact edge touching at least one Union hub (excluding core Washington-Cincinnati line early)
    const candidates = Array.from(this.edges.values()).filter((e) => {
      if (e.sabotaged || e.beingRepaired) return false;
      const ha = this.hubs.get(e.from);
      const hb = this.hubs.get(e.to);
      if (!ha || !hb) return false;
      return ha.faction === 'union' || hb.faction === 'union';
    });

    if (candidates.length === 0) return;
    const targetEdge = candidates[Math.floor(this.rand() * candidates.length)];
    targetEdge.sabotaged = true;
    targetEdge.repairProgress = 0;

    const ha = this.hubs.get(targetEdge.from);
    const hb = this.hubs.get(targetEdge.to);
    if (ha) ha.raidWarningTimer = 3.0;
    if (hb) hb.raidWarningTimer = 3.0;

    // Check if any train is currently on this sabotaged segment -> cargo loss!
    for (let i = this.trains.length - 1; i >= 0; i--) {
      const t = this.trains[i];
      const ta = t.path[t.segmentIndex];
      const tb = t.path[t.segmentIndex + 1];
      if (
        (ta === targetEdge.from && tb === targetEdge.to) ||
        (ta === targetEdge.to && tb === targetEdge.from)
      ) {
        this.trains.splice(i, 1);
        this.emit('cargo_lost', { edgeId: targetEdge.id, hubId: tb });
      }
    }

    this.emit('rail_sabotaged', targetEdge);
  }

  private onTrainArrived(train: TrainUnit): void {
    const dest = this.hubs.get(train.targetHub);
    if (!dest) return;

    this.trainsDelivered++;
    let captured = false;
    let delta = 0;

    if (dest.faction === 'union') {
      delta = 24;
      dest.supply = Math.min(100, dest.supply + delta);
      if (train.cargo === 'coal') {
        this.coal = Math.min(100, this.coal + 12);
      }
      this.score += 45;
    } else {
      // Logistical offensive delivery weakens Confederate garrison
      const blockadeBonus = this.getActiveBlockades() * 4;
      delta = -(28 + blockadeBonus);
      dest.supply = Math.max(0, dest.supply + delta);
      this.score += 65;
      if (dest.supply <= 0) {
        this.captureHub(dest);
        captured = true;
      }
    }

    dest.highlightTimer = 1.0;
    this.emit('train_arrived', { train, captured, hubId: dest.id, delta });
  }

  private captureHub(hub: HubState): void {
    hub.faction = 'union';
    hub.supply = 60;
    hub.blockaded = false;
    this.score += hub.isTurningPoint || hub.isCapital ? 500 : 220;
    this.emit('hub_captured', hub);

    if (hub.id === 'vicksburg') {
      this.emit('turning_point', {
        hub,
        title: 'TURNING POINT: VICKSBURG FALLS!',
        body: 'The Mississippi River corridor is severed! Confederate reinforcement speed drops by 50%.',
      });
    } else if (hub.id === 'atlanta') {
      this.emit('turning_point', {
        hub,
        title: 'TURNING POINT: ATLANTA CAPTURED!',
        body: 'The Southern rail heartland collapses! Confederate reinforcement speed drops by 50%.',
      });
    } else if (hub.id === 'richmond') {
      this.emit('turning_point', {
        hub,
        title: 'RICHMOND FALLS!',
        body: 'The Confederate capital is secured by Union rail and telegraph logistics.',
      });
    }
  }

  private checkWinLoss(timeUp = false): void {
    if (this.screen !== 'playing') return;

    let unionCount = 0;
    for (const h of this.hubs.values()) {
      if (h.faction === 'union') unionCount++;
    }

    const vicksburg = this.hubs.get('vicksburg')?.faction === 'union';
    const atlanta = this.hubs.get('atlanta')?.faction === 'union';
    const richmond = this.hubs.get('richmond')?.faction === 'union';

    // Immediate victory: capture Richmond OR secure both Turning Points + 8 total hubs
    if (richmond || (vicksburg && atlanta && unionCount >= 8)) {
      this.screen = 'gameover';
      this.outcome = 'victory';
      this.outcomeReason = richmond
        ? 'Richmond has fallen! Superior Union rail networks, telegraph command, and the Anaconda blockade ended the war.'
        : 'Both Vicksburg and Atlanta have fallen, triggering a total Confederate supply collapse across the theater!';
      this.score += (MAX_MONTHS - this.monthIndex) * 20;
      this.emit('game_over', this.getSnapshot());
      return;
    }

    if (timeUp) {
      if (unionCount >= 8 && (vicksburg || atlanta)) {
        this.screen = 'gameover';
        this.outcome = 'victory';
        this.outcomeReason =
          'By April 1865, Union industrial capacity and secured rail junctions overwhelmed Confederate interior lines.';
      } else {
        this.screen = 'gameover';
        this.outcome = 'defeat';
        this.outcomeReason =
          'April 1865 arrived with key Confederate rail junctions still intact. Sever Vicksburg and Atlanta earlier to collapse enemy supply!';
      }
      this.emit('game_over', this.getSnapshot());
    }
  }

  public getSnapshot(): GameStateSnapshot {
    let unionHubsCount = 0;
    for (const h of this.hubs.values()) {
      if (h.faction === 'union') unionHubsCount++;
    }
    let sabotagedEdges = 0;
    for (const e of this.edges.values()) {
      if (e.sabotaged) sabotagedEdges++;
    }

    const activeBlockades = this.getActiveBlockades();
    const blockadePercent = Math.round((activeBlockades / 3) * 100);
    const vicksburgCaptured = this.hubs.get('vicksburg')?.faction === 'union';
    const atlantaCaptured = this.hubs.get('atlanta')?.faction === 'union';
    const richmondCaptured = this.hubs.get('richmond')?.faction === 'union';

    // Historical rail mileage scales dynamically as Union captures Southern rail hubs
    const capturedSouthern = Math.max(0, unionHubsCount - 4);
    const unionRailMiles = 22000 + capturedSouthern * 950;
    const csaRailMiles = Math.max(1200, 9000 - capturedSouthern * 950);

    return {
      screen: this.screen,
      outcome: this.outcome,
      outcomeReason: this.outcomeReason,
      score: Math.round(this.score),
      lives: Math.round(this.coal),
      monthIndex: this.monthIndex,
      dateLabel: this.getDateLabel(),
      season: this.getSeason(),
      speed: this.speed,
      coal: Math.round(this.coal),
      coalShortage: this.coalShortage,
      priorityRailTimer: Number(this.priorityRailTimer.toFixed(1)),
      maxSquadrons: this.maxSquadrons,
      activeBlockades,
      blockadePercent,
      unionRailMiles,
      csaRailMiles,
      csaReinforceRate: Math.round(this.getCsaReinforceRate() * 100),
      vicksburgCaptured,
      atlantaCaptured,
      richmondCaptured,
      unionHubsCount,
      totalHubsCount: this.hubs.size,
      trainsDelivered: this.trainsDelivered,
      railsRepaired: this.railsRepaired,
      activeTrains: this.trains.length,
      sabotagedEdges,
      selectedHub: this.selectedHub,
      player: {
        selectedHub: this.selectedHub,
        coal: Math.round(this.coal),
        trainsDelivered: this.trainsDelivered,
      },
    };
  }
}

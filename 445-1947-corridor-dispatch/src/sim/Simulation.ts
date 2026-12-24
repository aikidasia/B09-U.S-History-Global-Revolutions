import {
  CUSTOMS_POSTS,
  HEADWORKS_POS,
  JUNCTIONS,
  STATIONS,
  buildTrainRoute,
  getStationConfig,
} from '../data/corridorMap';
import type {
  BulletinState,
  CrossingId,
  CustomsState,
  GameScreen,
  HeadworksState,
  JunctionId,
  JunctionState,
  SimEventCallbacks,
  StationId,
  StationState,
  ToolMode,
  TrainEntity,
} from '../types';

export const TOTAL_DAYS = 5;
export const SECONDS_PER_DAY = 34; // 170s (~2m50s) at 1x speed
export const MAX_TRAINS = 5;
export const MAX_TENTS = 3;
export const MAX_LIAISONS = 2;
export const TREATY_COST = 45;
export const TREATY_DURATION = 20;

interface ScheduledEvent {
  time: number;
  fired: boolean;
  trigger: () => void;
}

export class CorridorSimulation {
  screen: GameScreen = 'title';
  tool: ToolMode = 'dispatch';
  paused = false;
  speedMultiplier: 1 | 2 = 1;

  elapsed = 0; // total seconds in shift
  day = 1;
  stability = 85;
  score = 0;
  passengersCleared = 0;
  goodwill = 60;

  advanceScheduleTimer = 0;
  jointCanalTimer = 0;

  stations: StationState[] = [];
  junctions: JunctionState[] = [];
  customs: CustomsState[] = [];
  headworks: HeadworksState;
  trains: TrainEntity[] = [];
  bulletin: BulletinState;

  private nextTrainId = 1;
  private events: ScheduledEvent[] = [];
  private callbacks: SimEventCallbacks;
  private ambientTimer = 0;
  private alertCooldown = 0;

  constructor(callbacks: SimEventCallbacks = {}) {
    this.callbacks = callbacks;
    this.headworks = this.createInitialHeadworks();
    this.bulletin = {
      tag: 'DISPATCH',
      text: 'Select any station to dispatch an express train across the 1947 boundary.',
      tone: 'info',
      timer: 10,
    };
    this.resetWorld('title');
  }

  private createInitialHeadworks(): HeadworksState {
    return {
      x: HEADWORKS_POS.x,
      y: HEADWORKS_POS.y,
      westRatio: 0.5,
      inflowRate: 1.0,
      droughtTimer: 0,
      disputeSide: null,
      disputeTimer: 0,
      liaisonTimer: 0,
      westWater: 74,
      eastWater: 74,
    };
  }

  resetWorld(targetScreen: GameScreen = 'playing'): void {
    this.screen = targetScreen;
    this.tool = 'dispatch';
    this.paused = false;
    this.speedMultiplier = 1;
    this.elapsed = 0;
    this.day = 1;
    this.stability = 85;
    this.score = 0;
    this.passengersCleared = 0;
    this.goodwill = 60;
    this.advanceScheduleTimer = 0;
    this.jointCanalTimer = 0;
    this.trains = [];
    this.ambientTimer = 0;
    this.alertCooldown = 0;

    this.stations = STATIONS.map((cfg, idx) => ({
      id: cfg.id,
      name: cfg.name,
      side: cfg.side,
      x: cfg.x,
      y: cfg.y,
      passengers: targetScreen === 'playing' ? 18 + (idx % 3) * 8 : 24,
      maxCapacity: 100,
      tentTimer: 0,
      dispatchedRecently: 0,
    }));

    this.junctions = JUNCTIONS.map((cfg) => ({
      id: cfg.id,
      name: cfg.name,
      side: cfg.side,
      x: cfg.x,
      y: cfg.y,
      route: cfg.side === 'west' ? 'north_customs' : 'south_customs',
    }));

    this.customs = CUSTOMS_POSTS.map((cfg) => ({
      id: cfg.id,
      name: cfg.name,
      x: cfg.x,
      y: cfg.y,
      delayTimer: 0,
      liaisonTimer: 0,
      queueCount: 0,
    }));

    this.headworks = this.createInitialHeadworks();

    this.bulletin = {
      tag: 'DAY 1',
      text: 'August 15, 1947 — Click stations to dispatch trains; balance Verana Headworks water.',
      tone: 'info',
      timer: 14,
    };

    this.buildSchedule();

    if (targetScreen === 'title') {
      // Spawn two scenic trains immediately so the title backdrop is alive
      this.spawnTrain('westgate', 'north_customs', true);
      this.spawnTrain('marlow', 'south_customs', true);
    }
  }

  startNewShift(): void {
    this.resetWorld('playing');
  }

  get availableTrains(): number {
    return Math.max(0, MAX_TRAINS - this.trains.length);
  }

  get availableTents(): number {
    const deployed = this.stations.filter((s) => s.tentTimer > 0).length;
    return Math.max(0, MAX_TENTS - deployed);
  }

  get availableLiaisons(): number {
    const onCustoms = this.customs.filter((c) => c.liaisonTimer > 0).length;
    const onDam = this.headworks.liaisonTimer > 0 ? 1 : 0;
    return Math.max(0, MAX_LIAISONS - onCustoms - onDam);
  }

  getStation(id: StationId): StationState {
    const st = this.stations.find((s) => s.id === id);
    if (!st) throw new Error(`Unknown station ${id}`);
    return st;
  }

  getJunction(id: JunctionId): JunctionState {
    const j = this.junctions.find((x) => x.id === id);
    if (!j) throw new Error(`Unknown junction ${id}`);
    return j;
  }

  getCustoms(id: CrossingId): CustomsState {
    const c = this.customs.find((x) => x.id === id);
    if (!c) throw new Error(`Unknown customs ${id}`);
    return c;
  }

  setTool(tool: ToolMode): void {
    this.tool = tool;
    this.callbacks.onSfx?.('click');
  }

  togglePause(): void {
    if (this.screen !== 'playing') return;
    this.paused = !this.paused;
    this.callbacks.onSfx?.('click');
  }

  toggleSpeed(): void {
    if (this.screen !== 'playing') return;
    this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
    this.callbacks.onSfx?.('click');
  }

  setBulletin(tag: string, text: string, tone: 'info' | 'warn' | 'good', duration = 9): void {
    this.bulletin = { tag, text, tone, timer: duration };
  }

  private buildSchedule(): void {
    this.events = [
      {
        time: 22,
        fired: false,
        trigger: () => {
          const nc = this.getCustoms('north_customs');
          nc.delayTimer = 24;
          this.setBulletin(
            'CUSTOMS DELAY',
            'North Crossing paperwork backlog! Click Junctions to divert South or assign a Liaison.',
            'warn',
            12
          );
          this.callbacks.onSfx?.('alert');
        },
      },
      {
        time: SECONDS_PER_DAY * 1 + 4,
        fired: false,
        trigger: () => {
          this.setBulletin(
            'DAY 2',
            'Aug 16 — Cross-border passenger volume rising. Pitch Support Tents at busy depots.',
            'info',
            10
          );
        },
      },
      {
        time: SECONDS_PER_DAY * 1 + 18,
        fired: false,
        trigger: () => {
          this.headworks.disputeSide = 'east';
          this.headworks.disputeTimer = 24;
          this.setBulletin(
            'CANAL DISPUTE',
            'East Republic requests higher irrigation flow! Shift Sluice E+ or deploy Liaison to Headworks.',
            'warn',
            12
          );
          this.callbacks.onSfx?.('alert');
        },
      },
      {
        time: SECONDS_PER_DAY * 2 + 4,
        fired: false,
        trigger: () => {
          this.headworks.droughtTimer = 28;
          this.setBulletin(
            'DROUGHT ALERT',
            'Day 3: Late-summer Verana River drop! Balance sluice gates or enact Joint Canal Treaty.',
            'warn',
            12
          );
          this.callbacks.onSfx?.('alert');
        },
      },
      {
        time: SECONDS_PER_DAY * 2 + 24,
        fired: false,
        trigger: () => {
          const sc = this.getCustoms('south_customs');
          sc.delayTimer = 24;
          this.setBulletin(
            'BORDER BACKLOG',
            'South Crossing inspection delay! Divert via Junctions or enact Advance Schedule.',
            'warn',
            11
          );
          this.callbacks.onSfx?.('alert');
        },
      },
      {
        time: SECONDS_PER_DAY * 3 + 5,
        fired: false,
        trigger: () => {
          // Surge passengers at central stations
          this.getStation('bracken').passengers = Math.min(92, this.getStation('bracken').passengers + 28);
          this.getStation('kestrel').passengers = Math.min(92, this.getStation('kestrel').passengers + 28);
          this.setBulletin(
            'DAY 4 SURGE',
            'Aug 18 — Heavy transit surge at Bracken & Kestrel! Pitch Support Tents and keep trains moving.',
            'warn',
            12
          );
          this.callbacks.onSfx?.('alert');
        },
      },
      {
        time: SECONDS_PER_DAY * 3 + 22,
        fired: false,
        trigger: () => {
          this.headworks.disputeSide = 'west';
          this.headworks.disputeTimer = 22;
          this.setBulletin(
            'CANAL DISPUTE',
            'West Dominion irrigation demand spike! Shift Sluice W+ or sign Joint Canal Treaty.',
            'warn',
            11
          );
          this.callbacks.onSfx?.('alert');
        },
      },
      {
        time: SECONDS_PER_DAY * 4 + 4,
        fired: false,
        trigger: () => {
          this.headworks.droughtTimer = 22;
          this.getCustoms('north_customs').delayTimer = 20;
          this.setBulletin(
            'DAY 5 FINAL SHIFT',
            'Aug 19 — Final transition day! Manage North Crossing delay and low river flow to complete handover.',
            'warn',
            13
          );
          this.callbacks.onSfx?.('alert');
        },
      },
    ];
  }

  handleStationClick(id: StationId): boolean {
    if (this.screen !== 'playing') return false;
    if (this.tool === 'tent') {
      return this.deployTent(id);
    }
    return this.dispatchStation(id);
  }

  dispatchStation(id: StationId): boolean {
    if (this.screen !== 'playing') return false;
    const st = this.getStation(id);
    if (this.availableTrains <= 0) {
      this.callbacks.onFloat?.(st.x, st.y - 26, 'No Trains Available', '#A63A32');
      this.callbacks.onSfx?.('alert');
      return false;
    }
    if (st.passengers < 4) {
      this.callbacks.onFloat?.(st.x, st.y - 26, 'Platform Clear', '#59606D');
      return false;
    }
    const jct = this.getJunction(st.side === 'west' ? 'west_jct' : 'east_jct');
    this.spawnTrain(id, jct.route, false);
    this.callbacks.onSfx?.('whistle');
    return true;
  }

  private spawnTrain(originId: StationId, crossingId: CrossingId, ambient: boolean): void {
    const st = this.getStation(originId);
    const cfg = getStationConfig(originId);
    const boardCount = ambient ? 25 : Math.min(34, Math.floor(st.passengers));
    if (!ambient) {
      st.passengers = Math.max(0, st.passengers - boardCount);
      st.dispatchedRecently = 0.8;
      this.callbacks.onFloat?.(st.x, st.y - 54, `Express -${boardCount}`, '#2B303A');
    }

    const { waypoints, crossingIndex } = buildTrainRoute(originId, cfg.targetStationId, crossingId);
    const segmentLengths: number[] = [];
    let totalLength = 0;
    let crossingDistance = 0;

    for (let i = 0; i < waypoints.length - 1; i++) {
      const dx = waypoints[i + 1].x - waypoints[i].x;
      const dy = waypoints[i + 1].y - waypoints[i].y;
      const len = Math.hypot(dx, dy);
      segmentLengths.push(len);
      totalLength += len;
      if (i + 1 === crossingIndex) {
        crossingDistance = totalLength;
      }
    }

    const p0 = waypoints[0];
    const p1 = waypoints[1] ?? p0;
    this.trains.push({
      id: this.nextTrainId++,
      originId,
      destId: cfg.targetStationId,
      side: cfg.side,
      crossingId,
      waypoints,
      segmentLengths,
      totalLength,
      distance: 0,
      crossingDistance,
      state: 'enroute_to_border',
      inspectRemaining: 0,
      passengers: boardCount,
      x: p0.x,
      y: p0.y,
      angle: Math.atan2(p1.y - p0.y, p1.x - p0.x),
    });
  }

  deployTent(id: StationId): boolean {
    if (this.screen !== 'playing') return false;
    const st = this.getStation(id);
    if (st.tentTimer > 0) {
      // Recall tent
      st.tentTimer = 0;
      st.maxCapacity = 100;
      this.callbacks.onFloat?.(st.x, st.y - 28, 'Tent Packed', '#59606D');
      this.callbacks.onSfx?.('click');
      return true;
    }
    if (this.availableTents <= 0) {
      this.callbacks.onFloat?.(st.x, st.y - 28, 'No Tents Free', '#A63A32');
      this.callbacks.onSfx?.('alert');
      return false;
    }
    st.tentTimer = 34;
    st.maxCapacity = 175;
    this.callbacks.onFloat?.(st.x, st.y - 28, 'Support Tent Ready', '#4F6F58');
    this.callbacks.onSfx?.('deploy');
    this.tool = 'dispatch';
    return true;
  }

  toggleJunction(id: JunctionId): void {
    if (this.screen !== 'playing') return;
    const j = this.getJunction(id);
    j.route = j.route === 'north_customs' ? 'south_customs' : 'north_customs';
    const label = j.route === 'north_customs' ? 'Route: North' : 'Route: South';
    this.callbacks.onFloat?.(j.x, j.y - 24, label, '#2B303A');
    this.callbacks.onSfx?.('switch');
  }

  handleCustomsClick(id: CrossingId): boolean {
    if (this.screen !== 'playing') return false;
    const c = this.getCustoms(id);
    if (c.liaisonTimer > 0) {
      c.liaisonTimer = 0;
      this.callbacks.onFloat?.(c.x, c.y - 28, 'Liaison Recalled', '#59606D');
      this.callbacks.onSfx?.('click');
      return true;
    }
    if (this.availableLiaisons <= 0) {
      this.callbacks.onFloat?.(c.x, c.y - 28, 'No Liaison Free', '#A63A32');
      this.callbacks.onSfx?.('alert');
      return false;
    }
    c.liaisonTimer = 28;
    if (c.delayTimer > 0) {
      c.delayTimer = Math.max(0, c.delayTimer - 12);
    }
    this.callbacks.onFloat?.(c.x, c.y - 28, 'Liaison Assigned', '#4F6F58');
    this.callbacks.onSfx?.('deploy');
    this.tool = 'dispatch';
    return true;
  }

  handleHeadworksClick(): boolean {
    if (this.screen !== 'playing') return false;
    if (this.tool === 'liaison') {
      if (this.headworks.liaisonTimer > 0) {
        this.headworks.liaisonTimer = 0;
        this.callbacks.onFloat?.(this.headworks.x, this.headworks.y - 28, 'Liaison Recalled', '#59606D');
        this.callbacks.onSfx?.('click');
        return true;
      }
      if (this.availableLiaisons <= 0) {
        this.callbacks.onFloat?.(this.headworks.x, this.headworks.y - 28, 'No Liaison Free', '#A63A32');
        this.callbacks.onSfx?.('alert');
        return false;
      }
      this.headworks.liaisonTimer = 28;
      if (this.headworks.disputeTimer > 0) {
        this.headworks.disputeTimer = 0;
        this.headworks.disputeSide = null;
        this.setBulletin('DISPUTE MEDIATED', 'Liaison team brokered interim sluice accord at Verana Headworks.', 'good', 8);
      }
      this.callbacks.onFloat?.(this.headworks.x, this.headworks.y - 28, 'Canal Liaison Active', '#2E6F95');
      this.callbacks.onSfx?.('deploy');
      this.tool = 'dispatch';
      return true;
    }

    // In default mode, clicking the Headworks balances toward whichever side is lower
    if (this.headworks.westWater + 6 < this.headworks.eastWater) {
      this.shiftSluice(0.1);
    } else if (this.headworks.eastWater + 6 < this.headworks.westWater) {
      this.shiftSluice(-0.1);
    } else {
      // Cycle balanced -> West+ -> East+ -> balanced
      if (Math.abs(this.headworks.westRatio - 0.5) < 0.02) {
        this.shiftSluice(0.1);
      } else if (this.headworks.westRatio > 0.5) {
        this.headworks.westRatio = 0.4;
        this.callbacks.onFloat?.(this.headworks.x, this.headworks.y - 28, 'Sluice: W40 / E60', '#2E6F95');
        this.callbacks.onSfx?.('sluice');
      } else {
        this.headworks.westRatio = 0.5;
        this.callbacks.onFloat?.(this.headworks.x, this.headworks.y - 28, 'Sluice: W50 / E50', '#2E6F95');
        this.callbacks.onSfx?.('sluice');
      }
    }
    return true;
  }

  shiftSluice(deltaWest: number): void {
    if (this.screen !== 'playing') return;
    const next = Math.round(Math.max(0.3, Math.min(0.7, this.headworks.westRatio + deltaWest)) * 20) / 20;
    if (Math.abs(next - this.headworks.westRatio) < 0.001) return;
    this.headworks.westRatio = next;
    const wPct = Math.round(next * 100);
    const ePct = 100 - wPct;
    this.callbacks.onFloat?.(this.headworks.x, this.headworks.y - 28, `Sluice W${wPct}/E${ePct}`, '#2E6F95');
    this.callbacks.onSfx?.('sluice');
  }

  enactTreaty(kind: 'schedule' | 'canal'): boolean {
    if (this.screen !== 'playing') return false;
    if (this.goodwill < TREATY_COST) {
      this.callbacks.onSfx?.('alert');
      return false;
    }
    if (kind === 'schedule') {
      if (this.advanceScheduleTimer > 2) return false;
      this.goodwill -= TREATY_COST;
      this.advanceScheduleTimer = TREATY_DURATION;
      for (const c of this.customs) {
        c.delayTimer = 0;
      }
      this.setBulletin(
        'TREATY SIGNED',
        'Advance Travel Schedule active (20s): Customs pre-cleared and express speed boosted.',
        'good',
        10
      );
      this.callbacks.onFloat?.(640, 395, 'Advance Schedule Sealed', '#4F6F58');
      this.callbacks.onSfx?.('treaty');
      return true;
    } else {
      if (this.jointCanalTimer > 2) return false;
      this.goodwill -= TREATY_COST;
      this.jointCanalTimer = TREATY_DURATION;
      this.headworks.disputeTimer = 0;
      this.headworks.disputeSide = null;
      this.setBulletin(
        'TREATY SIGNED',
        'Joint Canal Agreement active (20s): Emergency reservoir flow released to both states.',
        'good',
        10
      );
      this.callbacks.onFloat?.(this.headworks.x, this.headworks.y - 28, 'Joint Canal Accord', '#2E6F95');
      this.callbacks.onSfx?.('treaty');
      return true;
    }
  }

  step(rawDt: number): void {
    const dt = Math.min(0.1, Math.max(0, rawDt));
    if (this.screen === 'title') {
      this.stepAmbient(dt);
      return;
    }
    if (this.screen !== 'playing' || this.paused) return;

    const simDt = dt * this.speedMultiplier;
    this.elapsed += simDt;
    this.day = Math.min(TOTAL_DAYS, Math.floor(this.elapsed / SECONDS_PER_DAY) + 1);
    if (this.alertCooldown > 0) this.alertCooldown -= simDt;
    if (this.bulletin.timer > 0) this.bulletin.timer -= simDt;

    // Trigger scheduled regional events
    for (const ev of this.events) {
      if (!ev.fired && this.elapsed >= ev.time) {
        ev.fired = true;
        ev.trigger();
      }
    }

    // Active treaty timers
    if (this.advanceScheduleTimer > 0) {
      this.advanceScheduleTimer = Math.max(0, this.advanceScheduleTimer - simDt);
    }
    if (this.jointCanalTimer > 0) {
      this.jointCanalTimer = Math.max(0, this.jointCanalTimer - simDt);
    }

    // Station passenger accumulation & tent decay
    const dayScale = 1 + (this.day - 1) * 0.16;
    let overcrowdedStations = 0;

    for (const st of this.stations) {
      if (st.dispatchedRecently > 0) {
        st.dispatchedRecently = Math.max(0, st.dispatchedRecently - simDt);
      }
      if (st.tentTimer > 0) {
        st.tentTimer = Math.max(0, st.tentTimer - simDt);
        if (st.tentTimer <= 0) {
          st.maxCapacity = 100;
        }
      }
      const isCentral = st.id === 'bracken' || st.id === 'kestrel';
      const arrivalRate = (isCentral ? 2.55 : 1.85) * dayScale;
      st.passengers = Math.min(st.maxCapacity, st.passengers + arrivalRate * simDt);

      const loadRatio = st.passengers / st.maxCapacity;
      if (loadRatio >= 0.82) {
        overcrowdedStations++;
      }
    }

    // Customs timers & queue count
    for (const c of this.customs) {
      if (c.delayTimer > 0) c.delayTimer = Math.max(0, c.delayTimer - simDt);
      if (c.liaisonTimer > 0) c.liaisonTimer = Math.max(0, c.liaisonTimer - simDt);
      c.queueCount = 0;
    }

    // Update trains along splines
    const finishedTrainIds = new Set<number>();
    const speedFactor = this.advanceScheduleTimer > 0 ? 1.35 : 1.0;
    const baseTrainSpeed = 148 * speedFactor;

    for (const tr of this.trains) {
      const customs = this.getCustoms(tr.crossingId);
      if (tr.state === 'enroute_to_border') {
        tr.distance += baseTrainSpeed * simDt;
        if (tr.distance >= tr.crossingDistance) {
          tr.distance = tr.crossingDistance;
          if (this.advanceScheduleTimer > 0) {
            // Pre-cleared! Sail right through!
            tr.state = 'enroute_to_dest';
          } else {
            tr.state = 'inspecting';
            const baseInspect = customs.delayTimer > 0 ? 6.2 : 1.8;
            tr.inspectRemaining = baseInspect;
          }
        }
      } else if (tr.state === 'inspecting') {
        customs.queueCount++;
        const clearSpeed =
          this.advanceScheduleTimer > 0
            ? 8.0
            : customs.liaisonTimer > 0
            ? 2.8
            : 1.0;
        tr.inspectRemaining -= simDt * clearSpeed;
        if (tr.inspectRemaining <= 0) {
          tr.state = 'enroute_to_dest';
        }
      } else {
        tr.distance += baseTrainSpeed * simDt;
        if (tr.distance >= tr.totalLength) {
          finishedTrainIds.add(tr.id);
          this.onTrainArrived(tr);
        }
      }
      this.updateTrainPose(tr);
    }

    if (finishedTrainIds.size > 0) {
      this.trains = this.trains.filter((t) => !finishedTrainIds.has(t.id));
    }

    // Verana River & Irrigation Canal simulation
    const hw = this.headworks;
    if (hw.droughtTimer > 0) hw.droughtTimer = Math.max(0, hw.droughtTimer - simDt);
    if (hw.disputeTimer > 0) {
      hw.disputeTimer = Math.max(0, hw.disputeTimer - simDt);
      if (hw.disputeTimer <= 0) hw.disputeSide = null;
    }
    if (hw.liaisonTimer > 0) hw.liaisonTimer = Math.max(0, hw.liaisonTimer - simDt);

    hw.inflowRate = hw.droughtTimer > 0 ? 0.62 : 1.0;
    const liaisonBonus = hw.liaisonTimer > 0 ? 1.32 : 1.0;
    const treatyBonus = this.jointCanalTimer > 0 ? 11.5 : 0;

    const totalInflow = 8.4 * hw.inflowRate * liaisonBonus;
    const westIn = totalInflow * hw.westRatio + treatyBonus * 0.5;
    const eastIn = totalInflow * (1 - hw.westRatio) + treatyBonus * 0.5;

    const baseDemand = 3.85 + (this.day - 1) * 0.12;
    const westDemand = baseDemand + (hw.disputeSide === 'west' ? 2.1 : 0);
    const eastDemand = baseDemand + (hw.disputeSide === 'east' ? 2.1 : 0);

    hw.westWater = Math.max(0, Math.min(100, hw.westWater + (westIn - westDemand) * simDt));
    hw.eastWater = Math.max(0, Math.min(100, hw.eastWater + (eastIn - eastDemand) * simDt));

    // Goodwill passive trickle when water is balanced
    if (hw.westWater >= 40 && hw.eastWater >= 40) {
      this.goodwill = Math.min(100, this.goodwill + 1.15 * simDt);
    }

    // Stability drain & recovery
    let stabilityDelta = 0.25; // gentle baseline recovery when smooth
    if (overcrowdedStations > 0) {
      stabilityDelta -= overcrowdedStations * 1.15;
    }
    for (const c of this.customs) {
      if (c.queueCount >= 2) {
        stabilityDelta -= 1.25;
      }
    }
    if (hw.westWater < 25) stabilityDelta -= 1.65;
    if (hw.eastWater < 25) stabilityDelta -= 1.65;
    if (hw.westWater < 8) stabilityDelta -= 2.2;
    if (hw.eastWater < 8) stabilityDelta -= 2.2;

    this.stability = Math.max(0, Math.min(100, this.stability + stabilityDelta * simDt));

    if (stabilityDelta < -1.0 && this.alertCooldown <= 0) {
      this.alertCooldown = 9;
      if (hw.westWater < 25 || hw.eastWater < 25) {
        this.setBulletin(
          'LOW WATER',
          `${hw.westWater < 25 ? 'West Dominion' : 'East Republic'} canal reserves critical! Adjust Sluice Gate.`,
          'warn',
          8
        );
        this.callbacks.onSfx?.('alert');
      } else if (overcrowdedStations > 0) {
        this.setBulletin(
          'CROWDED DEPOT',
          'Station platforms nearing capacity! Dispatch Express Trains or pitch a Support Tent.',
          'warn',
          8
        );
        this.callbacks.onSfx?.('alert');
      }
    }

    // Win / Loss conditions
    if (this.stability <= 0) {
      this.screen = 'gameover';
      this.callbacks.onShiftEnd?.(false);
    } else if (this.elapsed >= TOTAL_DAYS * SECONDS_PER_DAY) {
      this.screen = 'victory';
      this.score += Math.round(this.stability * 15);
      this.callbacks.onShiftEnd?.(true);
    }
  }

  private onTrainArrived(tr: TrainEntity): void {
    const dest = this.getStation(tr.destId);
    this.passengersCleared += tr.passengers;
    this.score += tr.passengers * 10;
    this.goodwill = Math.min(100, this.goodwill + 7);
    this.stability = Math.min(100, this.stability + 1.4);
    this.callbacks.onFloat?.(dest.x, dest.y - 54, `+${tr.passengers} Cleared`, '#4F6F58');
    this.callbacks.onSfx?.('arrival');
  }

  private stepAmbient(dt: number): void {
    this.ambientTimer += dt;
    const finished = new Set<number>();
    for (const tr of this.trains) {
      tr.distance += 105 * dt;
      if (tr.distance >= tr.totalLength) {
        finished.add(tr.id);
      } else {
        this.updateTrainPose(tr);
      }
    }
    if (finished.size > 0) {
      this.trains = this.trains.filter((t) => !finished.has(t.id));
    }
    if (this.trains.length < 2 && this.ambientTimer > 1.8) {
      this.ambientTimer = 0;
      const picks: Array<[StationId, CrossingId]> = [
        ['westgate', 'north_customs'],
        ['bracken', 'south_customs'],
        ['valenford', 'north_customs'],
        ['marlow', 'south_customs'],
      ];
      const pick = picks[this.nextTrainId % picks.length];
      this.spawnTrain(pick[0], pick[1], true);
    }
  }

  private updateTrainPose(tr: TrainEntity): void {
    let remaining = Math.max(0, Math.min(tr.totalLength, tr.distance));
    for (let i = 0; i < tr.segmentLengths.length; i++) {
      const segLen = tr.segmentLengths[i];
      if (remaining <= segLen || i === tr.segmentLengths.length - 1) {
        const t = segLen > 0.0001 ? remaining / segLen : 0;
        const a = tr.waypoints[i];
        const b = tr.waypoints[i + 1];
        tr.x = a.x + (b.x - a.x) * t;
        tr.y = a.y + (b.y - a.y) * t;
        tr.angle = Math.atan2(b.y - a.y, b.x - a.x);
        return;
      }
      remaining -= segLen;
    }
  }

  getClockLabel(): string {
    const dayProgress = (this.elapsed % SECONDS_PER_DAY) / SECONDS_PER_DAY;
    const totalMinutes = Math.floor(dayProgress * 12 * 60); // 08:00 to 20:00
    const hour = 8 + Math.floor(totalMinutes / 60);
    const min = Math.floor((totalMinutes % 60) / 10) * 10;
    const hh = String(Math.min(20, hour)).padStart(2, '0');
    const mm = String(min).padStart(2, '0');
    return `DAY ${this.day}/${TOTAL_DAYS} · ${hh}:${mm}`;
  }
}

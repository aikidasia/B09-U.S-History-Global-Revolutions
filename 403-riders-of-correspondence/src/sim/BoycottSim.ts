import EventEmitter from 'eventemitter3';
import { COLONIAL_PORTS, DISPATCH_COSTS, POST_ROADS, STAGES } from '../data/colonies';
import type {
  DispatchMode,
  FeedMessage,
  PortState,
  RoadState,
  RiderState,
  ScreenState,
  SimSnapshot,
  StageConfig,
} from '../types';

export interface SimEvents {
  state_changed: () => void;
  feed: (msg: FeedMessage) => void;
  rider_dispatched: (rider: RiderState) => void;
  rider_arrived: (info: { rider: RiderState; port: PortState; boycottGain: number }) => void;
  rider_intercepted: (info: { rider: RiderState; port: PortState; road: RoadState }) => void;
  port_collapsed: (port: PortState) => void;
  stage_cleared: (stage: StageConfig) => void;
  victory: () => void;
  gameover: (reason: string) => void;
  mode_changed: (mode: DispatchMode) => void;
  selection_changed: (portId: string | null) => void;
}

export class BoycottSim extends EventEmitter<SimEvents> {
  public screen: ScreenState = 'title';
  public stageIndex = 0;
  public score = 0;
  public tradeSupport = 100;
  public ink = 3;
  public readonly maxInk = 5;
  public inkRegenProgress = 0;
  public selectedPortId: string | null = 'philadelphia';
  public dispatchMode: DispatchMode = 'standard';
  public paused = false;

  public ports = new Map<string, PortState>();
  public roads = new Map<string, RoadState>();
  public riders: RiderState[] = [];
  public adjacency = new Map<string, string[]>();

  public dispatchesCompleted = 0;
  public leaksTriggered = 0;
  public lossReason = '';

  private nextRiderId = 1;
  private eventTimer = 6;
  private titleAmbientTimer = 1.2;
  private thresholdHoldTimer = 0;
  private rngState = 1765;

  constructor() {
    super();
    this.buildNetwork();
    this.setupTitleDemoState();
  }

  private nextRand(): number {
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 0xffffffff;
  }

  private buildNetwork(): void {
    this.ports.clear();
    this.roads.clear();
    this.adjacency.clear();

    for (const cfg of COLONIAL_PORTS) {
      this.ports.set(cfg.id, {
        id: cfg.id,
        name: cfg.name,
        colony: cfg.colony,
        u: cfg.u,
        v: cfg.v,
        labelOffset: cfg.labelOffset,
        isHub: Boolean(cfg.isHub),
        boycott: cfg.isHub ? 74 : 42,
        pressure: cfg.isHub ? 12 : 22,
        status: cfg.isHub ? 'active' : 'pressured',
        blockadedTimer: 0,
        boostFlash: 0,
        activeNeighbors: 0,
      });
      this.adjacency.set(cfg.id, []);
    }

    for (const [a, b] of POST_ROADS) {
      const id = this.makeRoadId(a, b);
      this.roads.set(id, {
        id,
        fromId: a,
        toId: b,
        hazard: 'none',
        hazardTimer: 0,
        patrolProgress: 0.5,
        patrolDir: 1,
        syncGlow: 0,
      });
      this.adjacency.get(a)?.push(b);
      this.adjacency.get(b)?.push(a);
    }
  }

  public makeRoadId(a: string, b: string): string {
    return a < b ? `${a}__${b}` : `${b}__${a}`;
  }

  public getRoadBetween(a: string, b: string): RoadState | undefined {
    return this.roads.get(this.makeRoadId(a, b));
  }

  public getStage(): StageConfig {
    return STAGES[Math.min(this.stageIndex, STAGES.length - 1)];
  }

  private setupTitleDemoState(): void {
    this.screen = 'title';
    this.riders = [];
    for (const p of this.ports.values()) {
      p.boycott = p.isHub ? 80 : 54;
      p.pressure = p.isHub ? 10 : 22;
      p.blockadedTimer = 0;
      p.status = p.boycott >= 55 ? 'active' : 'pressured';
    }
    this.recomputeNeighbors();
    this.spawnTitleRider();
  }

  private spawnTitleRider(): void {
    const roadList = Array.from(this.roads.values());
    if (roadList.length === 0 || this.riders.length >= 3) return;
    const road = roadList[Math.floor(this.nextRand() * roadList.length)];
    const forward = this.nextRand() > 0.5;
    this.riders.push({
      id: this.nextRiderId++,
      fromId: forward ? road.fromId : road.toId,
      toId: forward ? road.toId : road.fromId,
      roadId: road.id,
      mode: 'standard',
      progress: 0,
      speed: 0.28,
      delayed: false,
      deadline: 10,
      maxDeadline: 10,
      missedDeadline: false,
      interceptChecked: true,
    });
  }

  public startNewGame(): void {
    this.stageIndex = 0;
    this.score = 0;
    this.dispatchesCompleted = 0;
    this.leaksTriggered = 0;
    this.lossReason = '';
    this.startStage(0);
  }

  public startStage(index: number): void {
    this.stageIndex = Math.max(0, Math.min(index, STAGES.length - 1));
    this.screen = 'playing';
    this.paused = false;
    this.riders = [];
    this.tradeSupport = this.stageIndex === 0 ? 100 : Math.min(100, Math.max(70, this.tradeSupport + 25));
    this.ink = 3;
    this.inkRegenProgress = 0;
    this.dispatchMode = 'standard';
    this.selectedPortId = 'philadelphia';
    this.thresholdHoldTimer = 0;
    this.eventTimer = 5.5;

    for (const p of this.ports.values()) {
      p.blockadedTimer = 0;
      p.boostFlash = 0;
      if (p.isHub) {
        p.boycott = 76;
        p.pressure = 12;
        p.status = 'active';
      } else if (['newyork', 'salem', 'annapolis', 'newbern'].includes(p.id)) {
        p.boycott = 46;
        p.pressure = 20;
        p.status = 'pressured';
      } else {
        p.boycott = 30;
        p.pressure = 24;
        p.status = 'pressured';
      }
    }

    for (const road of this.roads.values()) {
      road.hazard = 'none';
      road.hazardTimer = 0;
      road.patrolProgress = 0.5;
      road.syncGlow = 0;
    }

    // Seed initial hazard for immediate strategic interest
    const initialPatrolRoad =
      this.stageIndex === 0
        ? this.getRoadBetween('newyork', 'philadelphia')
        : this.getRoadBetween('boston', 'newhaven');
    if (initialPatrolRoad) {
      initialPatrolRoad.hazard = 'patrol';
      initialPatrolRoad.hazardTimer = 26;
      initialPatrolRoad.patrolProgress = 0.35;
    }

    if (this.stageIndex >= 1) {
      const weatherRoad = this.getRoadBetween('williamsburg', 'newbern');
      if (weatherRoad) {
        weatherRoad.hazard = 'weather';
        weatherRoad.hazardTimer = 22;
      }
    }

    this.recomputeNeighbors();
    const stage = this.getStage();
    this.emit('mode_changed', this.dispatchMode);
    this.emit('selection_changed', this.selectedPortId);
    this.emit('feed', {
      portrait: 0,
      speaker: 'Print-Shop Organizer',
      text: stage.introMessage,
    });
    this.emit('state_changed');
  }

  public setDispatchMode(mode: DispatchMode): void {
    if (this.dispatchMode === mode) return;
    this.dispatchMode = mode;
    this.emit('mode_changed', mode);
    this.emit('state_changed');
  }

  public selectPort(portId: string | null): void {
    this.selectedPortId = portId;
    this.emit('selection_changed', portId);
    this.emit('state_changed');
  }

  /**
   * Smart single-click interaction:
   * - If selected port is adjacent to clicked port and not collapsed -> dispatch!
   * - Else if clicked port is pressured/collapsed (or needs help) and has an adjacent non-collapsed port -> auto-dispatch from strongest neighbor!
   * - Else select the clicked port as the new origin.
   */
  public handlePortClick(portId: string): boolean {
    if (this.screen !== 'playing') return false;
    const target = this.ports.get(portId);
    if (!target) return false;

    if (this.selectedPortId && this.selectedPortId !== portId) {
      const selected = this.ports.get(this.selectedPortId);
      if (selected && selected.status !== 'collapsed' && this.getRoadBetween(this.selectedPortId, portId)) {
        const dispatched = this.dispatchRider(this.selectedPortId, portId);
        if (dispatched) {
          if (target.status !== 'collapsed') {
            this.selectPort(portId);
          }
          return true;
        }
      }
    }

    // Auto-route from best adjacent non-collapsed port if target is not selected and needs dispatch
    if (this.selectedPortId !== portId) {
      const neighbors = this.adjacency.get(portId) ?? [];
      let bestSource: PortState | null = null;
      for (const nId of neighbors) {
        const n = this.ports.get(nId);
        if (!n || n.status === 'collapsed') continue;
        if (!bestSource || n.boycott > bestSource.boycott) {
          bestSource = n;
        }
      }
      if (bestSource && (target.status !== 'active' || target.boycott < 85)) {
        const dispatched = this.dispatchRider(bestSource.id, portId);
        if (dispatched) {
          this.selectPort(target.status !== 'collapsed' ? portId : bestSource.id);
          return true;
        }
      }
    }

    if (target.status !== 'collapsed') {
      this.selectPort(portId);
    } else {
      this.emit('feed', {
        portrait: 0,
        speaker: 'Print-Shop Organizer',
        text: `${target.name} has collapsed under customs pressure! Click an adjacent active port or drag from a neighbor to send relief.`,
        urgent: true,
      });
    }
    return false;
  }

  public dispatchRider(fromId: string, toId: string, modeOverride?: DispatchMode): boolean {
    if (this.screen !== 'playing') return false;
    if (fromId === toId) return false;
    const fromPort = this.ports.get(fromId);
    const toPort = this.ports.get(toId);
    const road = this.getRoadBetween(fromId, toId);
    if (!fromPort || !toPort || !road) return false;
    if (fromPort.status === 'collapsed') {
      this.emit('feed', {
        portrait: 0,
        speaker: 'Print-Shop Organizer',
        text: `${fromPort.name} is collapsed and cannot dispatch riders until relieved.`,
        urgent: true,
      });
      return false;
    }

    const mode = modeOverride ?? this.dispatchMode;
    const cost = DISPATCH_COSTS[mode];
    if (this.ink < cost) {
      this.emit('feed', {
        portrait: 0,
        speaker: 'Print-Shop Organizer',
        text: `Not enough Print-Shop Ink for ${mode === 'cipher' ? 'Cipher Mail' : 'Decoy Rider'}. Wait for presses to refill or send a Standard Rider.`,
        urgent: true,
      });
      return false;
    }

    // Cap simultaneous riders on same road to avoid spam
    const activeOnRoad = this.riders.filter((r) => r.roadId === road.id).length;
    if (activeOnRoad >= 2) return false;

    this.ink -= cost;
    const isWeather = road.hazard === 'weather';
    const baseSpeed = mode === 'decoy' ? 0.42 : mode === 'cipher' ? 0.37 : 0.36;
    const speed = isWeather ? baseSpeed * 0.56 : baseSpeed;
    const maxDeadline = isWeather ? 3.8 : 6.0;

    const rider: RiderState = {
      id: this.nextRiderId++,
      fromId,
      toId,
      roadId: road.id,
      mode,
      progress: 0,
      speed,
      delayed: isWeather,
      deadline: maxDeadline,
      maxDeadline,
      missedDeadline: false,
      interceptChecked: false,
    };

    this.riders.push(rider);

    // Auto-reset to standard mode after spending special ink so player doesn't waste ink accidentally
    if (mode !== 'standard' && this.ink < DISPATCH_COSTS[mode]) {
      this.dispatchMode = 'standard';
      this.emit('mode_changed', 'standard');
    }

    this.emit('rider_dispatched', rider);
    this.emit('state_changed');
    return true;
  }

  public step(dtSeconds: number): void {
    if (this.paused) return;
    let remaining = Math.max(0, dtSeconds);
    while (remaining > 0) {
      const stepDt = Math.min(remaining, 0.05);
      remaining -= stepDt;
      this.tickFixed(stepDt);
    }
  }

  private tickFixed(dt: number): void {
    if (this.screen === 'title') {
      this.tickTitleAmbient(dt);
      return;
    }
    if (this.screen !== 'playing') return;

    const stage = this.getStage();

    // 1. Ink regeneration (faster with active hubs)
    let activeHubs = 0;
    for (const p of this.ports.values()) {
      if (p.isHub && p.status === 'active') activeHubs++;
    }
    if (this.ink < this.maxInk) {
      const regenRate = 0.2 + activeHubs * 0.035; // ~3.3s to 4.2s per ink
      this.inkRegenProgress += dt * regenRate;
      if (this.inkRegenProgress >= 1) {
        this.inkRegenProgress -= 1;
        this.ink = Math.min(this.maxInk, this.ink + 1);
      }
    }

    // 2. Road hazards & patrols
    for (const road of this.roads.values()) {
      const a = this.ports.get(road.fromId)!;
      const b = this.ports.get(road.toId)!;
      const targetGlow = a.status === 'active' && b.status === 'active' ? 1 : 0;
      road.syncGlow += (targetGlow - road.syncGlow) * Math.min(1, dt * 4);

      if (road.hazard !== 'none') {
        road.hazardTimer -= dt;
        if (road.hazard === 'patrol') {
          road.patrolProgress += road.patrolDir * dt * 0.24;
          if (road.patrolProgress >= 0.78) {
            road.patrolProgress = 0.78;
            road.patrolDir = -1;
          } else if (road.patrolProgress <= 0.22) {
            road.patrolProgress = 0.22;
            road.patrolDir = 1;
          }
        }
        if (road.hazardTimer <= 0) {
          road.hazard = 'none';
          road.hazardTimer = 0;
        }
      }
    }

    // 3. Recompute active neighbor counts
    this.recomputeNeighbors();

    // 4. Update ports (boycott sync/decay, customs pressure, collapse)
    let collapsedCount = 0;
    for (const p of this.ports.values()) {
      if (p.boostFlash > 0) p.boostFlash = Math.max(0, p.boostFlash - dt);
      if (p.blockadedTimer > 0) p.blockadedTimer = Math.max(0, p.blockadedTimer - dt);

      if (p.status === 'collapsed') {
        collapsedCount++;
        p.boycott = Math.max(0, p.boycott - dt * 1.2);
        p.pressure = Math.min(100, p.pressure + dt * 0.5);
        continue;
      }

      const isolated = p.activeNeighbors === 0;
      const synced = p.activeNeighbors >= 2 && p.blockadedTimer <= 0;

      if (p.blockadedTimer > 0) {
        p.pressure = Math.min(100, p.pressure + dt * stage.pressureRate * 1.85);
        p.boycott = Math.max(10, p.boycott - dt * stage.decayRate * 1.15);
      } else if (isolated) {
        p.pressure = Math.min(100, p.pressure + dt * stage.pressureRate * 1.45);
        p.boycott = Math.max(5, p.boycott - dt * stage.decayRate);
      } else if (synced) {
        p.boycott = Math.min(100, p.boycott + dt * 1.15);
        p.pressure = Math.max(0, p.pressure - dt * 0.45);
      } else {
        // 1 active neighbor: gentle pressure
        p.pressure = Math.min(100, p.pressure + dt * stage.pressureRate * 0.72);
        p.boycott = Math.max(15, p.boycott - dt * stage.decayRate * 0.28);
      }

      if (p.pressure >= 100) {
        p.status = 'collapsed';
        p.boycott = Math.min(p.boycott, 16);
        p.blockadedTimer = 0;
        collapsedCount++;
        this.tradeSupport = Math.max(0, this.tradeSupport - 12);
        this.emit('port_collapsed', p);
        this.emit('feed', {
          portrait: 3,
          speaker: 'Royal Customs Office',
          text: `${p.name} collapsed under customs pressure! Regional trade support fell by 12%. Send a relief rider!`,
          urgent: true,
        });
      } else {
        p.status = p.boycott >= 55 && p.pressure < 70 ? 'active' : 'pressured';
      }
    }

    // 5. Update active riders
    for (let i = this.riders.length - 1; i >= 0; i--) {
      const r = this.riders[i];
      const road = this.roads.get(r.roadId);
      const toPort = this.ports.get(r.toId);
      if (!road || !toPort) {
        this.riders.splice(i, 1);
        continue;
      }

      r.progress += r.speed * dt;

      // Delay deadline countdown
      if (r.delayed && !r.missedDeadline) {
        r.deadline -= dt;
        if (r.deadline <= 0) {
          r.deadline = 0;
          r.missedDeadline = true;
          this.tradeSupport = Math.max(0, this.tradeSupport - 5);
          this.emit('feed', {
            portrait: 2,
            speaker: 'Colonial Merchant',
            text: `Rider to ${toPort.name} missed the packet deadline due to road delays! Trade support -5%.`,
            urgent: true,
          });
        }
      }

      // Patrol interception check near midpoint
      if (road.hazard === 'patrol' && !r.interceptChecked && r.progress >= 0.48) {
        r.interceptChecked = true;
        if (r.mode === 'decoy') {
          road.hazard = 'none';
          road.hazardTimer = 0;
          this.score += 60;
          this.emit('feed', {
            portrait: 0,
            speaker: 'Print-Shop Organizer',
            text: `Decoy rider drew away the Royal patrol near ${toPort.name}! The post road is clear.`,
          });
        } else if (r.mode === 'cipher') {
          this.score += 30;
          this.emit('feed', {
            portrait: 0,
            speaker: 'Print-Shop Organizer',
            text: `Encrypted cipher dispatch slipped safely past Royal patrol toward ${toPort.name}!`,
          });
        } else {
          // Information leak!
          this.leaksTriggered++;
          toPort.blockadedTimer = 10;
          toPort.pressure = Math.min(95, toPort.pressure + 22);
          this.tradeSupport = Math.max(0, this.tradeSupport - 7);
          this.emit('rider_intercepted', { rider: r, port: toPort, road });
          this.emit('feed', {
            portrait: 3,
            speaker: 'Royal Governor',
            text: `Dispatch intercepted! Information leak triggered a customs blockade at ${toPort.name}. Use Cipher Mail or Decoy Riders!`,
            urgent: true,
          });
          this.riders.splice(i, 1);
          continue;
        }
      }

      // Arrival
      if (r.progress >= 1) {
        this.riders.splice(i, 1);
        this.dispatchesCompleted++;
        const baseGain = r.mode === 'decoy' ? 42 : r.mode === 'cipher' ? 34 : 28;
        const boycottGain = r.missedDeadline ? Math.round(baseGain * 0.6) : baseGain;
        const pressureRelief = r.mode === 'decoy' ? 48 : r.mode === 'cipher' ? 38 : 32;

        if (r.mode === 'decoy') {
          toPort.blockadedTimer = 0;
        }
        toPort.boycott = Math.min(100, toPort.boycott + boycottGain);
        toPort.pressure = Math.max(0, toPort.pressure - pressureRelief);
        toPort.boostFlash = 1.0;
        toPort.status = toPort.boycott >= 55 && toPort.pressure < 70 ? 'active' : 'pressured';
        this.tradeSupport = Math.min(100, this.tradeSupport + (r.missedDeadline ? 0 : 2));
        this.score += boycottGain * 4;

        this.emit('rider_arrived', { rider: r, port: toPort, boycottGain });
      }
    }

    // 6. Dynamic colonial & governor events
    this.eventTimer -= dt;
    if (this.eventTimer <= 0) {
      this.eventTimer = stage.eventInterval;
      this.triggerDynamicEvent(stage);
    }

    // 7. Check Win / Loss conditions
    const boycottVolume = this.computeBoycottVolume();
    if (boycottVolume >= stage.threshold) {
      this.thresholdHoldTimer += dt;
      if (this.thresholdHoldTimer >= 0.45) {
        this.score += 500 + Math.round(this.tradeSupport * 5);
        if (this.stageIndex >= STAGES.length - 1) {
          this.screen = 'victory';
          this.emit('victory');
        } else {
          this.screen = 'stage_clear';
          this.emit('stage_cleared', stage);
        }
        this.emit('state_changed');
        return;
      }
    } else {
      this.thresholdHoldTimer = Math.max(0, this.thresholdHoldTimer - dt * 2);
    }

    if (collapsedCount >= 5 || this.tradeSupport <= 0) {
      this.screen = 'gameover';
      this.lossReason =
        this.tradeSupport <= 0
          ? 'Regional trade support fell to zero after missed deadlines and customs crackdowns.'
          : `${collapsedCount} colonial ports collapsed under imperial customs pressure, fracturing the boycott network.`;
      this.emit('gameover', this.lossReason);
      this.emit('state_changed');
      return;
    }

    this.emit('state_changed');
  }

  private tickTitleAmbient(dt: number): void {
    this.titleAmbientTimer -= dt;
    if (this.titleAmbientTimer <= 0) {
      this.titleAmbientTimer = 2.4;
      this.spawnTitleRider();
    }
    for (let i = this.riders.length - 1; i >= 0; i--) {
      this.riders[i].progress += this.riders[i].speed * dt;
      if (this.riders[i].progress >= 1) {
        this.riders.splice(i, 1);
      }
    }
  }

  private triggerDynamicEvent(stage: StageConfig): void {
    const roll = this.nextRand();
    const roads = Array.from(this.roads.values());
    const currentPatrols = roads.filter((r) => r.hazard === 'patrol').length;
    const currentWeather = roads.filter((r) => r.hazard === 'weather').length;

    if (roll < 0.36) {
      // Daughters of Liberty Homespun Rally
      const candidates = Array.from(this.ports.values()).filter((p) => p.status !== 'collapsed');
      if (candidates.length > 0) {
        const chosen = candidates[Math.floor(this.nextRand() * candidates.length)];
        chosen.boycott = Math.min(100, chosen.boycott + 18);
        chosen.pressure = Math.max(0, chosen.pressure - 14);
        chosen.boostFlash = 1;
        this.tradeSupport = Math.min(100, this.tradeSupport + 4);
        this.emit('feed', {
          portrait: 1,
          speaker: 'Daughters of Liberty',
          text: `Spinning bees in ${chosen.name} surged homespun textile output! Boycott +18%, Pressure -14%.`,
        });
      }
    } else if (roll < 0.7 && currentPatrols < stage.maxPatrols) {
      // Spawn Royal Governor Patrol
      const clearRoads = roads.filter((r) => r.hazard === 'none');
      if (clearRoads.length > 0) {
        const road = clearRoads[Math.floor(this.nextRand() * clearRoads.length)];
        road.hazard = 'patrol';
        road.hazardTimer = 24;
        road.patrolProgress = 0.25;
        road.patrolDir = 1;
        const a = this.ports.get(road.fromId)!.name;
        const b = this.ports.get(road.toId)!.name;
        this.emit('feed', {
          portrait: 3,
          speaker: 'Royal Governor',
          text: `Governor dragoons are patrolling the post road between ${a} and ${b}. Send Cipher Mail or a Decoy Rider!`,
          urgent: true,
        });
      }
    } else if (currentWeather < stage.maxWeather) {
      // Weather delay on a road
      const clearRoads = roads.filter((r) => r.hazard === 'none');
      if (clearRoads.length > 0) {
        const road = clearRoads[Math.floor(this.nextRand() * clearRoads.length)];
        road.hazard = 'weather';
        road.hazardTimer = 19;
        const a = this.ports.get(road.fromId)!.name;
        const b = this.ports.get(road.toId)!.name;
        this.emit('feed', {
          portrait: 2,
          speaker: 'Colonial Merchant',
          text: `Heavy rain flooded the post road between ${a} and ${b}. Riders on that route face deadline delays!`,
        });
      }
    }
  }

  private recomputeNeighbors(): void {
    for (const p of this.ports.values()) {
      let count = 0;
      for (const nId of this.adjacency.get(p.id) ?? []) {
        const n = this.ports.get(nId);
        if (n && n.status === 'active') count++;
      }
      p.activeNeighbors = count;
    }
  }

  public computeBoycottVolume(): number {
    let sum = 0;
    let activeCount = 0;
    for (const p of this.ports.values()) {
      if (p.status !== 'collapsed') {
        sum += p.boycott;
        if (p.status === 'active') activeCount++;
      }
    }
    const baseAvg = sum / this.ports.size;
    const solidarityBonus = activeCount >= 9 ? 4 : activeCount >= 6 ? 2 : 0;
    return Math.min(100, Math.round(baseAvg + solidarityBonus));
  }

  public getSnapshot(): SimSnapshot {
    const stage = this.getStage();
    let activePorts = 0;
    let collapsedPorts = 0;
    for (const p of this.ports.values()) {
      if (p.status === 'active') activePorts++;
      if (p.status === 'collapsed') collapsedPorts++;
    }
    const sel = this.selectedPortId ? this.ports.get(this.selectedPortId) : undefined;
    return {
      screen: this.screen,
      score: this.score,
      lives: Math.max(0, 5 - collapsedPorts),
      stageIndex: this.stageIndex,
      stageName: stage.actName,
      yearLabel: stage.yearLabel,
      boycottVolume: this.computeBoycottVolume(),
      threshold: stage.threshold,
      tradeSupport: Math.round(this.tradeSupport),
      ink: this.ink,
      maxInk: this.maxInk,
      activePorts,
      collapsedPorts,
      dispatchesCompleted: this.dispatchesCompleted,
      leaksTriggered: this.leaksTriggered,
      selectedPortId: this.selectedPortId,
      dispatchMode: this.dispatchMode,
      player: {
        x: sel ? sel.u : 0.5,
        y: sel ? sel.v : 0.5,
        selectedPortId: this.selectedPortId,
        ink: this.ink,
      },
    };
  }
}

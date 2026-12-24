import {
  ACTION_COSTS,
  CHECKPOINT_CONFIGS,
  CITY_CONFIGS,
  HISTORICAL_DISPATCHES,
  HISTORICAL_PHASES,
  formatHistoricalDate,
} from '../data/campaign';
import {
  ActionId,
  CheckpointId,
  CheckpointState,
  CityId,
  CityNodeState,
  GameScreen,
  GameSnapshot,
  MarchPacket,
  NodeId,
  SimFeedbackEvent,
  TickerItem,
} from '../types';

const CITY_IDS: CityId[] = ['warsaw', 'budapest', 'prague', 'leipzig'];
const CHECKPOINT_IDS: CheckpointId[] = ['bornholmer', 'charlie', 'oberbaum'];

export function isCityId(id: NodeId): id is CityId {
  return (CITY_IDS as string[]).includes(id);
}

export function isCheckpointId(id: NodeId): id is CheckpointId {
  return (CHECKPOINT_IDS as string[]).includes(id);
}

export class TransitionSimulation {
  private screen: GameScreen = 'title';
  private won = false;
  private lossReason = '';
  private elapsed = 0;
  private momentum = 0;
  private tension = 14;
  private diplomacy = 65;
  private demonstrators = 12000;
  private deescalations = 0;
  private selectedNode: NodeId = 'leipzig';

  private cities!: Record<CityId, CityNodeState>;
  private checkpoints!: Record<CheckpointId, CheckpointState>;
  private marches: MarchPacket[] = [];
  private nextMarchId = 1;

  private ticker: TickerItem = {
    tag: 'DISPATCH',
    text: 'Autumn 1989: Select a capital city or Berlin checkpoint to guide the peaceful transition.',
    urgent: false,
  };

  private firedDispatches = new Set<number>();
  private eventCooldown = 7.5;
  private ambientMarchTimer = 1.6;
  private rngState = 19891109;
  private pendingEvents: SimFeedbackEvent[] = [];

  constructor() {
    this.reset('title');
  }

  private rand(): number {
    // Deterministic LCG for reproducible pf-playtest simulations
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 4294967296;
  }

  reset(nextScreen: GameScreen): void {
    this.screen = nextScreen;
    this.won = false;
    this.lossReason = '';
    this.elapsed = 0;
    this.momentum = 6;
    this.tension = 14;
    this.diplomacy = 68;
    this.demonstrators = 18000;
    this.deescalations = 0;
    this.selectedNode = 'leipzig';
    this.marches = [];
    this.nextMarchId = 1;
    this.firedDispatches.clear();
    this.eventCooldown = 6.5;
    this.ambientMarchTimer = 1.2;
    this.rngState = 19891109;
    this.pendingEvents = [];

    const cities = {} as Record<CityId, CityNodeState>;
    for (const cfg of CITY_CONFIGS) {
      cities[cfg.id] = {
        id: cfg.id,
        name: cfg.name,
        subtitle: cfg.subtitle,
        x: cfg.x,
        y: cfg.y,
        pressure: cfg.initialPressure,
        demonstrators: Math.round(cfg.initialPressure * 180),
        stalled: false,
        stallTimer: 0,
        cooldown: 0,
        pulse: 0,
      };
    }
    this.cities = cities;

    const checkpoints = {} as Record<CheckpointId, CheckpointState>;
    for (const cfg of CHECKPOINT_CONFIGS) {
      checkpoints[cfg.id] = {
        id: cfg.id,
        name: cfg.name,
        shortName: cfg.shortName,
        subtitle: cfg.subtitle,
        x: cfg.x,
        y: cfg.y,
        queue: cfg.id === 'bornholmer' ? 28 : cfg.id === 'charlie' ? 22 : 18,
        peacefulProgress: 8,
        frozen: false,
        freezeTimer: 0,
        opened: false,
        cooldown: 0,
        pulse: 0,
      };
    }
    this.checkpoints = checkpoints;

    this.ticker = {
      tag: 'AUTUMN 1989',
      text: 'Glasnost signals stir Eastern Europe. Coordinate marches from Warsaw, Budapest, Prague & Leipzig.',
      urgent: false,
    };

    // Seed two initial ambient marches so the map is immediately alive
    this.spawnMarch('budapest', 'prague', 4, false);
    this.spawnMarch('leipzig', 'bornholmer', 5, false);
  }

  start(): void {
    this.reset('playing');
  }

  selectNode(id: NodeId): void {
    this.selectedNode = id;
  }

  drainEvents(): SimFeedbackEvent[] {
    if (this.pendingEvents.length === 0) return [];
    const out = this.pendingEvents;
    this.pendingEvents = [];
    return out;
  }

  private pushEvent(ev: SimFeedbackEvent): void {
    this.pendingEvents.push(ev);
  }

  private spawnMarch(from: NodeId, to: NodeId, strength: number, isBreakthrough: boolean): void {
    this.marches.push({
      id: this.nextMarchId++,
      from,
      to,
      progress: 0,
      speed: isBreakthrough ? 0.42 : 0.31,
      strength,
      isBreakthrough,
    });
  }

  triggerAction(action: ActionId): boolean {
    if (this.screen !== 'playing') return false;
    const cost = ACTION_COSTS[action];
    if (this.diplomacy < cost) return false;

    if (action === 'coordinate_march' && isCityId(this.selectedNode)) {
      const city = this.cities[this.selectedNode];
      if (city.cooldown > 0) return false;
      this.diplomacy -= cost;
      city.cooldown = 2.6;
      city.pulse = 1.0;
      city.pressure = Math.min(100, city.pressure + 16);
      city.demonstrators += 8500;
      this.demonstrators += 8500;
      this.momentum = Math.min(100, this.momentum + 5.5);

      if (city.stalled) {
        city.stalled = false;
        city.stallTimer = 0;
        this.tension = Math.max(0, this.tension - 5);
      }

      const cfg = CITY_CONFIGS.find((c) => c.id === city.id)!;
      for (const target of cfg.targets) {
        this.spawnMarch(city.id, target, 12, false);
      }

      this.ticker = {
        tag: city.name.toUpperCase(),
        text: `Peaceful candlelight march dispatched from ${city.name} along domino routes!`,
        urgent: false,
      };
      this.pushEvent({
        type: 'march',
        nodeId: city.id,
        label: '+MARCH COLUMN',
        color: '#ffd98a',
      });
      this.checkVictory();
      return true;
    }

    if (action === 'spark_breakthrough' && isCityId(this.selectedNode)) {
      const city = this.cities[this.selectedNode];
      if (city.cooldown > 0) return false;
      this.diplomacy -= cost;
      city.cooldown = 4.2;
      city.pulse = 1.0;
      const wasStalled = city.stalled;
      city.stalled = false;
      city.stallTimer = 0;
      city.pressure = Math.min(100, city.pressure + 26);
      city.demonstrators += 16000;
      this.demonstrators += 16000;
      this.momentum = Math.min(100, this.momentum + (wasStalled ? 11 : 8.5));
      this.tension = Math.max(0, this.tension - (wasStalled ? 12 : 7));

      const cfg = CITY_CONFIGS.find((c) => c.id === city.id)!;
      for (const target of cfg.targets) {
        this.spawnMarch(city.id, target, 18, true);
      }

      this.ticker = {
        tag: 'BREAKTHROUGH',
        text: `${city.name} sparks a Glasnost civic breakthrough—domino momentum surges toward Berlin!`,
        urgent: false,
      };
      this.pushEvent({
        type: 'breakthrough',
        nodeId: city.id,
        label: wasStalled ? 'STALL CLEARED!' : 'BREAKTHROUGH!',
        color: '#72c8e8',
      });
      this.checkVictory();
      return true;
    }

    if (action === 'reroute_marchers' && isCheckpointId(this.selectedNode)) {
      const cp = this.checkpoints[this.selectedNode];
      if (cp.cooldown > 0 || cp.opened || cp.queue < 10) return false;
      this.diplomacy -= cost;
      cp.cooldown = 2.4;
      cp.pulse = 1.0;

      // Find least crowded other checkpoint
      const others = CHECKPOINT_IDS.filter((id) => id !== cp.id).map((id) => this.checkpoints[id]);
      others.sort((a, b) => (a.opened ? -100 : a.queue) - (b.opened ? -100 : b.queue));
      const dest = others[0];

      const transfer = Math.min(34, cp.queue * 0.55);
      cp.queue = Math.max(0, cp.queue - transfer);
      if (!dest.opened) {
        dest.queue = Math.min(92, dest.queue + transfer * 0.65);
        dest.peacefulProgress = Math.min(100, dest.peacefulProgress + 9);
      }
      cp.peacefulProgress = Math.min(100, cp.peacefulProgress + 8);
      this.tension = Math.max(0, this.tension - 9);
      this.momentum = Math.min(100, this.momentum + 3.5);
      this.spawnMarch(cp.id, dest.id, 8, false);

      this.ticker = {
        tag: 'REROUTED',
        text: `Marchers smoothly rerouted from ${cp.shortName} toward ${dest.shortName}, easing queue pressure.`,
        urgent: false,
      };
      this.pushEvent({
        type: 'reroute',
        nodeId: cp.id,
        label: 'QUEUE EASED',
        color: '#5cd69a',
      });
      this.checkCheckpointsOpen();
      this.checkVictory();
      return true;
    }

    if (action === 'diplomatic_gesture' && isCheckpointId(this.selectedNode)) {
      const cp = this.checkpoints[this.selectedNode];
      if (cp.cooldown > 0 || cp.opened) return false;
      this.diplomacy -= cost;
      cp.cooldown = 3.2;
      cp.pulse = 1.0;

      const wasFrozen = cp.frozen;
      cp.frozen = false;
      cp.freezeTimer = 0;
      cp.queue = Math.max(0, cp.queue - (wasFrozen ? 24 : 14));
      cp.peacefulProgress = Math.min(100, cp.peacefulProgress + (wasFrozen ? 26 : 16));
      this.tension = Math.max(0, this.tension - (wasFrozen ? 18 : 10));
      this.momentum = Math.min(100, this.momentum + (wasFrozen ? 9.5 : 5.5));
      this.demonstrators += wasFrozen ? 14000 : 6000;
      if (wasFrozen) {
        this.deescalations += 1;
      }

      this.ticker = {
        tag: wasFrozen ? 'DE-ESCALATED' : 'DIPLOMACY',
        text: wasFrozen
          ? `Bold diplomatic gesture at ${cp.name} calms frozen guards—crowds offer candles in peace!`
          : `Civic observers calm the line at ${cp.name}, building peaceful readiness.`,
        urgent: false,
      };
      this.pushEvent({
        type: 'diplomacy',
        nodeId: cp.id,
        label: wasFrozen ? 'GUARDS CALMED!' : '+PEACEFUL CALM',
        color: '#ffd98a',
      });
      this.checkCheckpointsOpen();
      this.checkVictory();
      return true;
    }

    return false;
  }

  step(rawDt: number): void {
    const dt = Math.min(Math.max(rawDt, 0), 0.1);
    if (dt <= 0) return;

    if (this.screen === 'title') {
      this.elapsed += dt;
      this.stepMarches(dt, true);
      this.ambientMarchTimer -= dt;
      if (this.ambientMarchTimer <= 0) {
        this.ambientMarchTimer = 2.4;
        const cfg = CITY_CONFIGS[Math.floor(this.rand() * CITY_CONFIGS.length)];
        const target = cfg.targets[Math.floor(this.rand() * cfg.targets.length)];
        this.spawnMarch(cfg.id, target, 4, false);
      }
      return;
    }

    if (this.screen !== 'playing') {
      this.stepMarches(dt, true);
      return;
    }

    this.elapsed += dt;

    // Regenerate diplomacy energy
    this.diplomacy = Math.min(100, this.diplomacy + 8.5 * dt);

    // Passive candlelight momentum & city updates
    let activeCityCount = 0;
    let stalledCount = 0;
    for (const id of CITY_IDS) {
      const city = this.cities[id];
      city.cooldown = Math.max(0, city.cooldown - dt);
      city.pulse = Math.max(0, city.pulse - dt * 1.4);
      if (city.stalled) {
        stalledCount += 1;
        city.stallTimer += dt;
        city.pressure = Math.max(10, city.pressure - 1.5 * dt);
      } else {
        activeCityCount += 1;
        city.pressure = Math.min(100, city.pressure + 1.4 * dt);
        city.demonstrators += Math.round(90 * dt);
      }
    }

    // Gentle baseline momentum from non-stalled cities
    this.momentum = Math.min(100, this.momentum + activeCityCount * 0.24 * dt);
    this.demonstrators += Math.round(activeCityCount * 110 * dt);

    // Checkpoint queues, freeze-ups, and tension calculation
    let tensionDelta = -0.65; // Natural calm baseline when everything is well-managed
    let frozenCount = 0;
    let overloadedCount = 0;

    for (const id of CHECKPOINT_IDS) {
      const cp = this.checkpoints[id];
      cp.cooldown = Math.max(0, cp.cooldown - dt);
      cp.pulse = Math.max(0, cp.pulse - dt * 1.4);

      if (cp.opened) {
        cp.queue = Math.max(0, cp.queue - 12 * dt);
        continue;
      }

      // Crowds naturally gather faster as momentum climbs
      const gatherRate = 1.6 + (this.momentum / 100) * 2.4;
      cp.queue = Math.min(100, cp.queue + gatherRate * dt);

      if (cp.frozen) {
        frozenCount += 1;
        cp.freezeTimer += dt;
        cp.queue = Math.min(100, cp.queue + 2.5 * dt);
        tensionDelta += 3.6 + Math.min(2.2, cp.freezeTimer * 0.14);
      } else if (cp.queue > 75) {
        overloadedCount += 1;
        tensionDelta += 2.2;
      } else {
        // Calm queues slowly advance peaceful readiness
        cp.peacefulProgress = Math.min(100, cp.peacefulProgress + (0.65 + (cp.queue / 100) * 0.9) * dt);
      }
    }

    if (stalledCount > 0) {
      tensionDelta += stalledCount * 1.15;
    }

    this.tension = Math.max(0, Math.min(100, this.tension + tensionDelta * dt));

    // Advance traveling candlelight march columns
    this.stepMarches(dt, false);

    // Periodic ambient marches from high-pressure cities
    this.ambientMarchTimer -= dt;
    if (this.ambientMarchTimer <= 0) {
      this.ambientMarchTimer = 3.8;
      const ready = CITY_IDS.map((id) => this.cities[id]).filter((c) => !c.stalled && c.pressure >= 45);
      if (ready.length > 0) {
        const pick = ready[Math.floor(this.rand() * ready.length)];
        const cfg = CITY_CONFIGS.find((c) => c.id === pick.id)!;
        const target = cfg.targets[Math.floor(this.rand() * cfg.targets.length)];
        this.spawnMarch(pick.id, target, 6, false);
      }
    }

    // Trigger dynamic challenges (guard freeze-ups & negotiation stalls)
    this.eventCooldown -= dt;
    if (this.eventCooldown <= 0) {
      this.triggerDynamicChallenge(frozenCount, stalledCount);
      this.eventCooldown = Math.max(6.2, 10.5 - (this.momentum / 100) * 3.5);
    }

    // Fire historical milestone ticker dispatches
    for (const disp of HISTORICAL_DISPATCHES) {
      if (this.momentum >= disp.threshold && !this.firedDispatches.has(disp.threshold)) {
        this.firedDispatches.add(disp.threshold);
        if (frozenCount === 0) {
          this.ticker = { tag: disp.tag, text: disp.text, urgent: false };
        }
      }
    }

    this.checkCheckpointsOpen();
    this.checkVictory();

    // Loss condition: tension hits 100%
    if (this.screen === 'playing' && this.tension >= 100) {
      this.screen = 'gameover';
      this.won = false;
      this.lossReason =
        frozenCount > 0
          ? 'Border checkpoint guards remained frozen under pressure and talks deadlocked.'
          : overloadedCount > 0
            ? 'Overflowing border queues escalated tension beyond peaceful control.'
            : 'Stalled political negotiations pushed border tension to the breaking point.';
      this.ticker = {
        tag: 'DEADLOCK',
        text: this.lossReason,
        urgent: true,
      };
      this.pushEvent({ type: 'loss', label: 'BORDER DEADLOCK', color: '#ef5b5b' });
    }
  }

  private stepMarches(dt: number, ambientOnly: boolean): void {
    const remaining: MarchPacket[] = [];
    for (const m of this.marches) {
      m.progress += m.speed * dt;
      if (m.progress < 1) {
        remaining.push(m);
      } else if (!ambientOnly && this.screen === 'playing') {
        this.resolveMarchArrival(m);
      }
    }
    this.marches = remaining;
  }

  private resolveMarchArrival(m: MarchPacket): void {
    if (isCityId(m.to)) {
      const city = this.cities[m.to];
      city.pressure = Math.min(100, city.pressure + m.strength * 0.7);
      city.pulse = 0.75;
      if (m.isBreakthrough && city.stalled) {
        city.stalled = false;
        city.stallTimer = 0;
      }
      this.momentum = Math.min(100, this.momentum + (m.isBreakthrough ? 2.5 : 1.2));
    } else if (isCheckpointId(m.to)) {
      const cp = this.checkpoints[m.to];
      cp.pulse = 0.85;
      if (!cp.opened) {
        cp.queue = Math.min(100, cp.queue + m.strength * 0.95);
        if (!cp.frozen) {
          cp.peacefulProgress = Math.min(100, cp.peacefulProgress + m.strength * (m.isBreakthrough ? 1.25 : 0.9));
        }
        this.momentum = Math.min(100, this.momentum + (m.isBreakthrough ? 3.2 : 1.6));
      } else {
        this.momentum = Math.min(100, this.momentum + 1.8);
      }
    }
  }

  private triggerDynamicChallenge(frozenCount: number, stalledCount: number): void {
    const openCandidates = CHECKPOINT_IDS.map((id) => this.checkpoints[id]).filter(
      (cp) => !cp.opened && !cp.frozen && cp.queue >= 35
    );

    // Prefer triggering a guard freeze-up if none are currently frozen
    if (frozenCount === 0 && openCandidates.length > 0 && (this.rand() < 0.65 || stalledCount > 0)) {
      openCandidates.sort((a, b) => b.queue - a.queue);
      const target = openCandidates[0];
      target.frozen = true;
      target.freezeTimer = 0;
      target.pulse = 1.0;
      this.ticker = {
        tag: 'ALERT · FROZEN',
        text: `Guards at ${target.name} have frozen under crowd pressure! Select it & use Diplomatic Gesture!`,
        urgent: true,
      };
      this.pushEvent({
        type: 'freeze',
        nodeId: target.id,
        label: 'GUARDS FROZEN!',
        color: '#ef5b5b',
      });
      return;
    }

    // Otherwise stall a city's political talks
    if (stalledCount < 2) {
      const activeCities = CITY_IDS.map((id) => this.cities[id]).filter((c) => !c.stalled);
      if (activeCities.length > 0) {
        const pick = activeCities[Math.floor(this.rand() * activeCities.length)];
        pick.stalled = true;
        pick.stallTimer = 0;
        pick.pulse = 1.0;
        this.ticker = {
          tag: `${pick.name.toUpperCase()} STALLED`,
          text: `Negotiations stalled in ${pick.name}! Spark a Breakthrough or Coordinate a March.`,
          urgent: true,
        };
        this.pushEvent({
          type: 'stall',
          nodeId: pick.id,
          label: 'TALKS STALLED',
          color: '#f6b95c',
        });
      }
    }
  }

  private checkCheckpointsOpen(): void {
    for (const id of CHECKPOINT_IDS) {
      const cp = this.checkpoints[id];
      if (!cp.opened && !cp.frozen && cp.peacefulProgress >= 100) {
        cp.opened = true;
        cp.queue = Math.max(0, cp.queue - 40);
        cp.pulse = 1.0;
        this.tension = Math.max(0, this.tension - 16);
        this.momentum = Math.min(100, this.momentum + 14);
        this.demonstrators += 35000;
        this.ticker = {
          tag: 'GATE OPEN!',
          text: `${cp.name} lifts its barrier! Berliners cross peacefully beneath glowing candlelight!`,
          urgent: false,
        };
        this.pushEvent({
          type: 'gate_open',
          nodeId: cp.id,
          label: 'CHECKPOINT OPEN!',
          color: '#ffd98a',
        });
      }
    }
  }

  private checkVictory(): void {
    if (this.screen !== 'playing') return;
    const gatesOpened = CHECKPOINT_IDS.filter((id) => this.checkpoints[id].opened).length;
    if (gatesOpened === CHECKPOINT_IDS.length || this.momentum >= 100) {
      // Open all remaining checkpoints for the triumphant finale
      for (const id of CHECKPOINT_IDS) {
        this.checkpoints[id].opened = true;
        this.checkpoints[id].frozen = false;
        this.checkpoints[id].peacefulProgress = 100;
      }
      this.momentum = 100;
      this.screen = 'gameover';
      this.won = true;
      this.ticker = {
        tag: 'NOV 9, 1989',
        text: 'THE BERLIN WALL IS OPEN! Candles illuminate a reunited city without a single shot fired.',
        urgent: false,
      };
      this.pushEvent({ type: 'win', label: 'WALL OPENED!', color: '#ffd98a' });
    }
  }

  getSnapshot(): GameSnapshot {
    const dayProgress = Math.min(60, (this.momentum / 100) * 60);
    const gatesOpened = CHECKPOINT_IDS.filter((id) => this.checkpoints[id].opened).length;

    let phaseLabel = HISTORICAL_PHASES[0].label;
    for (const phase of HISTORICAL_PHASES) {
      if (this.momentum >= phase.minMomentum) {
        phaseLabel = phase.label;
      }
    }

    return {
      screen: this.screen,
      won: this.won,
      lossReason: this.lossReason,
      elapsed: this.elapsed,
      dayProgress,
      dateLabel: formatHistoricalDate(dayProgress),
      phaseLabel,
      momentum: Math.round(this.momentum * 10) / 10,
      tension: Math.round(this.tension * 10) / 10,
      diplomacy: Math.round(this.diplomacy),
      score: this.demonstrators,
      lives: Math.max(0, Math.round(100 - this.tension)),
      gatesOpened,
      deescalations: this.deescalations,
      selectedNode: this.selectedNode,
      cities: this.cities,
      checkpoints: this.checkpoints,
      marches: this.marches,
      ticker: this.ticker,
      player: {
        selectedNode: this.selectedNode,
        diplomacy: Math.round(this.diplomacy),
      },
    };
  }
}

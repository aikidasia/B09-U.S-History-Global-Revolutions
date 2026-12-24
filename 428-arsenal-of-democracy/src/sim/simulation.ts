import EventEmitter from 'eventemitter3';
import {
  BAY_CONFIGS,
  DAY_NIGHT_CYCLE_SECONDS,
  MILESTONES,
  PRODUCTS,
  SECONDS_PER_MONTH,
  TOTAL_MONTHS,
  buildConvoySchedule,
} from '../config';
import {
  BayState,
  ConvoyOrder,
  InspectionChallenge,
  MilestoneEvent,
  ProductType,
  RationLevel,
  SimulationState,
} from '../types';

export interface SimEvents {
  'state-changed': [SimulationState];
  'unit-completed': [{ bayId: number; product: ProductType; totalWarUnits: number }];
  'retool-started': [{ bayId: number; target: ProductType }];
  'retool-finished': [{ bayId: number; product: ProductType }];
  'scrap-drive': [{ steel: number; aluminum: number; rubber: number }];
  'workers-trained': [{ added: number; total: number }];
  'fepc-enacted': [{ level: number }];
  'convoy-resolved': [{ convoy: ConvoyOrder; success: boolean }];
  'milestone': [MilestoneEvent];
  'inspection-triggered': [InspectionChallenge];
  'inspection-resolved': [{ passed: boolean; unitNumber: number }];
  'gameover': [SimulationState];
}

export class ArsenalSimulation extends EventEmitter<SimEvents> {
  public state: SimulationState;
  private convoys: ConvoyOrder[] = [];
  private triggeredMilestones = new Set<number>();
  private depotTickAccum = 0;

  constructor() {
    super();
    this.state = this.createInitialState('title');
  }

  private createInitialState(screen: 'title' | 'playing'): SimulationState {
    this.convoys = buildConvoySchedule();
    this.triggeredMilestones.clear();
    this.depotTickAccum = 0;

    const bays: BayState[] = BAY_CONFIGS.map((cfg) => ({
      id: cfg.id,
      name: cfg.name,
      shortName: cfg.shortName,
      product: cfg.initialProduct,
      retoolingTo: null,
      retoolProgress: 0,
      buildProgress: 0.15 + cfg.id * 0.12,
      unitsBuilt: 0,
      assignedWorkers: PRODUCTS[cfg.initialProduct].workersNeeded,
      workersNeeded: PRODUCTS[cfg.initialProduct].workersNeeded,
      efficiency: 1,
      stalledReason: null,
    }));

    const st: SimulationState = {
      screen,
      paused: false,
      speed: 1,
      elapsedSeconds: 0,
      monthFloat: 0,
      currentMonth: 0,
      year: 1939,
      monthIndex: 0,
      timeOfDay: 0.12,
      isNight: false,
      nightShiftsActive: false,

      steel: 190,
      aluminum: 125,
      rubber: 115,
      morale: 86,
      readiness: 55,
      score: 0,

      trainedWorkers: 13,
      maxWorkers: 18,
      fepcUnlocked: false,
      fepcLevel: 0,
      civilianAutoHalted: false,
      rationLevel: 'standard',

      scrapDriveCooldown: 0,
      trainWorkerCooldown: 0,

      shipsLaunched: 0,
      bombersBuilt: 0,
      trucksBuilt: 0,
      carsBuilt: 0,
      totalWarUnits: 0,
      inspectionsPassed: 0,
      inspectionsTotal: 0,
      convoysDelivered: 0,
      convoysTotal: this.convoys.length,

      selectedBayId: null,
      bays,
      activeConvoy: this.convoys[0] ?? null,
      activeDispatch: MILESTONES[0],
      dispatchTimer: 8.5,
      pendingInspection: null,

      outcome: 'none',
      grade: 'B',
      outcomeSummary: '',
    };

    this.triggeredMilestones.add(0);
    this.rebalanceWorkers(st);
    return st;
  }

  public startNewCampaign(): void {
    this.state = this.createInitialState('playing');
    this.emit('milestone', MILESTONES[0]);
    this.emit('state-changed', this.state);
  }

  public setPaused(paused: boolean): void {
    if (this.state.screen !== 'playing') return;
    this.state.paused = paused;
    this.emit('state-changed', this.state);
  }

  public togglePause(): void {
    this.setPaused(!this.state.paused);
  }

  public setSpeed(speed: 1 | 2): void {
    this.state.speed = speed;
    if (this.state.paused && this.state.screen === 'playing') {
      this.state.paused = false;
    }
    this.emit('state-changed', this.state);
  }

  public selectBay(bayId: number | null): void {
    this.state.selectedBayId = bayId;
    this.emit('state-changed', this.state);
  }

  public setRationLevel(level: RationLevel): void {
    if (this.state.screen !== 'playing') return;
    this.state.rationLevel = level;
    this.emit('state-changed', this.state);
  }

  public toggleNightShifts(): void {
    if (this.state.screen !== 'playing') return;
    this.state.nightShiftsActive = !this.state.nightShiftsActive;
    this.emit('state-changed', this.state);
  }

  public retoolBay(bayId: number, target: ProductType): boolean {
    if (this.state.screen !== 'playing') return false;
    const bay = this.state.bays[bayId];
    const cfg = BAY_CONFIGS[bayId];
    if (!bay || !cfg) return false;
    if (!cfg.allowedProducts.includes(target)) return false;
    if (target === 'car' && this.state.civilianAutoHalted) return false;
    if (bay.product === target && !bay.retoolingTo) return false;
    if (bay.retoolingTo === target) return false;

    const cost = PRODUCTS[target].retoolCost;
    if (
      this.state.steel < cost.steel ||
      this.state.aluminum < cost.aluminum ||
      this.state.rubber < cost.rubber
    ) {
      return false;
    }

    this.state.steel -= cost.steel;
    this.state.aluminum -= cost.aluminum;
    this.state.rubber -= cost.rubber;
    bay.retoolingTo = target;
    bay.retoolProgress = 0;
    bay.buildProgress = 0;
    bay.stalledReason = null;

    this.rebalanceWorkers(this.state);
    this.emit('retool-started', { bayId, target });
    this.emit('state-changed', this.state);
    return true;
  }

  public triggerScrapDrive(): boolean {
    if (this.state.screen !== 'playing') return false;
    if (this.state.scrapDriveCooldown > 0) return false;

    const hasDepot = this.state.bays.some((b) => b.product === 'depot' && !b.retoolingTo);
    const mult = hasDepot ? 1.35 : 1.0;
    const steelGain = Math.round(52 * mult);
    const alumGain = Math.round(32 * mult);
    const rubberGain = Math.round(30 * mult);

    this.state.steel += steelGain;
    this.state.aluminum += alumGain;
    this.state.rubber += rubberGain;
    this.state.morale = Math.min(100, this.state.morale + 2.5);
    this.state.scrapDriveCooldown = hasDepot ? 11 : 15;
    this.state.score += 25;

    this.emit('scrap-drive', { steel: steelGain, aluminum: alumGain, rubber: rubberGain });
    this.emit('state-changed', this.state);
    return true;
  }

  public trainWelders(): boolean {
    if (this.state.screen !== 'playing') return false;
    if (this.state.trainWorkerCooldown > 0) return false;
    if (this.state.trainedWorkers >= this.state.maxWorkers) return false;

    const add = Math.min(3, this.state.maxWorkers - this.state.trainedWorkers);
    this.state.trainedWorkers += add;
    this.state.trainWorkerCooldown = 10;
    this.state.morale = Math.min(100, this.state.morale + 3);
    this.state.score += 35;

    this.rebalanceWorkers(this.state);
    this.emit('workers-trained', { added: add, total: this.state.trainedWorkers });
    this.emit('state-changed', this.state);
    return true;
  }

  public enactFepc(): boolean {
    if (this.state.screen !== 'playing') return false;
    if (this.state.fepcLevel >= 2) return false;

    this.state.fepcLevel += 1;
    this.state.fepcUnlocked = true;
    this.state.maxWorkers += 6;
    this.state.trainedWorkers = Math.min(this.state.maxWorkers, this.state.trainedWorkers + 4);
    this.state.morale = Math.min(100, this.state.morale + 5);
    this.state.readiness = Math.min(100, this.state.readiness + 4);
    this.state.score += 120;

    this.rebalanceWorkers(this.state);
    this.emit('fepc-enacted', { level: this.state.fepcLevel });
    this.emit('state-changed', this.state);
    return true;
  }

  public resolveInspection(zoneId: number): void {
    const challenge = this.state.pendingInspection;
    if (!challenge) return;

    const chosen = challenge.zones.find((z) => z.id === zoneId);
    const passed = Boolean(chosen?.isFlawed);
    this.state.inspectionsTotal += 1;

    if (passed) {
      this.state.inspectionsPassed += 1;
      this.state.readiness = Math.min(100, this.state.readiness + 5);
      this.state.morale = Math.min(100, this.state.morale + 3);
      this.state.score += 150;
    } else {
      this.state.readiness = Math.max(0, this.state.readiness - 6);
      this.state.morale = Math.max(0, this.state.morale - 3);
    }

    const unitNumber = challenge.unitNumber;
    this.state.pendingInspection = null;
    this.emit('inspection-resolved', { passed, unitNumber });
    this.emit('state-changed', this.state);
  }

  public step(rawDtSeconds: number): void {
    const dt = Math.min(Math.max(rawDtSeconds, 0), 0.1);
    const st = this.state;

    // On title screen, animate gentle ambient day/night cycle and bay motion without advancing campaign
    if (st.screen === 'title') {
      st.timeOfDay = (st.timeOfDay + dt / (DAY_NIGHT_CYCLE_SECONDS * 1.4)) % 1;
      st.isNight = st.timeOfDay >= 0.56;
      for (const bay of st.bays) {
        bay.buildProgress = (bay.buildProgress + dt * 0.14) % 1;
      }
      return;
    }

    if (st.screen !== 'playing' || st.paused || st.pendingInspection) {
      return;
    }

    const simDt = dt * st.speed;
    st.elapsedSeconds += simDt;

    // Cooldowns & dispatch banner timer
    st.scrapDriveCooldown = Math.max(0, st.scrapDriveCooldown - simDt);
    st.trainWorkerCooldown = Math.max(0, st.trainWorkerCooldown - simDt);
    if (st.dispatchTimer > 0) {
      st.dispatchTimer = Math.max(0, st.dispatchTimer - dt);
      if (st.dispatchTimer === 0) {
        st.activeDispatch = null;
      }
    }

    // Day/Night cycle
    st.timeOfDay = (st.timeOfDay + simDt / DAY_NIGHT_CYCLE_SECONDS) % 1;
    st.isNight = st.timeOfDay >= 0.55;

    // Timeline advancement (1939..1943)
    const prevMonth = st.currentMonth;
    st.monthFloat = Math.min(TOTAL_MONTHS, st.monthFloat + simDt / SECONDS_PER_MONTH);
    st.currentMonth = Math.min(TOTAL_MONTHS - 1, Math.floor(st.monthFloat));
    st.year = 1939 + Math.floor(st.currentMonth / 12);
    st.monthIndex = st.currentMonth % 12;

    if (st.currentMonth > prevMonth) {
      this.onMonthAdvanced(st.currentMonth);
    }

    // Passive material supply from rationing & domestic output
    const rationRates: Record<RationLevel, { steel: number; alum: number; rubber: number; morale: number }> = {
      light: { steel: 3.4, alum: 2.0, rubber: 1.8, morale: 0.75 },
      standard: { steel: 5.4, alum: 3.3, rubber: 2.9, morale: 0.08 },
      strict: { steel: 8.2, alum: 5.2, rubber: 4.5, morale: -0.95 },
    };
    const r = rationRates[st.rationLevel];
    st.steel += r.steel * simDt;
    st.aluminum += r.alum * simDt;
    st.rubber += r.rubber * simDt;

    // Night shift fatigue vs FEPC relief
    let moraleDelta = r.morale;
    if (st.nightShiftsActive && st.isNight) {
      moraleDelta -= st.fepcLevel > 0 ? 0.32 : 0.62;
    }
    st.morale = Math.max(0, Math.min(100, st.morale + moraleDelta * simDt));

    // Workforce distribution & bay production
    this.rebalanceWorkers(st);

    const nightSpeedFactor = st.isNight
      ? st.nightShiftsActive
        ? 1.42
        : 0.48
      : 1.0;
    const fepcBonus = 1 + st.fepcLevel * 0.14;
    const moraleFactor = st.morale < 30 ? 0.72 : st.morale > 75 ? 1.08 : 1.0;

    for (const bay of st.bays) {
      const staffRatio = bay.workersNeeded > 0 ? bay.assignedWorkers / bay.workersNeeded : 1;
      const eff = Math.max(0.25, staffRatio) * nightSpeedFactor * fepcBonus * moraleFactor;
      bay.efficiency = eff;

      if (bay.retoolingTo) {
        const targetSpec = PRODUCTS[bay.retoolingTo];
        bay.retoolProgress += (simDt * eff) / targetSpec.retoolSeconds;
        if (bay.retoolProgress >= 1) {
          bay.product = bay.retoolingTo;
          bay.retoolingTo = null;
          bay.retoolProgress = 0;
          bay.buildProgress = 0;
          bay.stalledReason = null;
          this.rebalanceWorkers(st);
          this.emit('retool-finished', { bayId: bay.id, product: bay.product });
        }
        continue;
      }

      const spec = PRODUCTS[bay.product];

      if (bay.product === 'depot') {
        bay.stalledReason = staffRatio < 0.75 ? 'Low Staff' : null;
        bay.buildProgress += (simDt * eff) / spec.buildSeconds;
        this.depotTickAccum += simDt * eff;
        if (bay.buildProgress >= 1) {
          bay.buildProgress -= 1;
          bay.unitsBuilt += 1;
          st.steel += 16;
          st.aluminum += 10;
          st.rubber += 11;
          st.score += spec.scoreValue;
          this.emit('unit-completed', {
            bayId: bay.id,
            product: 'depot',
            totalWarUnits: st.totalWarUnits,
          });
        }
        continue;
      }

      // Check material availability when starting/completing a unit
      if (bay.buildProgress >= 0.92) {
        const cost = spec.unitCost;
        if (st.steel < cost.steel || st.aluminum < cost.aluminum || st.rubber < cost.rubber) {
          bay.buildProgress = 0.92;
          if (st.steel < cost.steel) bay.stalledReason = 'Need Steel';
          else if (st.aluminum < cost.aluminum) bay.stalledReason = 'Need Alum';
          else bay.stalledReason = 'Need Rubber';
          continue;
        }
      }

      bay.stalledReason = staffRatio < 0.7 ? 'Labor Shortage' : null;
      bay.buildProgress += (simDt * eff) / spec.buildSeconds;

      if (bay.buildProgress >= 1) {
        const cost = spec.unitCost;
        st.steel = Math.max(0, st.steel - cost.steel);
        st.aluminum = Math.max(0, st.aluminum - cost.aluminum);
        st.rubber = Math.max(0, st.rubber - cost.rubber);
        bay.buildProgress = 0;
        bay.unitsBuilt += 1;
        st.score += spec.scoreValue;

        if (bay.product === 'car') {
          st.carsBuilt += 1;
          st.morale = Math.min(100, st.morale + 2.2);
        } else if (bay.product === 'truck') {
          st.trucksBuilt += 1;
          st.totalWarUnits += 1;
          this.creditConvoy('truck');
        } else if (bay.product === 'bomber') {
          st.bombersBuilt += 1;
          st.totalWarUnits += 1;
          this.creditConvoy('bomber');
        } else if (bay.product === 'ship') {
          st.shipsLaunched += 1;
          st.totalWarUnits += 1;
          this.creditConvoy('ship');
        }

        this.emit('unit-completed', {
          bayId: bay.id,
          product: bay.product,
          totalWarUnits: st.totalWarUnits,
        });

        // Every 10th war unit triggers structural hull/airframe inspection!
        if (spec.warUnit && st.totalWarUnits > 0 && st.totalWarUnits % 10 === 0) {
          this.triggerInspection(bay.id, spec.label, st.totalWarUnits);
        }
      }
    }

    // Check early defeat or Dec 1943 campaign completion
    if (st.morale <= 0) {
      this.finishCampaign('defeat', 'Home-front morale collapsed under excessive rationing and fatigue.');
      return;
    }
    if (st.readiness <= 0) {
      this.finishCampaign('defeat', 'Allied convoy lines collapsed due to severe production delays.');
      return;
    }
    if (st.monthFloat >= TOTAL_MONTHS) {
      this.resolveCurrentConvoyIfDue(TOTAL_MONTHS);
      const won = st.readiness >= 50 && st.convoysDelivered >= 3;
      const summary = won
        ? 'American factories outproduced the Axis! Liberty ships, bombers, and supply convoys turned the tide.'
        : '1943 ended with key Lend-Lease convoys delayed. Retool earlier and expand FEPC labor to hit peak output.';
      this.finishCampaign(won ? 'victory' : 'defeat', summary);
      return;
    }

    this.emit('state-changed', st);
  }

  private onMonthAdvanced(month: number): void {
    const st = this.state;

    // Historical milestones
    for (const ms of MILESTONES) {
      if (ms.month <= month && !this.triggeredMilestones.has(ms.month)) {
        this.triggeredMilestones.add(ms.month);
        st.activeDispatch = ms;
        st.dispatchTimer = 9.5;
        if (ms.unlocksFepc) {
          st.fepcUnlocked = true;
        }
        if (ms.haltsCivilianCars) {
          st.civilianAutoHalted = true;
          for (const bay of st.bays) {
            if (bay.product === 'car' && !bay.retoolingTo) {
              bay.retoolingTo = 'truck';
              bay.retoolProgress = 0;
              bay.buildProgress = 0;
            }
          }
        }
        this.emit('milestone', ms);
      }
    }

    this.resolveCurrentConvoyIfDue(month);
  }

  private creditConvoy(type: 'truck' | 'bomber' | 'ship'): void {
    const convoy = this.state.activeConvoy;
    if (!convoy || convoy.completed || convoy.missed) return;

    if (type === 'truck' && convoy.deliveredTrucks < convoy.requiredTrucks) {
      convoy.deliveredTrucks += 1;
    } else if (type === 'bomber' && convoy.deliveredBombers < convoy.requiredBombers) {
      convoy.deliveredBombers += 1;
    } else if (type === 'ship' && convoy.deliveredShips < convoy.requiredShips) {
      convoy.deliveredShips += 1;
    }

    if (
      convoy.deliveredTrucks >= convoy.requiredTrucks &&
      convoy.deliveredBombers >= convoy.requiredBombers &&
      convoy.deliveredShips >= convoy.requiredShips
    ) {
      this.completeConvoy(convoy, true);
    }
  }

  private resolveCurrentConvoyIfDue(month: number): void {
    const convoy = this.state.activeConvoy;
    if (!convoy || convoy.completed || convoy.missed) return;
    if (month > convoy.dueMonth) {
      this.completeConvoy(convoy, false);
    }
  }

  private completeConvoy(convoy: ConvoyOrder, success: boolean): void {
    if (success) {
      convoy.completed = true;
      this.state.convoysDelivered += 1;
      this.state.readiness = Math.min(100, this.state.readiness + 12);
      this.state.morale = Math.min(100, this.state.morale + 5);
      this.state.score += 350;
    } else {
      convoy.missed = true;
      this.state.readiness = Math.max(0, this.state.readiness - 14);
      this.state.morale = Math.max(0, this.state.morale - 6);
    }

    const next = this.convoys.find((c) => !c.completed && !c.missed) ?? null;
    this.state.activeConvoy = next;
    this.emit('convoy-resolved', { convoy, success });
  }

  private triggerInspection(bayId: number, unitLabel: string, unitNumber: number): void {
    const flawIndex = (unitNumber / 10 + bayId) % 3;
    const zoneNames = [
      ['Bow Bulkhead', 'Midship Weld Seam', 'Stern Rudder Frame'],
      ['Port Wing Spar', 'Center Fuselage Rivets', 'Tail Stabilizer Mount'],
      ['Front Axle Weld', 'Chassis Frame Rail', 'Rear Cargo Hitch'],
    ];
    const setIdx = unitLabel.includes('Ship') ? 0 : unitLabel.includes('Bomber') ? 1 : 2;
    const labels = zoneNames[setIdx];

    const challenge: InspectionChallenge = {
      unitNumber,
      unitLabel,
      bayId,
      zones: labels.map((label, idx) => ({
        id: idx,
        label,
        reading: idx === flawIndex ? 'FRACTURE DETECTED' : 'SEAM INTEGRITY OK',
        isFlawed: idx === flawIndex,
      })),
    };

    this.state.pendingInspection = challenge;
    this.emit('inspection-triggered', challenge);
  }

  private rebalanceWorkers(st: SimulationState): void {
    let remaining = st.trainedWorkers;
    // Prioritize war-unit bays first, then retooling bays, then depot/cars
    const sorted = [...st.bays].sort((a, b) => {
      const aWar = PRODUCTS[a.retoolingTo ?? a.product].warUnit ? 1 : 0;
      const bWar = PRODUCTS[b.retoolingTo ?? b.product].warUnit ? 1 : 0;
      return bWar - aWar;
    });

    for (const bay of sorted) {
      const targetProd = bay.retoolingTo ?? bay.product;
      const needed = PRODUCTS[targetProd].workersNeeded;
      bay.workersNeeded = needed;
      const assign = Math.min(needed, remaining);
      bay.assignedWorkers = assign;
      remaining -= assign;
    }
  }

  private finishCampaign(outcome: 'victory' | 'defeat', summary: string): void {
    const st = this.state;
    st.screen = 'gameover';
    st.outcome = outcome;
    st.outcomeSummary = summary;

    const totalScore = st.score + Math.round(st.readiness * 10 + st.morale * 5);
    st.score = totalScore;

    if (outcome === 'defeat') {
      st.grade = st.convoysDelivered >= 2 ? 'C' : 'D';
    } else if (st.convoysDelivered >= 5 && st.readiness >= 85 && st.morale >= 65) {
      st.grade = 'S';
    } else if (st.convoysDelivered >= 4 && st.readiness >= 70) {
      st.grade = 'A';
    } else {
      st.grade = 'B';
    }

    this.emit('gameover', st);
    this.emit('state-changed', st);
  }
}

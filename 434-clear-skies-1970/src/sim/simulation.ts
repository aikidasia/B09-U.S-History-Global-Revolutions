import EventEmitter from 'eventemitter3';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import {
  COSTS,
  CRISIS_SITES,
  EMPLOYMENT_FLOOR,
  INITIAL_NODES,
  QUARTER_DURATION_SEC,
  TARGET_AIR,
  TARGET_WATER,
  TOTAL_QUARTERS,
  formatQuarter,
} from '../data/watershed';
import {
  MapNodeState,
  PolicyTool,
  SimulationState,
} from '../types';

export interface SimFeedbackEvent {
  text: string;
  color: string;
  nx: number;
  ny: number;
}

export class WatershedSim extends EventEmitter {
  public state: SimulationState;
  private violationCooldownQuarters = 1;
  private triggeredCrises = new Set<number>();
  private fishMilestoneAnnounced = false;
  private airMilestoneAnnounced = false;
  private waterMilestoneAnnounced = false;

  constructor() {
    super();
    this.state = this.createInitialState('title', 0);
  }

  async loadBestScore(): Promise<void> {
    const saved = await loadState<number>('clear_skies_1970_best', 0);
    if (Number.isFinite(saved) && saved > this.state.bestScore) {
      this.state.bestScore = saved;
      this.emit('stateChanged', this.state);
    }
  }

  private createInitialState(screen: 'title' | 'playing', bestScore: number): SimulationState {
    const nodes: MapNodeState[] = INITIAL_NODES.map((cfg) => ({
      ...cfg,
      factoryStatus: 'polluting',
      statusTimerQuarters: 0,
      level: 0,
      maxLevel: cfg.type === 'highway' ? 2 : cfg.type === 'farmland' || cfg.type === 'treatment_pad' ? 1 : 0,
    }));

    return {
      screen,
      won: false,
      endReason: '',
      airQuality: 34,
      riverClarity: 30,
      employment: 82,
      budget: 450,
      quarterIndex: 0,
      quarterProgress: 0,
      speed: 1,
      selectedTool: null,
      nodes,
      activeCrisis: null,
      crisesResolved: 0,
      violationsHandled: 0,
      standardsDeployed: 0,
      score: 0,
      bestScore,
    };
  }

  startNewTerm(): void {
    this.violationCooldownQuarters = 1;
    this.triggeredCrises.clear();
    this.fishMilestoneAnnounced = false;
    this.airMilestoneAnnounced = false;
    this.waterMilestoneAnnounced = false;
    this.state = this.createInitialState('playing', this.state.bestScore);
    this.emit('termStarted', this.state);
    this.emit('stateChanged', this.state);
    this.emit('toast', 'Welcome, Director! Reach 80% Air & River Clarity by Q4 1975.');
  }

  setSpeed(speed: 0 | 1 | 2): void {
    if (this.state.screen !== 'playing') return;
    this.state.speed = speed;
    this.emit('stateChanged', this.state);
  }

  togglePause(): void {
    if (this.state.screen !== 'playing') return;
    this.state.speed = this.state.speed === 0 ? 1 : 0;
    this.emit('stateChanged', this.state);
  }

  selectTool(tool: PolicyTool): void {
    if (this.state.screen !== 'playing') return;
    this.state.selectedTool = this.state.selectedTool === tool ? null : tool;
    this.emit('stateChanged', this.state);
  }

  getNode(id: string): MapNodeState | undefined {
    return this.state.nodes.find((n) => n.id === id);
  }

  /** Compute target Air Quality & River Clarity equilibrium from current map state */
  computeEquilibrium(): { targetAir: number; targetWater: number } {
    let airPollution = 0;
    let waterPollution = 0;
    let treatmentBonus = 0;

    for (const node of this.state.nodes) {
      if (node.type === 'factory') {
        let factor = 1.0;
        if (node.factoryStatus === 'violating') factor = 1.25;
        else if (node.factoryStatus === 'fined') factor = 0.65;
        else if (node.factoryStatus === 'retrofitting') factor = 0.6;
        else if (node.factoryStatus === 'clean') factor = 0.14;
        else if (node.factoryStatus === 'shutdown') factor = 0;

        airPollution += node.airImpact * factor;
        waterPollution += node.waterImpact * factor;
      } else if (node.type === 'highway') {
        const factor = node.level === 0 ? 1.0 : node.level === 1 ? 0.48 : 0.12;
        airPollution += node.airImpact * factor;
      } else if (node.type === 'farmland') {
        const factor = node.level === 0 ? 1.0 : 0.12;
        waterPollution += node.waterImpact * factor;
      } else if (node.type === 'treatment_pad' && node.level > 0) {
        treatmentBonus += 18;
      }
    }

    // Raw clean baseline is 98; subtract active pollution, add treatment filtration
    const targetAir = Math.max(8, Math.min(98, 98 - airPollution));
    const effectiveWaterPollution = Math.max(0, waterPollution - treatmentBonus);
    const targetWater = Math.max(8, Math.min(98, 98 - effectiveWaterPollution));
    return { targetAir, targetWater };
  }

  /** Advance simulation by dt real seconds */
  step(dt: number): void {
    if (this.state.screen !== 'playing' || this.state.speed === 0 || dt <= 0) return;

    const simDt = dt * this.state.speed;

    // 1. Advance quarter clock
    this.state.quarterProgress += simDt / QUARTER_DURATION_SEC;
    while (this.state.quarterProgress >= 1 - 1e-6) {
      this.state.quarterProgress = Math.max(0, this.state.quarterProgress - 1);
      this.onQuarterEnd();
      if (this.state.screen !== 'playing') return;
    }

    // 2. Smoothly drift Air Quality and River Clarity toward equilibrium
    const { targetAir, targetWater } = this.computeEquilibrium();
    const driftRate = 0.28 * simDt;
    this.state.airQuality += (targetAir - this.state.airQuality) * Math.min(1, driftRate);
    this.state.riverClarity += (targetWater - this.state.riverClarity) * Math.min(1, driftRate);

    // 3. Active Pipeline Rupture drains River Clarity rapidly
    if (this.state.activeCrisis) {
      this.state.activeCrisis.elapsedSec += simDt;
      this.state.riverClarity = Math.max(5, this.state.riverClarity - 3.4 * simDt);
    }

    // 4. Milestones
    if (!this.fishMilestoneAnnounced && this.state.riverClarity >= 55) {
      this.fishMilestoneAnnounced = true;
      this.emit('sfx', 'splash');
      this.emit('toast', 'River Clarity 55%+ — Silver trout are returning to the watershed!');
    }
    if (!this.airMilestoneAnnounced && this.state.airQuality >= TARGET_AIR) {
      this.airMilestoneAnnounced = true;
      this.emit('sfx', 'splash');
      this.emit('toast', 'Clean Air Standard Met (80%+)! Blue skies over Clearview!');
    }
    if (!this.waterMilestoneAnnounced && this.state.riverClarity >= TARGET_WATER) {
      this.waterMilestoneAnnounced = true;
      this.emit('sfx', 'splash');
      this.emit('toast', 'Clean Water Standard Met (80%+)! Thriving river ecosystem!');
    }

    // 5. Update running score
    this.state.score = this.computeScore();

    // 6. Check collapse condition
    if (this.state.employment < EMPLOYMENT_FLOOR) {
      this.finishTerm(
        false,
        `Town employment collapsed to ${Math.round(this.state.employment)}% (below the ${EMPLOYMENT_FLOOR}% floor), triggering a regional economic revolt.`
      );
      return;
    }

    this.emit('stateChanged', this.state);
  }

  private onQuarterEnd(): void {
    this.state.quarterIndex += 1;

    // Quarterly EPA federal grant scaled modestly by town economic health
    const grant = Math.round(95 + (this.state.employment / 100) * 45);
    this.state.budget += grant;

    // Advance factory timers (retrofits finishing, fines expiring)
    for (const node of this.state.nodes) {
      if (node.type === 'factory' && node.statusTimerQuarters > 0) {
        node.statusTimerQuarters -= 1;
        if (node.statusTimerQuarters <= 0) {
          if (node.factoryStatus === 'retrofitting') {
            node.factoryStatus = 'clean';
            this.emit('sfx', 'splash');
            this.emit('toast', `${node.name} retrofit complete! Clean scrubbers online.`);
            this.emit('feedback', {
              text: 'CLEAN TECH!',
              color: '#2e7d5b',
              nx: node.nx,
              ny: node.ny,
            } satisfies SimFeedbackEvent);
          } else if (node.factoryStatus === 'fined') {
            node.factoryStatus = 'polluting';
          }
        }
      }
    }

    // Natural gentle employment recovery (+1% per quarter if >= 50%)
    if (this.state.employment < 86 && this.state.employment >= 50) {
      const activeFactories = this.state.nodes.filter(
        (n) => n.type === 'factory' && n.factoryStatus !== 'shutdown'
      ).length;
      if (activeFactories >= 2) {
        this.state.employment = Math.min(92, this.state.employment + 1);
      }
    }

    // Check end of 1975 deadline
    if (this.state.quarterIndex >= TOTAL_QUARTERS) {
      const airOk = this.state.airQuality >= TARGET_AIR;
      const waterOk = this.state.riverClarity >= TARGET_WATER;
      const jobsOk = this.state.employment >= EMPLOYMENT_FLOOR;
      if (airOk && waterOk && jobsOk) {
        this.finishTerm(
          true,
          'You met the 1975 Clean Air & Clean Water Act standards while preserving a thriving local economy!'
        );
      } else {
        const missing: string[] = [];
        if (!airOk) missing.push(`Air Quality (${Math.round(this.state.airQuality)}% < ${TARGET_AIR}%)`);
        if (!waterOk) missing.push(`River Clarity (${Math.round(this.state.riverClarity)}% < ${TARGET_WATER}%)`);
        this.finishTerm(
          false,
          `Your 1975 compliance deadline expired before meeting ${missing.join(' and ')}.`
        );
      }
      return;
    }

    // Schedule Factory Violations periodically on polluting factories
    this.violationCooldownQuarters -= 1;
    if (this.violationCooldownQuarters <= 0) {
      const candidates = this.state.nodes.filter(
        (n) => n.type === 'factory' && n.factoryStatus === 'polluting'
      );
      if (candidates.length > 0) {
        const pick = candidates[this.state.quarterIndex % candidates.length];
        pick.factoryStatus = 'violating';
        this.violationCooldownQuarters = 3;
        this.emit('sfx', 'alarm', 1.15);
        this.emit('toast', `VIOLATION: ${pick.name} exceeded emissions! Click to enforce.`);
        this.emit('feedback', {
          text: 'VIOLATION!',
          color: '#c84b31',
          nx: pick.nx,
          ny: pick.ny,
        } satisfies SimFeedbackEvent);
      }
    }

    // Trigger Aging Pipeline Rupture Crises at Q3 1971 (q=6) and Q2 1973 (q=13)
    if ((this.state.quarterIndex === 6 || this.state.quarterIndex === 13) && !this.triggeredCrises.has(this.state.quarterIndex)) {
      this.triggeredCrises.add(this.state.quarterIndex);
      this.triggerCrisis(this.state.quarterIndex === 6 ? 0 : 2);
    }

    this.emit('toast', `${formatQuarter(this.state.quarterIndex)} — Federal EPA Grant: +$${grant}K`);
    this.emit('stateChanged', this.state);
  }

  triggerCrisis(siteIndex?: number): void {
    if (this.state.activeCrisis || this.state.screen !== 'playing') return;
    const idx = siteIndex !== undefined
      ? siteIndex % CRISIS_SITES.length
      : this.state.crisesResolved % CRISIS_SITES.length;
    const site = CRISIS_SITES[idx];
    this.state.activeCrisis = {
      site,
      elapsedSec: 0,
      severity: 1,
    };
    this.emit('sfx', 'alarm');
    this.emit('toast', `CRISIS: Aging pipeline ruptured at ${site.name}! Contain immediately!`);
    this.emit('stateChanged', this.state);
  }

  containCrisis(): boolean {
    if (!this.state.activeCrisis || this.state.screen !== 'playing') return false;
    const site = this.state.activeCrisis.site;
    const cost = COSTS.containCrisis;

    if (this.state.budget >= cost) {
      this.state.budget -= cost;
      this.emit('feedback', {
        text: `CONTAINED! -$${cost}K`,
        color: '#247ba0',
        nx: site.nx,
        ny: site.ny,
      } satisfies SimFeedbackEvent);
    } else {
      // Emergency Federal Reserve fallback so player is never soft-locked
      this.state.budget = 0;
      this.state.employment = Math.max(0, this.state.employment - 4);
      this.emit('feedback', {
        text: 'EMERGENCY CONTAINMENT',
        color: '#d98a2b',
        nx: site.nx,
        ny: site.ny,
      } satisfies SimFeedbackEvent);
    }

    this.state.activeCrisis = null;
    this.state.crisesResolved += 1;
    this.state.riverClarity = Math.min(98, this.state.riverClarity + 6);
    this.emit('sfx', 'splash');
    this.emit('toast', `Containment booms deployed at ${site.name}! Spill sealed.`);
    this.emit('stateChanged', this.state);
    return true;
  }

  /** Deploy Catalytic Mandate, Wastewater Plant, or DDT Ban on a map node */
  deployStandard(nodeId: string): { ok: boolean; reason?: string } {
    if (this.state.screen !== 'playing') return { ok: false };
    const node = this.getNode(nodeId);
    if (!node) return { ok: false, reason: 'Invalid node.' };

    if (node.type === 'highway') {
      if (node.level >= node.maxLevel) return { ok: false, reason: 'Already at Phase II Catalytic Standard.' };
      if (this.state.budget < COSTS.catalytic) {
        this.emit('toast', `Need $${COSTS.catalytic}K for Catalytic Mandate.`);
        return { ok: false, reason: 'Insufficient EPA budget.' };
      }
      this.state.budget -= COSTS.catalytic;
      node.level += 1;
      this.state.standardsDeployed += 1;
      const phaseLabel = node.level === 1 ? 'UNLEADED PHASE I' : 'CATALYTIC PHASE II';
      this.emit('sfx', 'stamp');
      this.emit('toast', `${node.name}: ${phaseLabel} enacted!`);
      this.emit('feedback', {
        text: phaseLabel,
        color: '#247ba0',
        nx: node.nx,
        ny: node.ny,
      } satisfies SimFeedbackEvent);
      this.state.selectedTool = null;
      this.emit('stateChanged', this.state);
      return { ok: true };
    }

    if (node.type === 'treatment_pad') {
      if (node.level >= node.maxLevel) return { ok: false, reason: 'Wastewater Treatment Plant already built.' };
      if (this.state.budget < COSTS.wastewater) {
        this.emit('toast', `Need $${COSTS.wastewater}K to build Wastewater Plant.`);
        return { ok: false, reason: 'Insufficient EPA budget.' };
      }
      this.state.budget -= COSTS.wastewater;
      node.level = 1;
      this.state.standardsDeployed += 1;
      this.state.employment = Math.min(96, this.state.employment + 3);
      this.emit('sfx', 'splash');
      this.emit('toast', `Wastewater Treatment Plant built at ${node.name}! (+3% Jobs)`);
      this.emit('feedback', {
        text: 'TREATMENT PLANT!',
        color: '#2e7d5b',
        nx: node.nx,
        ny: node.ny,
      } satisfies SimFeedbackEvent);
      this.state.selectedTool = null;
      this.emit('stateChanged', this.state);
      return { ok: true };
    }

    if (node.type === 'farmland') {
      if (node.level >= node.maxLevel) return { ok: false, reason: 'DDT Ban already active here.' };
      if (this.state.budget < COSTS.ddt) {
        this.emit('toast', `Need $${COSTS.ddt}K to enact DDT Ban & Transition.`);
        return { ok: false, reason: 'Insufficient EPA budget.' };
      }
      this.state.budget -= COSTS.ddt;
      node.level = 1;
      this.state.standardsDeployed += 1;
      this.emit('sfx', 'stamp');
      this.emit('toast', `DDT Pesticide Ban enacted at ${node.name}! Runoff halted.`);
      this.emit('feedback', {
        text: 'DDT BANNED!',
        color: '#2e7d5b',
        nx: node.nx,
        ny: node.ny,
      } satisfies SimFeedbackEvent);
      this.state.selectedTool = null;
      this.emit('stateChanged', this.state);
      return { ok: true };
    }

    return { ok: false, reason: 'Cannot deploy standard on this site.' };
  }

  /** Execute one of the 3 strategic enforcement choices on a factory */
  enforceFactory(nodeId: string, action: 'fine' | 'shutdown' | 'retrofit'): boolean {
    if (this.state.screen !== 'playing') return false;
    const node = this.getNode(nodeId);
    if (!node || node.type !== 'factory') return false;
    if (node.factoryStatus === 'clean' || node.factoryStatus === 'shutdown' || node.factoryStatus === 'retrofitting') {
      return false;
    }

    if (action === 'fine') {
      this.state.budget += COSTS.fineRevenue;
      this.state.employment = Math.max(0, this.state.employment - 3);
      node.factoryStatus = 'fined';
      node.statusTimerQuarters = 2;
      this.state.violationsHandled += 1;
      this.emit('sfx', 'fine');
      this.emit('toast', `Fined ${node.name} (+$${COSTS.fineRevenue}K, -3% Jobs).`);
      this.emit('feedback', {
        text: `FINED +$${COSTS.fineRevenue}K`,
        color: '#d98a2b',
        nx: node.nx,
        ny: node.ny,
      } satisfies SimFeedbackEvent);
    } else if (action === 'shutdown') {
      this.state.employment = Math.max(0, this.state.employment - node.jobsWeight);
      node.factoryStatus = 'shutdown';
      node.statusTimerQuarters = 0;
      this.state.violationsHandled += 1;
      this.emit('sfx', 'shutdown');
      this.emit('toast', `Shut down ${node.name}! Pollution cleared, Jobs -${node.jobsWeight}%.`);
      this.emit('feedback', {
        text: `SHUTDOWN -${node.jobsWeight}% JOBS`,
        color: '#c84b31',
        nx: node.nx,
        ny: node.ny,
      } satisfies SimFeedbackEvent);
    } else if (action === 'retrofit') {
      if (this.state.budget < COSTS.retrofit) {
        this.emit('toast', `Need $${COSTS.retrofit}K for Subsidized Retrofit.`);
        return false;
      }
      this.state.budget -= COSTS.retrofit;
      this.state.employment = Math.min(96, this.state.employment + 2);
      node.factoryStatus = 'retrofitting';
      node.statusTimerQuarters = 2;
      this.state.violationsHandled += 1;
      this.emit('sfx', 'stamp');
      this.emit('toast', `Subsidized Retrofit funded at ${node.name}! Clean tech in 2 quarters.`);
      this.emit('feedback', {
        text: 'RETROFIT STARTED!',
        color: '#2e7d5b',
        nx: node.nx,
        ny: node.ny,
      } satisfies SimFeedbackEvent);
    }

    this.emit('stateChanged', this.state);
    return true;
  }

  private computeScore(): number {
    const airPts = Math.round(this.state.airQuality * 10);
    const waterPts = Math.round(this.state.riverClarity * 10);
    const jobPts = Math.round(this.state.employment * 8);
    const bonus = this.state.standardsDeployed * 150 + this.state.crisesResolved * 250 + Math.round(this.state.budget * 0.5);
    return Math.max(0, airPts + waterPts + jobPts + bonus);
  }

  private finishTerm(won: boolean, reason: string): void {
    this.state.screen = 'gameover';
    this.state.won = won;
    this.state.endReason = reason;
    this.state.speed = 0;
    this.state.score = this.computeScore() + (won ? 1000 : 0);
    if (this.state.score > this.state.bestScore) {
      this.state.bestScore = this.state.score;
      void saveState('clear_skies_1970_best', this.state.bestScore);
    }
    this.emit('sfx', won ? 'victory' : 'shutdown');
    this.emit('gameOver', this.state);
    this.emit('stateChanged', this.state);
  }
}

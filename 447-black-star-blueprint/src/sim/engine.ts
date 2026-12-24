import EventEmitter from 'eventemitter3';
import {
  computeElectricity,
  DYNAMIC_EVENTS,
  isNonAlignedBalanced,
  REGIONS,
} from '../data/gameData';
import type { GameEvent, NodeId, SimState } from '../types';

export interface EngineEvents {
  stateChanged: (state: SimState) => void;
  toast: (message: string) => void;
  nodeUpgraded: (nodeId: NodeId, newStage: number) => void;
  floatingText: (nodeId: NodeId, text: string, color: string) => void;
  sfx: (key: 'click' | 'build' | 'turn' | 'alert' | 'fanfare') => void;
}

export class GameEngine extends EventEmitter<EngineEvents> {
  public state: SimState;

  constructor() {
    super();
    this.state = this.createInitialState('title');
  }

  private createInitialState(screen: SimState['screen']): SimState {
    const s: SimState = {
      screen,
      term: 1,
      maxTerms: 16,
      treasury: 46,
      sovereignGrowth: 15,
      foreignDebt: 12,
      voltaWater: 82,
      electricity: 10,
      cocoaPrice: 100,
      education: 20,
      teacherSupply: 85,
      alignment: 0,
      summitsHosted: 0,
      portBottleneck: false,
      energyEfficiencyBonus: 0,
      stages: {
        dam: 0,
        cocoa: 0,
        port: 0,
        school: 0,
        accra: 0,
      },
      usedActionsThisTerm: [],
      usedEventIds: [],
      activeEvent: null,
      selectedNode: null,
      outcome: 'none',
      lastTermSummary: 'March 1957: Tap any region on the map to begin your national blueprint.',
      score: 150,
    };
    s.electricity = computeElectricity(s);
    return s;
  }

  public startNewGame(): void {
    this.state = this.createInitialState('playing');
    this.state.selectedNode = 'dam';
    this.emit('sfx', 'fanfare');
    this.emit('stateChanged', this.state);
    this.emit('toast', 'March 1957 — Ghana is independent! Select regions to invest.');
  }

  public resetToTitle(): void {
    this.state = this.createInitialState('title');
    this.emit('stateChanged', this.state);
  }

  public selectNode(nodeId: NodeId | null): void {
    if (this.state.screen !== 'playing') return;
    if (this.state.selectedNode !== nodeId) {
      this.state.selectedNode = nodeId;
      if (nodeId) this.emit('sfx', 'click');
      this.emit('stateChanged', this.state);
    }
  }

  public executeAction(nodeId: NodeId, actionId: string): boolean {
    if (this.state.screen !== 'playing' || this.state.activeEvent) return false;
    const region = REGIONS[nodeId];
    const action = region.actions.find((a) => a.id === actionId);
    if (!action) return false;

    const check = action.canRun(this.state);
    if (!check.ok) {
      this.emit('toast', check.reason || 'Action unavailable');
      return false;
    }

    const prevStage = this.state.stages[nodeId];
    const prevGrowth = this.state.sovereignGrowth;
    const msg = action.apply(this.state);
    this.state.usedActionsThisTerm.push(action.id);
    this.state.electricity = computeElectricity(this.state);
    this.updateScore();

    const stageChanged = this.state.stages[nodeId] > prevStage;
    if (stageChanged) {
      this.emit('nodeUpgraded', nodeId, this.state.stages[nodeId]);
    }

    const growthDiff = this.state.sovereignGrowth - prevGrowth;
    if (growthDiff > 0) {
      this.emit('floatingText', nodeId, `+${growthDiff} Growth`, '#2ecc71');
    } else if (action.cost === 0) {
      this.emit('floatingText', nodeId, `+£20M`, '#e6ad1e');
    } else {
      this.emit('floatingText', nodeId, `Invested!`, '#f8d26a');
    }

    this.emit('sfx', actionId === 'accra_summit' ? 'fanfare' : 'build');
    this.emit('toast', msg);
    this.checkEndConditions();
    this.emit('stateChanged', this.state);
    return true;
  }

  public resolveEventChoice(choiceId: string): boolean {
    const evt = this.state.activeEvent;
    if (!evt || this.state.screen !== 'playing') return false;
    const choice = evt.choices.find((c) => c.id === choiceId);
    if (!choice) return false;

    const msg = choice.apply(this.state);
    this.state.activeEvent = null;
    this.state.electricity = computeElectricity(this.state);
    this.updateScore();

    this.emit('sfx', 'click');
    this.emit('toast', msg);
    this.checkEndConditions();
    this.emit('stateChanged', this.state);
    return true;
  }

  public advanceTerm(): void {
    if (this.state.screen !== 'playing' || this.state.activeEvent) return;

    const s = this.state;

    // 1. Deterministic-friendly volatile global cocoa price drift
    const wave = Math.sin(s.term * 1.45) * 14 + ((s.term % 3 === 0) ? -9 : 6);
    s.cocoaPrice = Math.round(Math.max(55, Math.min(145, s.cocoaPrice + wave)));

    // 2. Natural Volta water drift (slight dry pressure during dry terms)
    const waterDrift = s.term % 2 === 0 ? -5 : 4;
    s.voltaWater = Math.max(30, Math.min(100, s.voltaWater + waterDrift));
    s.electricity = computeElectricity(s);

    // 3. Calculate Term Revenues
    const portMult = (1 + s.stages.port * 0.2) * (s.portBottleneck ? 0.75 : 1.0);
    const rawCocoaIncome = Math.round((8 * (s.cocoaPrice / 100)) * portMult);

    // Value-added local industry income (requires electricity to run at full power)
    let valueAddedIncome = 0;
    if (s.stages.cocoa >= 1) {
      const powerRatio = s.stages.cocoa === 2
        ? Math.min(1, s.electricity / 35)
        : Math.min(1, s.electricity / 14);
      valueAddedIncome = Math.round((s.stages.cocoa === 2 ? 15 : 7) * powerRatio * portMult);
    }

    // Non-aligned trade bonus
    const balanced = isNonAlignedBalanced(s.alignment);
    const nonAlignedBonus = balanced ? 6 : 0;

    // Debt interest & teacher upkeep
    const debtInterest = Math.round(s.foreignDebt * 0.14);
    const netIncome = rawCocoaIncome + valueAddedIncome + nonAlignedBonus - debtInterest;
    s.treasury += netIncome;

    // 4. Passive Sovereign Growth & Education momentum
    let growthGain = 0;
    if (balanced) growthGain += 2;
    if (s.stages.cocoa >= 2 && s.electricity >= 30) growthGain += 3;
    if (s.education >= 45 && s.teacherSupply >= 65) growthGain += 2;
    if (s.teacherSupply < 55) growthGain -= 2; // overcrowding penalty
    if (s.foreignDebt >= 75) growthGain -= 2; // sovereign debt drag

    s.sovereignGrowth = Math.max(0, Math.min(100, s.sovereignGrowth + growthGain));

    // Teacher supply slowly tightens if schools are large
    if (s.stages.school >= 1) {
      s.teacherSupply = Math.max(25, s.teacherSupply - (s.stages.school * 3));
    }

    // Debt grows slightly if treasury goes negative (emergency overdraft)
    if (s.treasury < 0) {
      s.foreignDebt = Math.min(100, s.foreignDebt + 8);
    }

    // 5. Advance term counter & clear per-term action locks
    s.term += 1;
    s.usedActionsThisTerm = [];

    const sign = netIncome >= 0 ? '+' : '';
    s.lastTermSummary = `Term ${s.term}: ${sign}£${netIncome}M net (Cocoa £${rawCocoaIncome}M, Industry £${valueAddedIncome}M${balanced ? ', Non-Aligned +£6M' : ''}, Debt -£${debtInterest}M)`;

    this.updateScore();
    this.emit('sfx', 'turn');
    this.emit('floatingText', 'cocoa', `+£${rawCocoaIncome + valueAddedIncome}M`, '#e6ad1e');
    if (growthGain > 0) {
      this.emit('floatingText', 'accra', `+${growthGain} Growth`, '#2ecc71');
    }

    // Check win/loss before spawning a new event
    if (this.checkEndConditions()) {
      this.emit('stateChanged', s);
      return;
    }

    // 6. Trigger a dynamic historical event on most terms (Terms 2..15)
    const nextEvent = this.pickNextEvent();
    if (nextEvent) {
      s.activeEvent = nextEvent;
      s.usedEventIds.push(nextEvent.id);
      this.emit('sfx', 'alert');
    } else {
      this.emit('toast', s.lastTermSummary);
    }

    this.emit('stateChanged', s);
  }

  private pickNextEvent(): GameEvent | null {
    const s = this.state;
    const remaining = DYNAMIC_EVENTS.filter((e) => !s.usedEventIds.includes(e.id));
    if (remaining.length === 0) return null;

    // Prioritize teaching core pillars in early terms
    const preferredOrder = [
      'cocoa_crash',
      'volta_drought',
      'enrollment_surge',
      'western_envoy',
      'eastern_envoy',
      'port_bottleneck',
      'energy_breakthrough',
      'pan_african_congress',
      'jubilee_budget',
      'monsoon_replenish',
    ];
    for (const id of preferredOrder) {
      const found = remaining.find((e) => e.id === id);
      if (found) return found;
    }
    return remaining[0];
  }

  private updateScore(): void {
    const s = this.state;
    const stageSum = Object.values(s.stages).reduce((acc, v) => acc + v, 0);
    s.score = Math.max(
      0,
      Math.round(
        s.sovereignGrowth * 12 +
          stageSum * 45 +
          s.summitsHosted * 40 +
          Math.max(0, s.treasury) * 3 -
          s.foreignDebt * 4
      )
    );
  }

  private checkEndConditions(): boolean {
    const s = this.state;
    if (s.screen !== 'playing') return true;

    if (s.foreignDebt >= 100) {
      s.screen = 'gameover';
      s.outcome = 'debt_crisis';
      s.activeEvent = null;
      this.emit('sfx', 'alert');
      return true;
    }

    if (s.treasury <= -25) {
      s.screen = 'gameover';
      s.outcome = 'collapse';
      s.activeEvent = null;
      this.emit('sfx', 'alert');
      return true;
    }

    if (s.sovereignGrowth >= 100) {
      s.screen = 'gameover';
      s.outcome = 'victory';
      s.activeEvent = null;
      this.emit('sfx', 'fanfare');
      return true;
    }

    if (s.term > s.maxTerms) {
      s.term = s.maxTerms;
      s.screen = 'gameover';
      s.activeEvent = null;
      if (s.sovereignGrowth >= 85 && s.foreignDebt < 85) {
        s.outcome = 'victory';
        this.emit('sfx', 'fanfare');
      } else {
        s.outcome = 'incomplete';
        this.emit('sfx', 'alert');
      }
      return true;
    }

    return false;
  }
}

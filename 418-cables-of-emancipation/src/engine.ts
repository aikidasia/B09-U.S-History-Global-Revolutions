import {
  CAMPAIGN_TURNS,
  createBondCrunchCrisis,
  createBorderFractureCrisis,
} from './events';
import type {
  DispatchItem,
  GameState,
  MapNodeId,
  MeterDelta,
  PolicyChoice,
} from './types';

export interface EngineCallbacks {
  onStateChange: (state: GameState) => void;
  onOutcomeToast: (title: string, body: string, delta: MeterDelta, origin: MapNodeId, isGood: boolean) => void;
  onCrisisAlert: () => void;
  onFanfare: () => void;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export class GameEngine {
  public state: GameState;
  private cb: EngineCallbacks;

  constructor(cb: EngineCallbacks) {
    this.cb = cb;
    this.state = this.createInitialState('title');
  }

  private createInitialState(screen: 'title' | 'playing'): GameState {
    const firstTurn = CAMPAIGN_TURNS[0];
    return {
      screen,
      turnIndex: 0,
      totalTurns: CAMPAIGN_TURNS.length,
      dateLabel: firstTurn.date,
      phaseTitle: firstTurn.phaseTitle,
      meters: {
        cabinet: 68,
        borderCoalition: 66,
        euroRisk: 42,
        treasury: 64,
        usct: 0,
      },
      lastDelta: {},
      victoryMomentum: false,
      emancipationIssued: false,
      emancipationTiming: 'none',
      emancipationTurn: null,
      usctPerTurn: 0,
      activeDispatches: firstTurn.dispatches.map((d) => ({ ...d })),
      resolvedIds: [],
      inspectedDispatchId: null,
      crisisInjectedThisTurn: false,
      history: [],
      outcome: null,
      score: 0,
      lives: 3,
      paused: false,
      elapsed: 0,
      player: {
        x: 0.255,
        y: 0.562,
        activeNode: 'washington',
      },
    };
  }

  public start(): void {
    this.state = this.createInitialState('playing');
    this.recomputeScore();
    this.cb.onStateChange(this.state);
  }

  public restart(): void {
    this.start();
  }

  public sim(seconds: number): void {
    if (this.state.paused || seconds <= 0) return;
    this.state.elapsed += seconds;
  }

  public pause(): void {
    this.state.paused = true;
  }

  public resume(): void {
    this.state.paused = false;
  }

  public inspectDispatch(id: string | null): void {
    if (this.state.screen !== 'playing') return;
    if (id === null) {
      this.state.inspectedDispatchId = null;
      this.cb.onStateChange(this.state);
      return;
    }
    const found = this.state.activeDispatches.find((d) => d.id === id);
    if (!found) return;
    this.state.inspectedDispatchId = found.id;
    this.state.player.activeNode = found.origin;
    this.cb.onStateChange(this.state);
  }

  public inspectByNode(nodeId: MapNodeId): boolean {
    if (this.state.screen !== 'playing') return false;
    const match = this.state.activeDispatches.find((d) => d.origin === nodeId);
    if (match) {
      this.inspectDispatch(match.id);
      return true;
    }
    return false;
  }

  public canIssueEarlyProclamation(): boolean {
    return (
      this.state.screen === 'playing' &&
      !this.state.emancipationIssued &&
      this.state.turnIndex >= 2 &&
      this.state.turnIndex <= 5
    );
  }

  public issueEarlyProclamation(): void {
    if (!this.canIssueEarlyProclamation()) return;

    const hasVictory = this.state.victoryMomentum;
    const delta: MeterDelta = hasVictory
      ? { euroRisk: -28, usct: 45000, cabinet: 12, borderCoalition: -6 }
      : { euroRisk: -9, usct: 14000, cabinet: -14, borderCoalition: -26 };

    this.state.emancipationIssued = true;
    this.state.emancipationTurn = this.state.turnIndex;
    this.state.emancipationTiming = hasVictory ? 'post_antietam' : 'early';
    this.state.usctPerTurn += hasVictory ? 28000 : 10000;

    this.applyDelta(delta);
    this.state.history.push({
      date: this.state.dateLabel,
      title: 'Emancipation Proclamation',
      summary: hasVictory
        ? 'Issued the Emancipation Proclamation with Antietam Victory Momentum!'
        : 'Issued the Emancipation Proclamation early before a decisive battlefield victory.',
    });

    // If the Jan 1863 proclamation dispatch is currently on deck, remove it as already fulfilled
    this.state.activeDispatches = this.state.activeDispatches.filter(
      (d) => d.id !== 't6_emancipation'
    );

    if (hasVictory) {
      this.cb.onFanfare();
    } else {
      this.cb.onCrisisAlert();
    }

    this.cb.onOutcomeToast(
      hasVictory ? 'Historic Emancipation Proclaimed!' : 'Premature Proclamation Backlash!',
      hasVictory
        ? 'Backed by battlefield victory, the Proclamation deters Britain & France and ignites USCT enlistment.'
        : 'Issued without a decisive victory, Border States reel from political fracture and London remains skeptical.',
      delta,
      'washington',
      hasVictory
    );

    this.checkEndOrAdvance();
    this.cb.onStateChange(this.state);
  }

  public choosePolicy(dispatchId: string, choiceId: string): void {
    if (this.state.screen !== 'playing') return;
    const dispatch = this.state.activeDispatches.find((d) => d.id === dispatchId);
    if (!dispatch) return;
    const choice = dispatch.choices.find((c) => c.id === choiceId);
    if (!choice) return;

    const effectiveDelta = this.computeAdjustedDelta(dispatch, choice);

    if (choice.setsVictoryMomentum) {
      this.state.victoryMomentum = true;
    }

    if (choice.issuesEmancipation) {
      this.state.emancipationIssued = true;
      this.state.emancipationTurn = this.state.turnIndex;
      if (choice.issuesEmancipation === 'narrow') {
        this.state.emancipationTiming = 'narrow';
      } else {
        this.state.emancipationTiming = this.state.victoryMomentum
          ? 'post_antietam'
          : 'early';
      }
      if (this.state.emancipationTiming === 'post_antietam') {
        this.cb.onFanfare();
      }
    }

    if (choice.enablesUsctGrowth) {
      this.state.usctPerTurn += choice.enablesUsctGrowth;
    }

    this.applyDelta(effectiveDelta);

    this.state.history.push({
      date: dispatch.date,
      title: dispatch.title,
      summary: choice.logSummary,
    });

    // Remove resolved dispatch
    this.state.activeDispatches = this.state.activeDispatches.filter(
      (d) => d.id !== dispatchId
    );
    this.state.resolvedIds.push(dispatchId);
    this.state.inspectedDispatchId = null;

    const netGood =
      (effectiveDelta.cabinet ?? 0) - (effectiveDelta.euroRisk ?? 0) >= 0;

    this.cb.onOutcomeToast(
      choice.outcomeTitle,
      choice.outcomeText,
      effectiveDelta,
      dispatch.origin,
      netGood
    );

    this.checkEndOrAdvance();
    this.cb.onStateChange(this.state);
  }

  private computeAdjustedDelta(
    dispatch: DispatchItem,
    choice: PolicyChoice
  ): MeterDelta {
    const delta: MeterDelta = { ...choice.effects };

    // If issuing full Emancipation in Turn 6 WITHOUT Antietam Victory Momentum, weaken deterrence
    if (
      dispatch.id === 't6_emancipation' &&
      choice.id === 'sign_full_emancipation' &&
      !this.state.victoryMomentum
    ) {
      delta.euroRisk = -12;
      delta.borderCoalition = -16;
      delta.usct = 25000;
    }

    // In Turn 8 Laird Rams, if Emancipation was NOT issued, ultimatum is less effective
    if (
      dispatch.id === 't8_laird_rams' &&
      choice.id === 'firm_ultimatum' &&
      !this.state.emancipationIssued
    ) {
      delta.euroRisk = -6;
      delta.cabinet = -4;
    }

    return delta;
  }

  private applyDelta(delta: MeterDelta): void {
    const m = this.state.meters;
    m.cabinet = clamp(m.cabinet + (delta.cabinet ?? 0), 0, 100);
    m.borderCoalition = clamp(m.borderCoalition + (delta.borderCoalition ?? 0), 0, 100);
    m.euroRisk = clamp(m.euroRisk + (delta.euroRisk ?? 0), 0, 100);
    m.treasury = clamp(m.treasury + (delta.treasury ?? 0), 0, 100);
    m.usct = clamp(m.usct + (delta.usct ?? 0), 0, 200000);
    this.state.lastDelta = delta;
    this.recomputeScore();
  }

  private checkEndOrAdvance(): void {
    const m = this.state.meters;

    // Immediate loss checks
    if (m.cabinet <= 0) {
      this.finishGame('cabinet_collapse');
      return;
    }
    if (m.euroRisk >= 100) {
      this.finishGame('euro_recognition');
      return;
    }

    // If dispatches remain in current turn, stay on current turn
    if (this.state.activeDispatches.length > 0) {
      return;
    }

    // Dynamic crisis checks before advancing to next turn
    if (!this.state.crisisInjectedThisTurn) {
      if (m.borderCoalition < 35) {
        this.state.crisisInjectedThisTurn = true;
        // Political fracture immediately hits Cabinet Support
        m.cabinet = clamp(m.cabinet - 8, 0, 100);
        if (m.cabinet <= 0) {
          this.finishGame('cabinet_collapse');
          return;
        }
        this.state.activeDispatches = [
          createBorderFractureCrisis(this.state.dateLabel),
        ];
        this.cb.onCrisisAlert();
        return;
      }

      if (m.treasury < 25) {
        this.state.crisisInjectedThisTurn = true;
        this.state.activeDispatches = [
          createBondCrunchCrisis(this.state.dateLabel),
        ];
        this.cb.onCrisisAlert();
        return;
      }
    }

    // Advance to next historical turn
    const nextIdx = this.state.turnIndex + 1;
    if (nextIdx >= CAMPAIGN_TURNS.length) {
      this.finishGame('victory');
      return;
    }

    this.state.turnIndex = nextIdx;
    this.state.crisisInjectedThisTurn = false;
    const nextTurn = CAMPAIGN_TURNS[nextIdx];
    this.state.dateLabel = nextTurn.date;
    this.state.phaseTitle = nextTurn.phaseTitle;

    // Ongoing wartime drift: European cotton pressure rises slowly if Emancipation isn't issued;
    // USCT grows automatically each turn once unlocked
    if (!this.state.emancipationIssued && nextIdx >= 2) {
      m.euroRisk = clamp(m.euroRisk + 5, 0, 100);
    }
    if (this.state.usctPerTurn > 0) {
      m.usct = clamp(m.usct + this.state.usctPerTurn, 0, 200000);
    }

    // Filter out Turn 6 Emancipation dispatch if the player already issued it earlier
    let dispatches = nextTurn.dispatches.map((d) => ({ ...d }));
    if (nextIdx === 5 && this.state.emancipationIssued) {
      dispatches = dispatches.filter((d) => d.id !== 't6_emancipation');
    }

    this.state.activeDispatches = dispatches;
    this.recomputeScore();

    if (m.euroRisk >= 100) {
      this.finishGame('euro_recognition');
    }
  }

  private finishGame(outcome: 'victory' | 'cabinet_collapse' | 'euro_recognition'): void {
    this.state.outcome = outcome;
    this.state.screen = 'gameover';
    this.state.inspectedDispatchId = null;
    this.state.activeDispatches = [];
    this.recomputeScore();
    if (outcome === 'victory') {
      this.cb.onFanfare();
    } else {
      this.cb.onCrisisAlert();
    }
  }

  private recomputeScore(): void {
    const m = this.state.meters;
    const timingBonus = this.state.emancipationTiming === 'post_antietam' ? 250 : this.state.emancipationIssued ? 100 : 0;
    this.state.score = Math.max(
      0,
      Math.round(
        m.cabinet * 4 +
          m.borderCoalition * 2 +
          (100 - m.euroRisk) * 4 +
          m.treasury * 2 +
          m.usct / 250 +
          timingBonus
      )
    );
    this.state.lives = m.cabinet > 50 ? 3 : m.cabinet > 20 ? 2 : m.cabinet > 0 ? 1 : 0;
  }
}

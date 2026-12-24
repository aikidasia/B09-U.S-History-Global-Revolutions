import { createInitialDelegations, evaluateLegacy, ROUND_SCENARIOS } from '../data/scenarios';
import { bus } from '../events';
import type {
  DelegationId,
  DelegationState,
  GameStateSnapshot,
  LegacyOutcome,
  Meters,
  RoundOutcome,
  RoundScenario,
  ScreenMode,
  SealId,
  SignedAccord,
} from '../types';

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export class RoundtableSim {
  private screen: ScreenMode = 'title';
  private roundIndex = 0; // 0..6
  private meters: Meters = { unity: 52, ports: 46, trust: 50 };
  private harmonyStreak = 0;
  private delegations: Record<DelegationId, DelegationState> = createInitialDelegations();
  private focusedSeal: SealId | null = null;
  private strikeActive = false;
  private foreignTermsExposed = false;
  private awaitingNextRound = false;
  private lastOutcome: RoundOutcome | null = null;
  private signedAccords: SignedAccord[] = [];
  private legacy: LegacyOutcome | null = null;
  private muted = false;
  private elapsedSimSeconds = 0;

  public getCurrentScenario(): RoundScenario {
    return ROUND_SCENARIOS[Math.min(this.roundIndex, ROUND_SCENARIOS.length - 1)];
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    this.emitState();
  }

  public startNewGame(): void {
    this.screen = 'playing';
    this.roundIndex = 0;
    this.meters = { unity: 52, ports: 46, trust: 50 };
    this.harmonyStreak = 0;
    this.delegations = createInitialDelegations();
    this.focusedSeal = null;
    this.strikeActive = false;
    this.foreignTermsExposed = false;
    this.awaitingNextRound = false;
    this.lastOutcome = null;
    this.signedAccords = [];
    this.legacy = null;
    this.syncRoundFlags();
    bus.emit('game:started');
    this.emitState();
  }

  private syncRoundFlags(): void {
    const scenario = this.getCurrentScenario();
    this.strikeActive = Boolean(scenario.outsideEvent?.strikeActive);
    this.foreignTermsExposed = false;
    if (scenario.outsideEvent) {
      bus.emit('event:alert', scenario.outsideEvent.type);
    }
  }

  public focusSeal(sealId: SealId | null): void {
    this.focusedSeal = this.focusedSeal === sealId ? null : sealId;
    bus.emit('seal:focused', this.focusedSeal);
    this.emitState();
  }

  public inspectForeignTerms(): void {
    if (this.screen !== 'playing' || this.awaitingNextRound) return;
    const scenario = this.getCurrentScenario();
    if (!scenario.hasForeignEnvoy || this.foreignTermsExposed) return;
    this.foreignTermsExposed = true;
    bus.emit('foreign:exposed');
    this.emitState();
  }

  public selectClause(clauseId: string): void {
    if (this.screen !== 'playing' || this.awaitingNextRound) return;
    const scenario = this.getCurrentScenario();
    const clause = scenario.clauses.find((c) => c.id === clauseId);
    if (!clause) return;

    // Apply delegation reactions first
    const ids: DelegationId[] = ['upland', 'delta', 'maritime'];
    for (const id of ids) {
      const delta = clause.delegationDelta[id] ?? 0;
      this.delegations[id].trust = clamp(this.delegations[id].trust + delta);
      if (clause.autonomyPledgeFor?.includes(id)) {
        this.delegations[id].autonomyHonored = true;
      }
      this.updateDelegationStatusNote(id);
    }

    // Federation Harmony Streak: honoring mutual federalism while keeping all delegations >= 40
    const minDelTrust = Math.min(
      this.delegations.upland.trust,
      this.delegations.delta.trust,
      this.delegations.maritime.trust
    );
    let harmonyBonus = 0;
    if (clause.honorsFederalism && minDelTrust >= 40) {
      this.harmonyStreak += 1;
      if (this.harmonyStreak >= 2) {
        harmonyBonus = Math.min(6, 1 + this.harmonyStreak);
      }
    } else if (!clause.honorsFederalism) {
      this.harmonyStreak = 0;
    }

    // Foreign envoy expose bonus if player investigated first
    const exposeExtraTrust = clause.foreignAction === 'expose' && this.foreignTermsExposed ? 4 : 0;

    const appliedDelta: Meters = {
      unity: clause.meterDelta.unity + harmonyBonus,
      ports: clause.meterDelta.ports + (harmonyBonus > 0 ? Math.ceil(harmonyBonus / 2) : 0),
      trust: clause.meterDelta.trust + exposeExtraTrust,
    };

    this.meters = {
      unity: clamp(this.meters.unity + appliedDelta.unity),
      ports: clamp(this.meters.ports + appliedDelta.ports),
      trust: clamp(this.meters.trust + appliedDelta.trust),
    };

    const strikeResolved = this.strikeActive && Boolean(clause.clearsStrike);
    if (strikeResolved) {
      this.strikeActive = false;
    }

    this.signedAccords.push({
      round: scenario.round,
      year: scenario.year,
      issueTitle: scenario.title,
      clauseTitle: clause.title,
      honoredFederalism: clause.honorsFederalism,
    });

    const outcome: RoundOutcome = {
      round: scenario.round,
      year: scenario.year,
      clause,
      meterDeltaApplied: appliedDelta,
      harmonyBonusApplied: harmonyBonus,
      harmonyStreak: this.harmonyStreak,
      strikeResolved,
    };
    this.lastOutcome = outcome;

    // Check early collapse
    if (this.meters.unity <= 0 || this.meters.trust <= 0 || this.meters.ports <= 0) {
      this.screen = 'gameover';
      this.awaitingNextRound = false;
      this.legacy = evaluateLegacy(this.meters, this.delegations, this.harmonyStreak, true);
      const snap = this.getSnapshot();
      bus.emit('accord:ratified', outcome, snap);
      bus.emit('game:ended', true);
      this.emitState();
      return;
    }

    this.awaitingNextRound = true;
    const snap = this.getSnapshot();
    bus.emit('accord:ratified', outcome, snap);
    this.emitState();
  }

  public advanceRound(): void {
    if (this.screen !== 'playing' || !this.awaitingNextRound) return;
    this.awaitingNextRound = false;

    if (this.roundIndex >= ROUND_SCENARIOS.length - 1) {
      this.screen = 'gameover';
      this.legacy = evaluateLegacy(this.meters, this.delegations, this.harmonyStreak, false);
      bus.emit('game:ended', false);
      this.emitState();
      return;
    }

    this.roundIndex += 1;
    this.focusedSeal = null;
    this.syncRoundFlags();
    this.emitState();
  }

  public sim(seconds: number): void {
    this.elapsedSimSeconds += Math.max(0, seconds);
  }

  public getElapsedSimSeconds(): number {
    return this.elapsedSimSeconds;
  }

  private updateDelegationStatusNote(id: DelegationId): void {
    const d = this.delegations[id];
    if (d.trust >= 70) {
      d.statusNote = d.autonomyHonored
        ? 'Firm federal partner; regional seal pledged with full confidence.'
        : 'Strong goodwill toward the roundtable mediator.';
    } else if (d.trust >= 45) {
      d.statusNote = d.autonomyHonored
        ? 'Cooperative; watching that autonomy commitments stay honored.'
        : 'Engaged in talks, seeking stronger regional guarantees.';
    } else {
      d.statusNote = 'Strained relations; delegates warn of walking out if ignored.';
    }
  }

  public getScore(): number {
    const minDel = Math.min(
      this.delegations.upland.trust,
      this.delegations.delta.trust,
      this.delegations.maritime.trust
    );
    return Math.max(
      0,
      Math.round(
        this.meters.unity * 4 +
          this.meters.ports * 4 +
          this.meters.trust * 4 +
          this.harmonyStreak * 45 +
          minDel * 2
      )
    );
  }

  public getSnapshot(): GameStateSnapshot {
    const scenario = this.getCurrentScenario();
    const lives = Math.max(
      0,
      (this.meters.unity > 0 ? 1 : 0) + (this.meters.ports > 0 ? 1 : 0) + (this.meters.trust > 0 ? 1 : 0)
    );
    return {
      screen: this.screen,
      round: scenario.round,
      totalRounds: ROUND_SCENARIOS.length,
      year: scenario.year,
      score: this.getScore(),
      lives,
      meters: { ...this.meters },
      harmonyStreak: this.harmonyStreak,
      delegations: {
        upland: { ...this.delegations.upland },
        delta: { ...this.delegations.delta },
        maritime: { ...this.delegations.maritime },
      },
      focusedSeal: this.focusedSeal,
      strikeActive: this.strikeActive,
      foreignPresent: Boolean(scenario.hasForeignEnvoy) && this.screen === 'playing',
      foreignTermsExposed: this.foreignTermsExposed,
      awaitingNextRound: this.awaitingNextRound,
      lastOutcome: this.lastOutcome,
      signedAccords: [...this.signedAccords],
      legacy: this.legacy ? { ...this.legacy } : null,
      muted: this.muted,
      player: {
        role: 'Constitutional Roundtable Mediator',
        harmonyStreak: this.harmonyStreak,
        accordsSigned: this.signedAccords.length,
      },
    };
  }

  private emitState(): void {
    bus.emit('state:changed', this.getSnapshot());
  }
}

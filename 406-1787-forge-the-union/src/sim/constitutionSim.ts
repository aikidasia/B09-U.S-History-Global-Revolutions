import {
  ActiveCrisis,
  ChamberMode,
  ConventionMetrics,
  DraftConfig,
  GameStateSnapshot,
  PowerKey,
  PowerOwner,
  SeparationChecks,
  StateDelegation,
} from '../types';
import {
  createInitialDelegations,
  createInitialDraft,
  LANDMARKS,
  POWER_META,
} from '../data/conventionData';

const SUPPORT_THRESHOLD = 62;
const WORKABILITY_THRESHOLD = 70;
const REQUIRED_STATES = 9;
const MAX_WALKOUTS = 4; // 4 walkouts leaves only 8 states -> cannot reach 9

export class ConstitutionSim {
  public screen: 'title' | 'playing' | 'gameover' = 'title';
  public outcome: GameStateSnapshot['outcome'] = 'none';
  public day = 1;
  public readonly maxDays = 100;
  public score = 0;

  public draft: DraftConfig = createInitialDraft();
  public states: StateDelegation[] = createInitialDelegations();
  public activeCrisis: ActiveCrisis | null = null;

  public recessCooldown = 0;
  public recessActiveTimer = 0;
  public toast = '';
  private toastTimer = 0;

  private dayAccum = 0;
  private crisisTimer = 14;
  private crisisSeq = 0;
  private paused = false;

  public playerPos: { x: number; y: number; moving: boolean } = {
    x: LANDMARKS.draftTable.x,
    y: LANDMARKS.draftTable.y - 105,
    moving: false,
  };

  constructor() {
    this.recomputeAllApprovals(true);
  }

  public reset(startPlaying: boolean): void {
    this.screen = startPlaying ? 'playing' : 'title';
    this.outcome = 'none';
    this.day = 1;
    this.score = 0;
    this.draft = createInitialDraft();
    this.states = createInitialDelegations();
    this.activeCrisis = null;
    this.recessCooldown = 0;
    this.recessActiveTimer = 0;
    this.dayAccum = 0;
    this.crisisTimer = 12;
    this.crisisSeq = 0;
    this.paused = false;
    this.playerPos = { x: LANDMARKS.draftTable.x, y: LANDMARKS.draftTable.y - 105, moving: false };
    this.recomputeAllApprovals(true);
    this.setToast(
      startPlaying
        ? 'Session convened! Visit the Draft Table or State Desks to forge a 9-state compromise.'
        : '',
      5
    );
  }

  public setPaused(p: boolean): void {
    this.paused = p;
  }

  public isPaused(): boolean {
    return this.paused;
  }

  public setToast(message: string, duration = 4.2): void {
    this.toast = message;
    this.toastTimer = duration;
  }

  public setChamberMode(mode: ChamberMode): void {
    this.draft.chamberMode = mode;
    if (mode === 'virginia') {
      this.draft.housePopWeight = 90;
      this.draft.senateEqualWeight = 15;
    } else if (mode === 'new_jersey') {
      this.draft.housePopWeight = 15;
      this.draft.senateEqualWeight = 95;
    } else {
      // Great Compromise sweet spot default when switching to bicameral
      this.draft.housePopWeight = 85;
      this.draft.senateEqualWeight = 95;
    }
    this.recomputeAllApprovals(false);
  }

  public setHousePopWeight(weight: number): void {
    this.draft.housePopWeight = Math.max(0, Math.min(100, Math.round(weight)));
    this.recomputeAllApprovals(false);
  }

  public setSenateEqualWeight(weight: number): void {
    this.draft.senateEqualWeight = Math.max(0, Math.min(100, Math.round(weight)));
    this.recomputeAllApprovals(false);
  }

  public setPowerOwner(key: PowerKey, owner: PowerOwner): void {
    this.draft.powers[key] = owner;
    this.recomputeAllApprovals(false);
  }

  public toggleCheck(key: keyof SeparationChecks): void {
    this.draft.checks[key] = !this.draft.checks[key];
    this.recomputeAllApprovals(false);
  }

  /** Computes the target approval (0..100) for a single state based on the current draft. */
  public evaluateStateTarget(state: StateDelegation): {
    target: number;
    reasons: string[];
  } {
    const reasons: string[] = [];
    const { chamberMode, housePopWeight, senateEqualWeight, powers, checks } = this.draft;

    // 1. Representation score (0..44)
    let repScore = 20;
    const isPop = state.bloc === 'populous';
    if (chamberMode === 'bicameral') {
      const houseFit = isPop ? housePopWeight / 100 : 1 - Math.abs(housePopWeight - 75) / 100;
      const senateFit = isPop ? 0.55 + (100 - senateEqualWeight) / 250 : senateEqualWeight / 100;
      // Connecticut / Great Compromise bonus when House is population-heavy and Senate is equal-heavy
      const isGreatCompromise = housePopWeight >= 65 && senateEqualWeight >= 75;
      repScore = 22 + houseFit * 11 + senateFit * 11 + (isGreatCompromise ? 5 : 0);
      if (isGreatCompromise) {
        reasons.push('Supports the bicameral Great Compromise (House by population, equal Senate).');
      } else if (!isPop && senateEqualWeight < 70) {
        reasons.push('Demands equal state votes in the Senate to protect small states.');
      } else if (isPop && housePopWeight < 65) {
        reasons.push('Wants stronger population weighting in the House of Representatives.');
      }
    } else if (chamberMode === 'virginia') {
      if (isPop) {
        repScore = 30 + (housePopWeight / 100) * 12;
        reasons.push('Welcomes Virginia Plan population weight, though small states are furious.');
      } else {
        repScore = 8 + ((100 - housePopWeight) / 100) * 12;
        reasons.push('Threatens walkout over unicameral population plan (wants equal Senate!).');
      }
    } else {
      // new_jersey
      if (!isPop) {
        repScore = 32 + (senateEqualWeight / 100) * 10;
        reasons.push('Approves New Jersey equal-state protection, though large states resist.');
      } else {
        repScore = 10 + (housePopWeight / 100) * 12;
        reasons.push('Opposes unicameral equal-state voting; demands a population-based House.');
      }
    }

    // 2. Federal vs. State powers score (0..36)
    let powerPoints = 0;
    let mismatches = 0;
    const keys = Object.keys(POWER_META) as PowerKey[];
    for (const k of keys) {
      const chosen = powers[k];
      const ideal = state.preferences.preferredPowers[k];
      if (chosen === ideal) {
        powerPoints += 6;
      } else if (chosen === 'shared' || ideal === 'shared') {
        powerPoints += 3.5;
      } else {
        powerPoints += 1;
        mismatches++;
        if (mismatches <= 2) {
          const wantText = ideal === 'federal' ? 'Federal' : 'State-reserved';
          reasons.push(`Prefers ${POWER_META[k].label} to be ${wantText}.`);
        }
      }
    }

    // 3. Separation of powers score (0..20)
    const activeChecks =
      (checks.presidentialVeto ? 1 : 0) +
      (checks.judicialReview ? 1 : 0) +
      (checks.senateConfirmation ? 1 : 0) +
      (checks.houseRevenueOrigin ? 1 : 0);
    const checksPoints = Math.min(20, (activeChecks / 4) * 18 * state.preferences.checksWeight);
    if (activeChecks < 3) {
      reasons.push('Wants stronger 3-branch checks & balances in the Institutional Architecture.');
    } else {
      reasons.push('Encouraged by clear separation of Legislative, Executive, and Judicial checks.');
    }

    const total = Math.max(
      5,
      Math.min(100, Math.round(repScore + powerPoints + checksPoints + state.approvalBonus))
    );
    return { target: total, reasons };
  }

  public recomputeAllApprovals(snapImmediate: boolean): void {
    for (const st of this.states) {
      if (st.walkedOut) continue;
      const { target } = this.evaluateStateTarget(st);
      if (snapImmediate) {
        st.approval = target;
      } else {
        // Move briskly toward target so player sees immediate clear feedback
        st.approval = Math.round(st.approval + (target - st.approval) * 0.72);
      }
    }
    this.updateScore();
  }

  public getMetrics(): ConventionMetrics {
    let supportingStates = 0;
    let activeStates = 0;
    let walkedOutStates = 0;

    for (const st of this.states) {
      if (st.walkedOut) {
        walkedOutStates++;
      } else {
        activeStates++;
        if (st.approval >= SUPPORT_THRESHOLD) {
          supportingStates++;
        }
      }
    }

    // Federalism balance (0 = pure confederation/state, 100 = total centralization; ideal 45..78)
    let fedSum = 0;
    let weightSum = 0;
    for (const k of Object.keys(POWER_META) as PowerKey[]) {
      const w = POWER_META[k].federalWeight;
      weightSum += w;
      const owner = this.draft.powers[k];
      if (owner === 'federal') fedSum += w;
      else if (owner === 'shared') fedSum += w * 0.55;
    }
    const federalBalance = Math.round((fedSum / weightSum) * 100);

    // Checks score (0..100)
    const c = this.draft.checks;
    const checksCount =
      (c.presidentialVeto ? 1 : 0) +
      (c.judicialReview ? 1 : 0) +
      (c.senateConfirmation ? 1 : 0) +
      (c.houseRevenueOrigin ? 1 : 0);
    const checksScore = checksCount * 25;

    // Workability (0..100): needs viable national powers (defense, commerce, taxation/currency), checks, and chamber stability
    let workability = 0;
    if (this.draft.chamberMode === 'bicameral') workability += 26;
    else workability += 14;

    if (this.draft.powers.defense === 'federal') workability += 14;
    else if (this.draft.powers.defense === 'shared') workability += 8;

    if (this.draft.powers.commerce === 'federal') workability += 12;
    else if (this.draft.powers.commerce === 'shared') workability += 7;

    if (this.draft.powers.taxation !== 'state') workability += 10;
    if (this.draft.powers.courts !== 'state') workability += 8;
    if (this.draft.powers.currency === 'federal') workability += 6;
    // Keeping local elections with states prevents over-centralization backlash
    if (this.draft.powers.elections !== 'federal') workability += 4;

    workability += Math.round(checksScore * 0.2);
    workability = Math.max(0, Math.min(100, workability));

    const canRatify =
      this.screen === 'playing' &&
      supportingStates >= REQUIRED_STATES &&
      workability >= WORKABILITY_THRESHOLD &&
      walkedOutStates < MAX_WALKOUTS;

    return {
      supportingStates,
      activeStates,
      walkedOutStates,
      workability,
      federalBalance,
      checksScore,
      canRatify,
    };
  }

  private updateScore(): void {
    const m = this.getMetrics();
    const avgApproval =
      this.states.reduce((acc, s) => acc + (s.walkedOut ? 0 : s.approval), 0) /
      Math.max(1, m.activeStates);
    this.score = Math.max(
      0,
      Math.round(
        m.supportingStates * 120 +
          m.workability * 4 +
          avgApproval * 3 -
          m.walkedOutStates * 180 +
          Math.max(0, this.maxDays - this.day) * 2
      )
    );
  }

  public caucusWithState(stateId: string): { ok: boolean; message: string } {
    const st = this.states.find((s) => s.id === stateId);
    if (!st || st.walkedOut) {
      return { ok: false, message: 'This delegation has already walked out of the hall.' };
    }
    if (st.caucusCooldown > 0) {
      return {
        ok: false,
        message: `${st.name} needs ${Math.ceil(st.caucusCooldown)}s before another private caucus.`,
      };
    }
    st.approvalBonus = Math.min(22, st.approvalBonus + 7);
    st.tension = Math.max(0, st.tension - 18);
    st.caucusCooldown = 14;
    this.recomputeAllApprovals(false);
    const msg = `Shared draft notes with ${st.name}: +7% support, -18% tension.`;
    this.setToast(msg);
    return { ok: true, message: msg };
  }

  /** Tactical Action 1: Temporary Recess to cool tempers and broker backroom deals */
  public triggerRecess(): { ok: boolean; message: string } {
    if (this.screen !== 'playing') return { ok: false, message: 'Session not active.' };
    if (this.recessCooldown > 0) {
      return {
        ok: false,
        message: `Recess bell available in ${Math.ceil(this.recessCooldown)}s.`,
      };
    }
    this.recessCooldown = 26;
    this.recessActiveTimer = 6;

    // Cool down every active delegation and grant backroom deal boost to the 2 tensest states
    const active = this.states.filter((s) => !s.walkedOut);
    const tensest = [...active].sort((a, b) => b.tension - a.tension).slice(0, 2);

    for (const st of active) {
      st.tension = Math.max(0, st.tension - 28);
    }
    for (const st of tensest) {
      st.approvalBonus = Math.min(22, st.approvalBonus + 6);
      st.tension = Math.max(0, st.tension - 10);
    }
    this.recomputeAllApprovals(false);
    const names = tensest.map((s) => s.name).join(' & ');
    const msg = `Temporary Recess! Backroom talks calmed the hall and eased ${names}.`;
    this.setToast(msg, 4.8);
    return { ok: true, message: msg };
  }

  /** Tactical Action 2: Break Deadlock (Leak Elite Interference OR Trade Minor Power) */
  public resolveDeadlock(choice: 'leak_press' | 'trade_power'): { ok: boolean; message: string } {
    if (!this.activeCrisis || this.activeCrisis.type !== 'deadlock') {
      return { ok: false, message: 'No active deadlock to resolve.' };
    }
    const target = this.states.find((s) => s.id === this.activeCrisis!.targetStateId);
    this.activeCrisis = null;
    this.crisisTimer = 22;

    if (choice === 'leak_press') {
      // Publicly discredit obstructionist elites -> boosts small/moderate states, slight tension on 2 populous
      for (const st of this.states) {
        if (st.walkedOut) continue;
        if (st.id === target?.id || st.bloc === 'small') {
          st.approvalBonus = Math.min(24, st.approvalBonus + 9);
          st.tension = Math.max(0, st.tension - 12);
        } else {
          st.tension = Math.min(95, st.tension + 7);
        }
      }
      this.recomputeAllApprovals(false);
      const msg = `Leaked elite interference to the Philadelphia press! Public pressure broke the deadlock.`;
      this.setToast(msg, 5);
      return { ok: true, message: msg };
    } else {
      // Trade minor power allocation (elections -> state) to break tie cleanly
      this.draft.powers.elections = 'state';
      if (target && !target.walkedOut) {
        target.approvalBonus = Math.min(24, target.approvalBonus + 14);
        target.tension = Math.max(0, target.tension - 24);
      }
      for (const st of this.states) {
        if (!st.walkedOut) st.tension = Math.max(0, st.tension - 10);
      }
      this.recomputeAllApprovals(false);
      const msg = `Traded local election oversight to states—deadlock broken and tensions cooled!`;
      this.setToast(msg, 5);
      return { ok: true, message: msg };
    }
  }

  /** Tactical Action 3: Outside Lobbyist (Bar All Visitors OR Grant Economic Favor) */
  public resolveLobbyist(choice: 'bar_visitors' | 'grant_favor'): { ok: boolean; message: string } {
    if (!this.activeCrisis || this.activeCrisis.type !== 'lobbyist') {
      return { ok: false, message: 'No outside lobbyist in the hall.' };
    }
    const target = this.states.find((s) => s.id === this.activeCrisis!.targetStateId);
    this.activeCrisis = null;
    this.crisisTimer = 24;

    if (choice === 'bar_visitors') {
      for (const st of this.states) {
        if (st.walkedOut) continue;
        if (['md', 'va', 'ct', 'ma', 'de'].includes(st.id)) {
          st.approvalBonus = Math.min(24, st.approvalBonus + 7);
        }
        st.tension = Math.max(0, st.tension - 10);
      }
      this.recomputeAllApprovals(false);
      const msg = `Doors bolted! Outside visitors barred—delegates applaud convention integrity.`;
      this.setToast(msg, 5);
      return { ok: true, message: msg };
    } else {
      if (target && !target.walkedOut) {
        target.approvalBonus = Math.min(24, target.approvalBonus + 18);
        target.tension = Math.max(0, target.tension - 16);
      }
      // Neighboring commercial state also warms up, while purist states raise tension
      const ally = this.states.find(
        (s) => !s.walkedOut && s.id !== target?.id && s.approval < SUPPORT_THRESHOLD
      );
      if (ally) {
        ally.approvalBonus = Math.min(24, ally.approvalBonus + 10);
      }
      for (const st of this.states) {
        if (!st.walkedOut && ['md', 'va'].includes(st.id) && st.id !== target?.id) {
          st.tension = Math.min(95, st.tension + 11);
        }
      }
      this.recomputeAllApprovals(false);
      const msg = `Granted commercial charter favor to allied lobbyists—secured insider backing for ${target?.name ?? 'the bloc'}!`;
      this.setToast(msg, 5);
      return { ok: true, message: msg };
    }
  }

  public callRatificationVote(): { ok: boolean; message: string } {
    const m = this.getMetrics();
    if (!m.canRatify) {
      const needStates = Math.max(0, REQUIRED_STATES - m.supportingStates);
      const needWork = Math.max(0, WORKABILITY_THRESHOLD - m.workability);
      const msg =
        needStates > 0
          ? `Need ${needStates} more supporting state${needStates > 1 ? 's' : ''} (9 required) to ratify.`
          : `Constitution workability is ${m.workability}% (need ${WORKABILITY_THRESHOLD}%+ — add federal powers & 3-branch checks).`;
      this.setToast(msg, 4.5);
      return { ok: false, message: msg };
    }
    this.screen = 'gameover';
    this.outcome = 'ratified';
    this.activeCrisis = null;
    this.updateScore();
    this.score += 500;
    return {
      ok: true,
      message: `Ratified by ${m.supportingStates} of ${m.activeStates} states! The Federal Union endures.`,
    };
  }

  /** Advance simulation deterministically by dt seconds */
  public step(dt: number): {
    walkoutState?: StateDelegation;
    crisisSpawned?: ActiveCrisis;
    crisisExpired?: boolean;
  } {
    const events: {
      walkoutState?: StateDelegation;
      crisisSpawned?: ActiveCrisis;
      crisisExpired?: boolean;
    } = {};

    if (this.toastTimer > 0) {
      this.toastTimer = Math.max(0, this.toastTimer - dt);
      if (this.toastTimer === 0) this.toast = '';
    }

    if (this.screen !== 'playing' || this.paused) return events;

    if (this.recessCooldown > 0) {
      this.recessCooldown = Math.max(0, this.recessCooldown - dt);
    }
    if (this.recessActiveTimer > 0) {
      this.recessActiveTimer = Math.max(0, this.recessActiveTimer - dt);
    }

    // Advance summer 1787 calendar (~1 day every 3.2 seconds -> ~5.3 min generous session)
    this.dayAccum += dt;
    if (this.dayAccum >= 3.2) {
      const days = Math.floor(this.dayAccum / 3.2);
      this.dayAccum -= days * 3.2;
      this.day = Math.min(this.maxDays, this.day + days);
      if (this.day >= this.maxDays) {
        this.screen = 'gameover';
        this.outcome = 'dissolved_time';
        this.updateScore();
        return events;
      }
    }

    // Update each delegation's approval drift, cooldown, and tension
    const recessDamping = this.recessActiveTimer > 0 ? 0.1 : 1.0;
    for (const st of this.states) {
      if (st.walkedOut) continue;
      if (st.caucusCooldown > 0) {
        st.caucusCooldown = Math.max(0, st.caucusCooldown - dt);
      }
      const { target } = this.evaluateStateTarget(st);
      if (Math.abs(target - st.approval) > 0.2) {
        st.approval += (target - st.approval) * Math.min(1, dt * 1.4);
      }

      // Tension rises when approval is low (<50), cools slowly when approval is high (>=65)
      if (st.approval < 48) {
        const rate = ((50 - st.approval) * 0.085) * recessDamping;
        st.tension = Math.min(100, st.tension + rate * dt);
      } else if (st.approval >= 64) {
        st.tension = Math.max(0, st.tension - 2.2 * dt);
      } else {
        st.tension = Math.min(100, st.tension + 0.35 * recessDamping * dt);
      }

      // Extra tension if this state is currently in an unresolved crisis
      if (this.activeCrisis && this.activeCrisis.targetStateId === st.id) {
        st.tension = Math.min(100, st.tension + 1.8 * recessDamping * dt);
      }

      if (st.tension >= 100) {
        st.walkedOut = true;
        st.approval = 0;
        events.walkoutState = st;
        this.setToast(`${st.name} walked out of Independence Hall!`, 5);
        const m = this.getMetrics();
        if (m.walkedOutStates >= MAX_WALKOUTS) {
          this.screen = 'gameover';
          this.outcome = 'dissolved_walkout';
          this.activeCrisis = null;
          this.updateScore();
          return events;
        }
      }
    }

    // Handle active crisis countdown or spawn new crisis (alternating Deadlock & Outside Lobbyist)
    if (this.activeCrisis) {
      this.activeCrisis.timeRemaining -= dt;
      if (this.activeCrisis.timeRemaining <= 0) {
        const target = this.states.find((s) => s.id === this.activeCrisis!.targetStateId);
        if (target && !target.walkedOut) {
          target.tension = Math.min(98, target.tension + 14);
          target.approvalBonus = Math.max(-12, target.approvalBonus - 5);
        }
        this.activeCrisis = null;
        this.crisisTimer = 18;
        events.crisisExpired = true;
        this.setToast('Crisis went unaddressed—tempers flared on the floor!', 4);
      }
    } else {
      this.crisisTimer -= dt;
      if (this.crisisTimer <= 0) {
        const crisis = this.spawnNextCrisis();
        if (crisis) {
          this.activeCrisis = crisis;
          events.crisisSpawned = crisis;
        }
        this.crisisTimer = 24;
      }
    }

    this.updateScore();
    return events;
  }

  private spawnNextCrisis(): ActiveCrisis | null {
    const active = this.states.filter((s) => !s.walkedOut);
    if (active.length === 0) return null;

    // Pick an undecided or tense state
    const sorted = [...active].sort((a, b) => a.approval - b.approval);
    const target = sorted[Math.min(sorted.length - 1, this.crisisSeq % Math.min(4, sorted.length))];
    const isLobbyist = this.crisisSeq % 2 === 1;
    this.crisisSeq++;

    if (isLobbyist) {
      return {
        id: `crisis_${this.crisisSeq}`,
        type: 'lobbyist',
        targetStateId: target.id,
        title: `Outside Lobbyist Approaching ${target.name}`,
        description: `A merchant financier slipped past the corridor guards to sway ${target.name}. Bar all outside visitors or grant a special economic favor?`,
        timeRemaining: 28,
      };
    }

    return {
      id: `crisis_${this.crisisSeq}`,
      type: 'deadlock',
      targetStateId: target.id,
      title: `Committee Deadlock at ${target.name}'s Desk`,
      description: `Obstructionist elites have deadlocked ${target.name}'s vote! Leak their interference to the local press or trade a minor power allocation to break the tie.`,
      timeRemaining: 28,
    };
  }

  public getSnapshot(): GameStateSnapshot {
    const metrics = this.getMetrics();
    return {
      screen: this.screen,
      score: this.score,
      lives: Math.max(0, MAX_WALKOUTS - metrics.walkedOutStates),
      outcome: this.outcome,
      day: this.day,
      maxDays: this.maxDays,
      recessCooldown: this.recessCooldown,
      recessActiveTimer: this.recessActiveTimer,
      draft: {
        ...this.draft,
        powers: { ...this.draft.powers },
        checks: { ...this.draft.checks },
      },
      states: this.states.map((s) => ({ ...s })),
      metrics,
      activeCrisis: this.activeCrisis ? { ...this.activeCrisis } : null,
      player: { ...this.playerPos },
      toast: this.toast,
    };
  }
}

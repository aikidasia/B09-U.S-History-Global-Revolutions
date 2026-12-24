import EventEmitter from 'eventemitter3';
import { BROADSIDE_CATALOG, CONCERNS, RATIFICATION_TARGET, STATE_CONVENTIONS } from './data';
import {
  BroadsideCard,
  ConcernId,
  EngineState,
  PublishResult,
  StateProgress
} from './types';

export interface EngineEvents {
  change: (state: EngineState) => void;
  card_placed: (card: BroadsideCard) => void;
  wax_toggled: (attached: boolean) => void;
  published: (result: PublishResult, card: BroadsideCard) => void;
  state_ratified: (stateName: string, totalRatified: number) => void;
  state_deadlocked: (stateName: string) => void;
  backlash: (shortage: 'ink' | 'type' | null) => void;
  courier_dispatched: () => void;
  sub_drive: () => void;
  gameover: (victory: boolean, score: number) => void;
}

export class RatificationEngine extends EventEmitter<EngineEvents> {
  public state: EngineState;
  private cardSeq = 1;
  private rngSeed = 1787;

  constructor(initialBestScore = 0) {
    super();
    this.state = this.createInitialState(initialBestScore);
  }

  private nextRand(): number {
    // Deterministic LCG for reproducible simulations
    this.rngSeed = (this.rngSeed * 1664525 + 1013904223) >>> 0;
    return this.rngSeed / 4294967296;
  }

  private createInitialState(bestScore: number): EngineState {
    const states: StateProgress[] = STATE_CONVENTIONS.map((cfg, idx) => ({
      id: cfg.id,
      name: cfg.name,
      abbr: cfg.abbr,
      date: cfg.date,
      status: idx === 0 ? 'active' : 'pending',
      support: cfg.startSupport,
      roundsLeft: cfg.rounds,
      maxRounds: cfg.rounds,
      libertyObjections: cfg.libertyObjections,
      concerns: [...cfg.concerns],
      activeConcernIndex: 0,
      flavor: cfg.flavor,
      subDriveUsed: false
    }));

    return {
      screen: 'title',
      victory: false,
      lossReason: null,
      score: 0,
      bestScore,
      ratifiedCount: 0,
      deadlockedCount: 0,
      ratificationTarget: RATIFICATION_TARGET,
      subscriptions: 100,
      maxSubscriptions: 200,
      ink: 4,
      maxInk: 5,
      typeMetal: 4,
      maxTypeMetal: 5,
      shortage: null,
      activeStateIndex: 0,
      states,
      hand: [],
      placedCardUid: null,
      billOfRightsAttached: false,
      lastResult: null,
      turnCount: 0,
      editionsPublished: 0,
      protestsActive: false,
      paused: false
    };
  }

  public setBestScore(best: number): void {
    if (best > this.state.bestScore) {
      this.state.bestScore = best;
      this.emit('change', this.state);
    }
  }

  public getActiveState(): StateProgress | null {
    if (this.state.activeStateIndex < 0 || this.state.activeStateIndex >= this.state.states.length) {
      return null;
    }
    return this.state.states[this.state.activeStateIndex];
  }

  public getActiveConcern(): ConcernId | null {
    const st = this.getActiveState();
    if (!st) return null;
    return st.concerns[st.activeConcernIndex % st.concerns.length];
  }

  public startNewGame(): void {
    const best = this.state.bestScore;
    this.rngSeed = 1787 + Math.floor(Math.random() * 900);
    this.cardSeq = 1;
    this.state = this.createInitialState(best);
    this.state.screen = 'playing';
    this.drawHandForActiveState();
    this.emit('change', this.state);
  }

  public returnToTitle(): void {
    const best = this.state.bestScore;
    this.state = this.createInitialState(best);
    this.state.screen = 'title';
    this.emit('change', this.state);
  }

  private makeCardInstance(template: Omit<BroadsideCard, 'uid'>): BroadsideCard {
    return {
      ...template,
      uid: `card_${this.cardSeq++}`
    };
  }

  private drawHandForActiveState(): void {
    const concern = this.getActiveConcern();
    if (!concern) {
      this.state.hand = [];
      return;
    }

    // Always include the matching Federalist essay and matching Anti-Federalist critique,
    // plus 2 non-matching rival essays (1 Fed, 1 Anti) shuffled into the 4-card counter tray.
    const fedMatch = BROADSIDE_CATALOG.find((c) => c.type === 'federalist' && c.concernId === concern)!;
    const antiMatch = BROADSIDE_CATALOG.find((c) => c.type === 'antifederalist' && c.concernId === concern)!;

    const otherFeds = BROADSIDE_CATALOG.filter((c) => c.type === 'federalist' && c.concernId !== concern);
    const otherAntis = BROADSIDE_CATALOG.filter((c) => c.type === 'antifederalist' && c.concernId !== concern);

    const distractorFed = otherFeds[Math.floor(this.nextRand() * otherFeds.length)];
    const distractorAnti = otherAntis[Math.floor(this.nextRand() * otherAntis.length)];

    const picked = [fedMatch, antiMatch, distractorFed, distractorAnti].map((t) =>
      this.makeCardInstance(t)
    );

    // Fisher-Yates shuffle
    for (let i = picked.length - 1; i > 0; i--) {
      const j = Math.floor(this.nextRand() * (i + 1));
      [picked[i], picked[j]] = [picked[j], picked[i]];
    }

    this.state.hand = picked;
    this.state.placedCardUid = null;
    this.state.billOfRightsAttached = false;
  }

  public placeCard(uid: string | null): void {
    if (this.state.screen !== 'playing' || this.state.paused) return;
    if (uid === null) {
      this.state.placedCardUid = null;
      this.emit('change', this.state);
      return;
    }
    const card = this.state.hand.find((c) => c.uid === uid);
    if (!card) return;
    this.state.placedCardUid = uid;
    this.emit('card_placed', card);
    this.emit('change', this.state);
  }

  public getPlacedCard(): BroadsideCard | null {
    if (!this.state.placedCardUid) return null;
    return this.state.hand.find((c) => c.uid === this.state.placedCardUid) || null;
  }

  public canAffordBillOfRights(): boolean {
    // Needs 2 ink (1 for broadside + 1 for seal) and 1 type, OR 1 ink + 1 type + 20 extra subs
    return (
      (this.state.ink >= 2 && this.state.typeMetal >= 1) ||
      (this.state.ink >= 1 && this.state.typeMetal >= 1 && this.state.subscriptions >= 25)
    );
  }

  public toggleBillOfRights(): boolean {
    if (this.state.screen !== 'playing' || this.state.paused) return false;
    if (!this.state.billOfRightsAttached && !this.canAffordBillOfRights()) {
      return false;
    }
    this.state.billOfRightsAttached = !this.state.billOfRightsAttached;
    this.emit('wax_toggled', this.state.billOfRightsAttached);
    this.emit('change', this.state);
    return true;
  }

  public canPublish(): { ok: boolean; reason?: string } {
    if (this.state.screen !== 'playing') return { ok: false, reason: 'Press closed' };
    if (!this.state.placedCardUid) return { ok: false, reason: 'Place a broadside first' };
    if (this.state.ink < 1) return { ok: false, reason: 'Out of Ink! Dispatch a Courier.' };
    if (this.state.typeMetal < 1) return { ok: false, reason: 'Out of Lead Type! Dispatch a Courier.' };
    return { ok: true };
  }

  public publishPlacedCard(): PublishResult | null {
    const check = this.canPublish();
    if (!check.ok) return null;

    const st = this.getActiveState();
    const card = this.getPlacedCard();
    const activeConcern = this.getActiveConcern();
    if (!st || !card || !activeConcern) return null;

    const useBoR = this.state.billOfRightsAttached;

    // Spend supplies
    this.state.ink = Math.max(0, this.state.ink - 1);
    this.state.typeMetal = Math.max(0, this.state.typeMetal - 1);
    let borSubCost = 0;
    if (useBoR) {
      if (this.state.ink >= 1) {
        this.state.ink -= 1;
      } else {
        borSubCost = 20;
      }
    }

    const isMatch = card.concernId === activeConcern;
    const highLibertyPressure = st.libertyObjections >= 2;
    let outcome: PublishResult['outcome'] = 'solid';
    let supportDelta = 0;
    let subsDelta = -borSubCost;
    let libertyDelta = 0;
    let headline = '';
    let detail = '';
    let shortageTriggered: 'ink' | 'type' | null = null;

    if (!isMatch) {
      // Mismatched essay -> PUBLIC BACKLASH!
      outcome = 'backlash';
      supportDelta = useBoR ? 4 : -8;
      subsDelta -= 24;
      this.state.protestsActive = true;
      shortageTriggered = this.state.turnCount % 2 === 0 ? 'ink' : 'type';
      this.state.shortage = shortageTriggered;
      if (shortageTriggered === 'ink') {
        this.state.ink = Math.max(0, this.state.ink - 1);
      } else {
        this.state.typeMetal = Math.max(0, this.state.typeMetal - 1);
      }
      headline = `PUBLIC BACKLASH IN ${st.name.toUpperCase()}!`;
      detail = `Delegates wanted ${CONCERNS[activeConcern].label}, not ${CONCERNS[card.concernId].label}. Local protests disrupt ${shortageTriggered === 'ink' ? 'ink' : 'lead type'} shipments!`;
    } else if (card.type === 'federalist' && highLibertyPressure && !useBoR) {
      // Matched Federalist essay, BUT ignored high Anti-Federalist liberty objections -> LIBERTY STALL!
      outcome = 'stall';
      supportDelta = 10;
      subsDelta -= 12;
      this.state.protestsActive = true;
      headline = `LIBERTY STALL IN ${st.name.toUpperCase()}!`;
      detail = `Anti-Federalists block the vote! Stamp the Bill of Rights Compromise or publish a Liberty Critique to break the stall.`;
    } else {
      // Well-matched edition!
      this.state.protestsActive = false;
      this.state.shortage = null;
      supportDelta = card.baseSwing;
      subsDelta += card.subBonus;

      if (card.type === 'antifederalist') {
        const relief = Math.min(st.libertyObjections, card.libertyRelief);
        libertyDelta = -relief;
        st.libertyObjections = Math.max(0, st.libertyObjections - relief);
        if (relief > 0) {
          supportDelta += 12;
          outcome = 'triumph';
          headline = `LIBERTY OBJECTIONS EASED IN ${st.name.toUpperCase()}!`;
          detail = `Balanced press wins skeptical delegates (+${supportDelta}% Ratification, -${relief} Liberty Objection).`;
        } else {
          outcome = 'solid';
          headline = `CRITIQUE PUBLISHED IN ${st.name.toUpperCase()}`;
          detail = `Readers appreciate open debate on ${CONCERNS[activeConcern].label} (+${supportDelta}% Ratification).`;
        }
      } else {
        outcome = 'triumph';
        headline = `FEDERALIST DISPATCH SWAYS ${st.name.toUpperCase()}!`;
        detail = `Persuasive argument on ${CONCERNS[activeConcern].label} surges ratification (+${supportDelta}%).`;
      }

      if (useBoR) {
        const hadLiberty = st.libertyObjections > 0;
        const cleared = st.libertyObjections;
        libertyDelta -= cleared;
        st.libertyObjections = 0;
        const borBonus = hadLiberty ? 28 : 14;
        supportDelta += borBonus;
        subsDelta += 10;
        outcome = 'triumph';
        headline = `BILL OF RIGHTS COMPROMISE SWEEPS ${st.name.toUpperCase()}!`;
        detail = hadLiberty
          ? `Explicit liberty amendments unite both factions (+${supportDelta}% Ratification, Objections Cleared!).`
          : `Constitutional safeguard pledge boosts trust (+${supportDelta}% Ratification).`;
      }
    }

    // Apply deltas
    st.support = Math.max(0, Math.min(100, st.support + supportDelta));
    st.roundsLeft = Math.max(0, st.roundsLeft - 1);
    this.state.subscriptions = Math.max(
      0,
      Math.min(this.state.maxSubscriptions, this.state.subscriptions + subsDelta)
    );
    this.state.turnCount += 1;
    this.state.editionsPublished += 1;

    if (outcome === 'triumph') {
      this.state.score += 120 + (useBoR ? 60 : 0);
    } else if (outcome === 'solid') {
      this.state.score += 75;
    } else if (outcome === 'stall') {
      this.state.score += 20;
    }

    let stateChanged: 'ratified' | 'deadlocked' | undefined;

    // Check if state ratified or deadlocked
    if (st.support >= 100) {
      st.status = 'ratified';
      this.state.ratifiedCount += 1;
      this.state.score += 250 + st.roundsLeft * 50;
      // Modest supply restock between conventions
      this.state.ink = Math.min(this.state.maxInk, this.state.ink + 1);
      this.state.typeMetal = Math.min(this.state.maxTypeMetal, this.state.typeMetal + 1);
      stateChanged = 'ratified';
      headline = `${st.name.toUpperCase()} RATIFIES THE CONSTITUTION!`;
      detail = `${this.state.ratifiedCount} of ${this.state.ratificationTarget} states secured. Fresh ink & type arrive for the next convention.`;
    } else if (st.roundsLeft <= 0) {
      st.status = 'deadlocked';
      this.state.deadlockedCount += 1;
      this.state.subscriptions = Math.max(0, this.state.subscriptions - 15);
      stateChanged = 'deadlocked';
      headline = `${st.name.toUpperCase()} CONVENTION DEADLOCKS!`;
      detail = `Ratification stalled at ${st.support}%. The press moves on to the next pivotal state.`;
    } else {
      // Advance to the next constitutional concern in this state
      st.activeConcernIndex = (st.activeConcernIndex + 1) % st.concerns.length;
    }

    const result: PublishResult = {
      outcome,
      headline,
      detail,
      supportDelta,
      subsDelta,
      libertyDelta,
      stateChanged,
      shortageTriggered,
      usedBillOfRights: useBoR
    };
    this.state.lastResult = result;

    this.emit('published', result, card);
    if (outcome === 'backlash') {
      this.emit('backlash', shortageTriggered);
    }
    if (stateChanged === 'ratified') {
      this.emit('state_ratified', st.name, this.state.ratifiedCount);
    } else if (stateChanged === 'deadlocked') {
      this.emit('state_deadlocked', st.name);
    }

    // Check win/loss or advance to next state
    this.evaluateCampaignProgress(stateChanged !== undefined);
    this.emit('change', this.state);
    return result;
  }

  private evaluateCampaignProgress(stateFinished: boolean): void {
    // 1. Victory check: 9 ratified states!
    if (this.state.ratifiedCount >= this.state.ratificationTarget) {
      this.state.screen = 'gameover';
      this.state.victory = true;
      this.state.score += this.state.subscriptions * 4;
      if (this.state.score > this.state.bestScore) {
        this.state.bestScore = this.state.score;
      }
      this.emit('gameover', true, this.state.score);
      return;
    }

    // 2. Bankruptcy check
    if (this.state.subscriptions <= 0) {
      this.state.screen = 'gameover';
      this.state.victory = false;
      this.state.lossReason =
        'Your newspaper ran out of subscriptions after mounting public backlash and had to close its doors.';
      if (this.state.score > this.state.bestScore) {
        this.state.bestScore = this.state.score;
      }
      this.emit('gameover', false, this.state.score);
      return;
    }

    // 3. Advance to next pending state if current finished
    if (stateFinished) {
      const nextIdx = this.state.states.findIndex((s) => s.status === 'pending');
      const remainingPending = this.state.states.filter((s) => s.status === 'pending').length;

      if (nextIdx === -1 || this.state.ratifiedCount + remainingPending < this.state.ratificationTarget) {
        this.state.screen = 'gameover';
        this.state.victory = false;
        this.state.lossReason = `Too many pivotal state conventions deadlocked (${this.state.ratifiedCount} of ${this.state.ratificationTarget} ratified). The Union fell short of the 9-state threshold.`;
        if (this.state.score > this.state.bestScore) {
          this.state.bestScore = this.state.score;
        }
        this.emit('gameover', false, this.state.score);
        return;
      }

      this.state.activeStateIndex = nextIdx;
      this.state.states[nextIdx].status = 'active';
      this.state.protestsActive = false;
      this.state.shortage = null;
    }

    // Draw fresh hand for the current state & concern
    this.drawHandForActiveState();
  }

  public dispatchCourier(): boolean {
    if (this.state.screen !== 'playing' || this.state.paused) return false;
    if (this.state.subscriptions < 15) return false;
    if (this.state.ink >= this.state.maxInk && this.state.typeMetal >= this.state.maxTypeMetal && !this.state.shortage) {
      return false;
    }

    this.state.subscriptions = Math.max(0, this.state.subscriptions - 15);
    this.state.ink = Math.min(this.state.maxInk, this.state.ink + 2);
    this.state.typeMetal = Math.min(this.state.maxTypeMetal, this.state.typeMetal + 2);
    this.state.shortage = null;
    this.state.protestsActive = false;
    this.state.lastResult = {
      outcome: 'solid',
      headline: 'COURIER DELIVERED FRESH SUPPLIES!',
      detail: 'Swift post riders restocked +2 Ink and +2 Lead Type (-15 Subscriptions).',
      supportDelta: 0,
      subsDelta: -15,
      libertyDelta: 0,
      usedBillOfRights: false
    };
    this.emit('courier_dispatched');
    this.emit('change', this.state);
    return true;
  }

  public runSubscriptionDrive(): boolean {
    if (this.state.screen !== 'playing' || this.state.paused) return false;
    const st = this.getActiveState();
    if (!st || st.subDriveUsed) return false;
    if (this.state.ink < 1) return false;

    this.state.ink -= 1;
    st.subDriveUsed = true;
    this.state.subscriptions = Math.min(this.state.maxSubscriptions, this.state.subscriptions + 30);
    this.state.lastResult = {
      outcome: 'solid',
      headline: 'SUBSCRIPTION DRIVE SUCCEEDS!',
      detail: `Town criers sold special colonial almanacs across ${st.name} (+30 Subscriptions, -1 Ink).`,
      supportDelta: 0,
      subsDelta: 30,
      libertyDelta: 0,
      usedBillOfRights: false
    };
    this.emit('sub_drive');
    this.emit('change', this.state);
    return true;
  }

  public setPaused(paused: boolean): void {
    this.state.paused = paused;
    this.emit('change', this.state);
  }
}

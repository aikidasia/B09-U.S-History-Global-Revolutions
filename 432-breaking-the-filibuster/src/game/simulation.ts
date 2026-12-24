import EventEmitter from 'eventemitter3';
import type {
  ActionResult,
  FloorEvent,
  GameScreen,
  GameSnapshot,
  LogEntry,
  Milestone,
  OpinionPoint,
  SeatStatus,
  SenateBloc,
  SenateBlocId,
  SenateSeat,
} from '../types';

export interface SimEvents {
  update: [snapshot: GameSnapshot];
  seatsFlipped: [seatIds: number[], toStatus: SeatStatus, reason: string];
  pressFlash: [opinionGain: number, countered: boolean];
  crisisTriggered: [event: FloorEvent];
  gavelStrike: [major: boolean];
  gameEnded: [snapshot: GameSnapshot];
}

const ROW_COUNTS = [18, 23, 27, 32]; // Total = 100 seats

interface BlocConfig {
  id: SenateBlocId;
  name: string;
  shortName: string;
  description: string;
  bargainTitle: string;
  bargainNote: string;
  baseWhipPower: number;
  baseBargainCost: number;
  coalition: number;
  undecided: number;
  filibuster: number;
}

const BLOC_CONFIGS: BlocConfig[] = [
  {
    id: 'northern',
    name: 'Northern Progressive Bloc',
    shortName: 'Northern',
    description: 'Firmly backs Title II public accommodations and federal voting-rights preclearance. Expects Enforcement ≥ 60%.',
    bargainTitle: 'Enforcement Caucus Pledge',
    bargainNote: 'Already unified in the Coalition.',
    baseWhipPower: 1,
    baseBargainCost: 4,
    coalition: 36,
    undecided: 0,
    filibuster: 0,
  },
  {
    id: 'northeast',
    name: 'Northeast Bipartisan Moderates',
    shortName: 'Northeast',
    description: 'Supportive of civil rights but cautious on federal-state jurisdiction. Highly receptive to committee whipping.',
    bargainTitle: 'Bipartisan Committee Assurance',
    bargainNote: 'Minor procedural clarification to lock in remaining holdouts.',
    baseWhipPower: 1,
    baseBargainCost: 5,
    coalition: 10,
    undecided: 4,
    filibuster: 0,
  },
  {
    id: 'midwest',
    name: 'Midwest Swing Moderates',
    shortName: 'Midwest',
    description: 'The decisive hinge of the 67-vote cloture supermajority. Responds strongly to Public Opinion and committee deals.',
    bargainTitle: 'State-Agency Grace Period',
    bargainNote: 'Gives state commissions 30 days before federal intervention.',
    baseWhipPower: 1,
    baseBargainCost: 6,
    coalition: 6,
    undecided: 10,
    filibuster: 0,
  },
  {
    id: 'western',
    name: 'Western & Mountain Bloc',
    shortName: 'Western',
    description: 'Independent swing votes skeptical of cloture precedent. Persuaded by public momentum or targeted compromises.',
    bargainTitle: 'Judicial Review Refinement',
    bargainNote: 'Clarifies federal court review procedures on enforcement orders.',
    baseWhipPower: 1,
    baseBargainCost: 6,
    coalition: 4,
    undecided: 6,
    filibuster: 2,
  },
  {
    id: 'border',
    name: 'Border-State Swing Bloc',
    shortName: 'Border',
    description: 'Tough swing votes under intense home-state pressure. Televised grassroots marches and bargains move them.',
    bargainTitle: 'Phased Compliance Schedule',
    bargainNote: 'Gradual rollout of public-accommodations enforcement provisions.',
    baseWhipPower: 1,
    baseBargainCost: 8,
    coalition: 0,
    undecided: 5,
    filibuster: 3,
  },
  {
    id: 'filibuster',
    name: 'Filibuster Bloc',
    shortName: 'Filibuster',
    description: 'Entrenched opposition holding the Senate floor with marathon speeches and procedural amendments to run out Day 60.',
    bargainTitle: 'No Compromise Available',
    bargainNote: 'Refuses cloture; defeat them by reaching 67 votes elsewhere.',
    baseWhipPower: 0,
    baseBargainCost: 12,
    coalition: 0,
    undecided: 0,
    filibuster: 14,
  },
];

const SCHEDULED_EVENTS: Record<number, Omit<FloorEvent, 'countered'>> = {
  7: {
    id: 'ev_jury_rider',
    day: 7,
    type: 'amendment',
    tag: 'Procedural Amendment',
    headline: 'Jury-Trial Gutting Amendment',
    description: 'Filibuster leaders attach a rider weakening federal contempt enforcement for public-accommodations violations.',
    effectSummary: 'If uncountered by Prime-Time Press: -9% Enforcement Strength.',
    penaltyEnforcement: 9,
  },
  13: {
    id: 'ev_selma_march',
    day: 13,
    type: 'positive',
    tag: 'Televised Grassroots March',
    headline: 'Selma to Montgomery Broadcast',
    description: 'Millions watch peaceful marchers demand federal voting-rights protection across Alabama highways. Public outrage surges.',
    effectSummary: 'Immediate: +12% Public Opinion, +1 Moderate Vote, Voting Rights Preclearance momentum!',
    immediateOpinion: 12,
    immediateVotes: 1,
  },
  19: {
    id: 'ev_media_scandal',
    day: 19,
    type: 'scandal',
    tag: 'Media Scandal',
    headline: 'Partisan Leak Targets Floor Whips',
    description: 'A hostile newspaper column accuses coalition strategists of secret committee horse-trading, rattling swing moderates.',
    effectSummary: 'If uncountered by Prime-Time Press: -9% Public Opinion & -1 Coalition vote.',
    penaltyOpinion: 9,
    penaltyVotes: 1,
  },
  25: {
    id: 'ev_quorum_call',
    day: 25,
    type: 'filibuster',
    tag: 'Filibuster Tactic',
    headline: 'Overnight Quorum Call Marathon',
    description: 'Nonstop 24-hour floor speeches exhaust bipartisan allies and threaten to slip wavering moderates back to Undecided.',
    effectSummary: 'If uncountered by Prime-Time Press: -2 Coalition votes slip to Undecided.',
    penaltyVotes: 2,
  },
  31: {
    id: 'ev_state_optout',
    day: 31,
    type: 'amendment',
    tag: 'Procedural Amendment',
    headline: 'Public-Accommodations Opt-Out Rider',
    description: 'Opposition introduces an amendment allowing states to exempt local businesses from Title II civil rights enforcement.',
    effectSummary: 'If uncountered by Prime-Time Press: -10% Enforcement Strength.',
    penaltyEnforcement: 10,
  },
  37: {
    id: 'ev_civic_rally',
    day: 37,
    type: 'positive',
    tag: 'Grassroots Momentum',
    headline: 'National Clergy & Labor Petition',
    description: 'Bipartisan faith, civic, and labor delegations fill the Capitol rotunda calling for immediate Senate cloture.',
    effectSummary: 'Immediate: +8% Public Opinion & +1 Moderate Vote.',
    immediateOpinion: 8,
    immediateVotes: 1,
  },
  43: {
    id: 'ev_recommit_motion',
    day: 43,
    type: 'amendment',
    tag: 'Procedural Motion',
    headline: 'Motion to Recommit to Committee',
    description: 'Filibuster strategists attempt a surprise floor motion to bury the voting-rights preclearance bill back in committee.',
    effectSummary: 'If uncountered by Prime-Time Press: -2 Coalition votes & -6% Public Opinion.',
    penaltyVotes: 2,
    penaltyOpinion: 6,
  },
  49: {
    id: 'ev_amendment_barrage',
    day: 49,
    type: 'amendment',
    tag: 'Procedural Amendment',
    headline: 'Late-Night Preclearance Gutting Rider',
    description: 'Dozens of weakening amendments target federal voting-rights registrars and ballot-access preclearance.',
    effectSummary: 'If uncountered by Prime-Time Press: -10% Enforcement Strength.',
    penaltyEnforcement: 10,
  },
  55: {
    id: 'ev_final_spotlight',
    day: 55,
    type: 'positive',
    tag: 'National Broadcast',
    headline: 'Historic Cloture Countdown',
    description: 'Evening networks broadcast the Senate roll-call tally board nationwide as the 60-day filibuster approaches its climax.',
    effectSummary: 'Immediate: +7% Public Opinion.',
    immediateOpinion: 7,
  },
};

export class LegislativeSim extends EventEmitter<SimEvents> {
  public readonly maxDays = 60;
  public readonly clotureTarget = 67;
  public readonly minEnforcement = 60;
  public readonly maxActionPoints = 4;

  public screen: GameScreen = 'title';
  public victory = false;
  public lossReason: 'none' | 'timeout' | 'gutted' = 'none';
  public day = 1;
  public actionPoints = 4;
  public enforcement = 82;
  public publicOpinion = 54;
  public selectedBlocId: SenateBlocId = 'midwest';
  public activeEvent: FloorEvent | null = null;
  public selmaOccurred = false;
  public opinionHistory: OpinionPoint[] = [];
  public logs: LogEntry[] = [];

  public seats: SenateSeat[] = [];
  public blocs: Record<SenateBlocId, SenateBloc> = {} as Record<SenateBlocId, SenateBloc>;

  constructor() {
    super();
    this.reset('title');
  }

  public reset(targetScreen: GameScreen = 'playing'): void {
    this.screen = targetScreen;
    this.victory = false;
    this.lossReason = 'none';
    this.day = 1;
    this.actionPoints = this.maxActionPoints;
    this.enforcement = 82;
    this.publicOpinion = 54;
    this.selectedBlocId = 'midwest';
    this.activeEvent = null;
    this.selmaOccurred = false;
    this.opinionHistory = [{ day: 1, value: 54 }];
    this.logs = [
      {
        day: 1,
        text: 'Senate floor opens. 56 Yea pledged; assemble 67 votes for Rule XXII Cloture before Day 60.',
        tone: 'neutral',
      },
    ];

    this.buildSeatsAndBlocs();
    this.emit('update', this.getSnapshot());
  }

  private buildSeatsAndBlocs(): void {
    // Build 100 seats laid out across 4 concentric hemicycle rows,
    // sorted by angle (left-to-right) so each regional bloc occupies a clean contiguous sector!
    interface RawSlot {
      row: number;
      indexInRow: number;
      angleFrac: number; // 0 = far left, 1 = far right
    }
    const slots: RawSlot[] = [];
    for (let r = 0; r < ROW_COUNTS.length; r++) {
      const count = ROW_COUNTS[r];
      for (let i = 0; i < count; i++) {
        const angleFrac = (i + 0.5) / count;
        slots.push({ row: r, indexInRow: i, angleFrac });
      }
    }
    // Sort left-to-right by angle, tie-break inner-to-outer
    slots.sort((a, b) => a.angleFrac - b.angleFrac || a.row - b.row);

    const blocsMap = {} as Record<SenateBlocId, SenateBloc>;
    const seats: SenateSeat[] = [];
    let cursor = 0;

    for (const cfg of BLOC_CONFIGS) {
      const total = cfg.coalition + cfg.undecided + cfg.filibuster;
      const seatIds: number[] = [];

      for (let k = 0; k < total; k++) {
        const slot = slots[cursor];
        let status: SeatStatus = 'filibuster';
        if (k < cfg.coalition) {
          status = 'coalition';
        } else if (k < cfg.coalition + cfg.undecided) {
          status = 'undecided';
        }
        seats.push({
          id: cursor,
          blocId: cfg.id,
          status,
          row: slot.row,
          indexInRow: slot.indexInRow,
        });
        seatIds.push(cursor);
        cursor++;
      }

      blocsMap[cfg.id] = {
        id: cfg.id,
        name: cfg.name,
        shortName: cfg.shortName,
        description: cfg.description,
        bargainTitle: cfg.bargainTitle,
        bargainNote: cfg.bargainNote,
        baseWhipPower: cfg.baseWhipPower,
        baseBargainCost: cfg.baseBargainCost,
        seatIds,
      };
    }

    this.seats = seats;
    this.blocs = blocsMap;
  }

  public startGame(): void {
    this.reset('playing');
    this.emit('gavelStrike', false);
  }

  public selectBloc(blocId: SenateBlocId): void {
    if (this.selectedBlocId === blocId) return;
    this.selectedBlocId = blocId;
    this.emit('update', this.getSnapshot());
  }

  public getBlocCounts(blocId: SenateBlocId): { coalition: number; undecided: number; filibuster: number } {
    const bloc = this.blocs[blocId];
    let coalition = 0;
    let undecided = 0;
    let filibuster = 0;
    for (const id of bloc.seatIds) {
      const s = this.seats[id].status;
      if (s === 'coalition') coalition++;
      else if (s === 'undecided') undecided++;
      else filibuster++;
    }
    return { coalition, undecided, filibuster };
  }

  public getBargainEnforcementCost(blocId: SenateBlocId): number {
    const bloc = this.blocs[blocId];
    const discount = this.publicOpinion >= 70 ? 2 : this.publicOpinion >= 62 ? 1 : 0;
    return Math.max(3, bloc.baseBargainCost - discount);
  }

  public getWhipYield(blocId: SenateBlocId): number {
    if (blocId === 'filibuster' || blocId === 'northern') return 0;
    const bonusThreshold = blocId === 'border' ? 74 : 64;
    return this.publicOpinion >= bonusThreshold ? 2 : 1;
  }

  public whipBloc(blocId: SenateBlocId = this.selectedBlocId): ActionResult {
    if (this.screen !== 'playing') return { ok: false, message: 'Session not active.', flippedSeats: [] };
    if (this.actionPoints < 1) return { ok: false, message: 'Not enough Political Capital (AP).', flippedSeats: [] };

    const bloc = this.blocs[blocId];
    const undecidedSeats = bloc.seatIds.filter((id) => this.seats[id].status === 'undecided');
    if (undecidedSeats.length === 0) {
      return { ok: false, message: `No undecided moderates left in ${bloc.shortName}.`, flippedSeats: [] };
    }

    this.actionPoints -= 1;
    const countToFlip = Math.min(this.getWhipYield(blocId), undecidedSeats.length);
    const flipped = undecidedSeats.slice(0, countToFlip);
    for (const id of flipped) {
      this.seats[id].status = 'coalition';
    }
    this.publicOpinion = Math.min(98, this.publicOpinion + 1);

    this.addLog(
      `Whipped ${bloc.shortName}: +${flipped.length} bipartisan ${flipped.length === 1 ? 'vote' : 'votes'} joined Coalition.`,
      'good'
    );
    this.emit('seatsFlipped', flipped, 'coalition', 'whip');
    this.emit('update', this.getSnapshot());
    return {
      ok: true,
      message: `Secured +${flipped.length} ${bloc.shortName} vote(s).`,
      flippedSeats: flipped,
      deltaOpinion: 1,
    };
  }

  public backroomBargain(blocId: SenateBlocId = this.selectedBlocId): ActionResult {
    if (this.screen !== 'playing') return { ok: false, message: 'Session not active.', flippedSeats: [] };
    if (this.actionPoints < 2) return { ok: false, message: 'Need 2 AP for Backroom Bargain.', flippedSeats: [] };
    if (blocId === 'filibuster' || blocId === 'northern') {
      return { ok: false, message: 'Select a swing or moderate bloc to negotiate.', flippedSeats: [] };
    }

    const bloc = this.blocs[blocId];
    const undecidedSeats = bloc.seatIds.filter((id) => this.seats[id].status === 'undecided');
    const softFilibuster = bloc.seatIds.filter((id) => this.seats[id].status === 'filibuster');
    const pool = [...undecidedSeats, ...softFilibuster];

    if (pool.length === 0) {
      return { ok: false, message: `${bloc.shortName} is already fully in the Coalition.`, flippedSeats: [] };
    }

    const teethCost = this.getBargainEnforcementCost(blocId);
    const yieldCount = this.publicOpinion >= 68 || this.selmaOccurred ? 3 : 2;
    const flipped = pool.slice(0, Math.min(yieldCount, pool.length));

    this.actionPoints -= 2;
    for (const id of flipped) {
      this.seats[id].status = 'coalition';
    }
    this.enforcement = Math.max(0, this.enforcement - teethCost);

    this.addLog(
      `Bargain (${bloc.bargainTitle}): +${flipped.length} ${bloc.shortName} votes, -${teethCost}% Enforcement.`,
      this.enforcement < 66 ? 'warn' : 'good'
    );
    this.emit('seatsFlipped', flipped, 'coalition', 'bargain');
    this.emit('gavelStrike', false);

    if (this.enforcement < this.minEnforcement) {
      this.triggerLoss('gutted');
      return {
        ok: true,
        message: 'Enforcement gutted below 60%!',
        flippedSeats: flipped,
        deltaEnforcement: -teethCost,
      };
    }

    this.emit('update', this.getSnapshot());
    return {
      ok: true,
      message: `${bloc.bargainTitle}: +${flipped.length} votes (-${teethCost}% Enforcement).`,
      flippedSeats: flipped,
      deltaEnforcement: -teethCost,
    };
  }

  public primeTimePress(): ActionResult {
    if (this.screen !== 'playing') return { ok: false, message: 'Session not active.', flippedSeats: [] };
    if (this.actionPoints < 1) return { ok: false, message: 'Need 1 AP for Prime-Time Press.', flippedSeats: [] };

    this.actionPoints -= 1;
    let countered = false;
    let gain = 8;

    if (this.activeEvent && this.activeEvent.type !== 'positive' && !this.activeEvent.countered) {
      this.activeEvent.countered = true;
      countered = true;
      gain = 10;
      this.addLog(
        `Prime-Time Press defeated "${this.activeEvent.headline}" and rallied +${gain}% Public Opinion!`,
        'good'
      );
    } else {
      this.addLog(`Prime-Time Press briefing rallied +${gain}% Public Opinion nationwide.`, 'good');
    }

    this.publicOpinion = Math.min(98, this.publicOpinion + gain);
    this.recordOpinionPoint();
    this.emit('pressFlash', gain, countered);
    this.emit('update', this.getSnapshot());
    return {
      ok: true,
      message: countered ? `Countered crisis & +${gain}% Opinion!` : `+${gain}% Public Opinion.`,
      flippedSeats: [],
      deltaOpinion: gain,
      counteredEvent: countered,
    };
  }

  public reinforceEnforcement(): ActionResult {
    if (this.screen !== 'playing') return { ok: false, message: 'Session not active.', flippedSeats: [] };
    if (this.actionPoints < 2) return { ok: false, message: 'Need 2 AP to Reinforce Enforcement.', flippedSeats: [] };

    this.actionPoints -= 2;
    const before = this.enforcement;
    this.enforcement = Math.min(100, this.enforcement + 8);
    const delta = this.enforcement - before;
    this.publicOpinion = Math.min(98, this.publicOpinion + 2);
    this.recordOpinionPoint();

    this.addLog(
      `Judiciary hearing fortified Title II & Voting Rights Preclearance (+${delta}% Enforcement).`,
      'good'
    );
    this.emit('gavelStrike', false);
    this.emit('update', this.getSnapshot());
    return {
      ok: true,
      message: `+${delta}% Enforcement Strength.`,
      flippedSeats: [],
      deltaEnforcement: delta,
      deltaOpinion: 2,
    };
  }

  public advanceSession(): void {
    if (this.screen !== 'playing') return;

    // 1. Resolve any uncountered negative floor event
    if (this.activeEvent && this.activeEvent.type !== 'positive' && !this.activeEvent.countered) {
      const ev = this.activeEvent;
      if (ev.penaltyEnforcement) {
        this.enforcement = Math.max(0, this.enforcement - ev.penaltyEnforcement);
        this.addLog(
          `Uncountered "${ev.headline}" cut Enforcement Strength by -${ev.penaltyEnforcement}%.`,
          'warn'
        );
      }
      if (ev.penaltyOpinion) {
        this.publicOpinion = Math.max(20, this.publicOpinion - ev.penaltyOpinion);
        this.addLog(
          `Uncountered "${ev.headline}" eroded Public Opinion by -${ev.penaltyOpinion}%.`,
          'warn'
        );
      }
      if (ev.penaltyVotes) {
        const slipped = this.slipCoalitionVotes(ev.penaltyVotes);
        if (slipped.length > 0) {
          this.addLog(
            `Filibuster pressure pulled ${slipped.length} moderate ${slipped.length === 1 ? 'seat' : 'seats'} back to Undecided.`,
            'warn'
          );
          this.emit('seatsFlipped', slipped, 'undecided', 'slip');
        }
      }

      if (this.enforcement < this.minEnforcement) {
        this.triggerLoss('gutted');
        return;
      }
    }

    // 2. Advance filibuster clock by 3 days
    this.day += 3;
    if (this.day > this.maxDays) {
      this.day = this.maxDays;
      this.triggerLoss('timeout');
      return;
    }

    // 3. Refresh Political Capital (4 AP, up to +1 carryover = max 5)
    const carryover = this.actionPoints >= 1 ? 1 : 0;
    this.actionPoints = Math.min(5, this.maxActionPoints + carryover);

    // 4. Natural mild opinion drift from filibuster fatigue (-1% unless Selma boosted)
    if (this.publicOpinion > 45) {
      this.publicOpinion = Math.max(40, this.publicOpinion - 1);
    }

    // 5. Check for scheduled historical event on this day
    this.activeEvent = null;
    const scheduled = SCHEDULED_EVENTS[this.day];
    if (scheduled) {
      const ev: FloorEvent = { ...scheduled, countered: false };
      this.activeEvent = ev;

      if (ev.id === 'ev_selma_march') {
        this.selmaOccurred = true;
      }

      if (ev.immediateOpinion) {
        this.publicOpinion = Math.min(98, this.publicOpinion + ev.immediateOpinion);
      }
      if (ev.immediateVotes) {
        const gained = this.autoGainModerateVotes(ev.immediateVotes);
        if (gained.length > 0) {
          this.emit('seatsFlipped', gained, 'coalition', 'grassroots');
        }
      }

      this.addLog(
        `${ev.tag}: ${ev.headline}.`,
        ev.type === 'positive' ? 'good' : 'warn'
      );
      this.emit('crisisTriggered', ev);
    } else {
      this.addLog(`Day ${this.day}: Filibuster continues on the Senate floor. ${this.actionPoints} AP available.`, 'neutral');
    }

    this.recordOpinionPoint();
    this.emit('gavelStrike', false);
    this.emit('update', this.getSnapshot());
  }

  public callCloture(): boolean {
    if (this.screen !== 'playing') return false;
    const snap = this.getSnapshot();
    if (snap.coalitionVotes < this.clotureTarget || this.enforcement < this.minEnforcement) {
      return false;
    }

    this.victory = true;
    this.screen = 'gameover';
    this.selmaOccurred = true;
    this.addLog(
      `CLOTURE INVOKED (${snap.coalitionVotes}/100 Yea)! Civil Rights Act (1964) & Voting Rights Act (1965) Preclearance secured!`,
      'good'
    );
    this.emit('gavelStrike', true);
    const finalSnap = this.getSnapshot();
    this.emit('update', finalSnap);
    this.emit('gameEnded', finalSnap);
    return true;
  }

  private slipCoalitionVotes(count: number): number[] {
    const order: SenateBlocId[] = ['border', 'western', 'midwest', 'northeast'];
    const slipped: number[] = [];
    for (const bId of order) {
      const bloc = this.blocs[bId];
      for (let i = bloc.seatIds.length - 1; i >= 0 && slipped.length < count; i--) {
        const seat = this.seats[bloc.seatIds[i]];
        if (seat.status === 'coalition') {
          seat.status = 'undecided';
          slipped.push(seat.id);
        }
      }
    }
    return slipped;
  }

  private autoGainModerateVotes(count: number): number[] {
    const order: SenateBlocId[] = ['midwest', 'border', 'western', 'northeast'];
    const gained: number[] = [];
    for (const bId of order) {
      const bloc = this.blocs[bId];
      for (const id of bloc.seatIds) {
        if (gained.length >= count) break;
        if (this.seats[id].status === 'undecided') {
          this.seats[id].status = 'coalition';
          gained.push(id);
        }
      }
    }
    return gained;
  }

  private triggerLoss(reason: 'timeout' | 'gutted'): void {
    this.victory = false;
    this.lossReason = reason;
    this.screen = 'gameover';
    this.addLog(
      reason === 'gutted'
        ? 'Enforcement Strength fell below 60% — the civil rights bill was gutted of its protections.'
        : 'Day 60 expired without reaching 67 votes — the Senate filibuster prevailed.',
      'warn'
    );
    this.emit('gavelStrike', true);
    const snap = this.getSnapshot();
    this.emit('update', snap);
    this.emit('gameEnded', snap);
  }

  private recordOpinionPoint(): void {
    const last = this.opinionHistory[this.opinionHistory.length - 1];
    if (last && last.day === this.day) {
      last.value = this.publicOpinion;
    } else {
      this.opinionHistory.push({ day: this.day, value: this.publicOpinion });
    }
  }

  private addLog(text: string, tone: 'neutral' | 'good' | 'warn'): void {
    this.logs.unshift({ day: this.day, text, tone });
    if (this.logs.length > 14) {
      this.logs.length = 14;
    }
  }

  public getSnapshot(): GameSnapshot {
    let coalitionVotes = 0;
    let undecidedVotes = 0;
    let filibusterVotes = 0;
    for (const s of this.seats) {
      if (s.status === 'coalition') coalitionVotes++;
      else if (s.status === 'undecided') undecidedVotes++;
      else filibusterVotes++;
    }

    const milestones: Milestone[] = [
      {
        id: 'markup',
        label: '1. Committee Markup',
        done: coalitionVotes >= 59 || this.victory,
        active: coalitionVotes < 59 && !this.victory,
      },
      {
        id: 'debate',
        label: '2. Floor Debate',
        done: coalitionVotes >= 63 || this.victory,
        active: coalitionVotes >= 59 && coalitionVotes < 63 && !this.victory,
      },
      {
        id: 'cloture',
        label: '3. Cloture (67)',
        done: coalitionVotes >= 67 || this.victory,
        active: coalitionVotes >= 63 && coalitionVotes < 67 && !this.victory,
      },
      {
        id: 'cra1964',
        label: '4. Civil Rights Act (1964)',
        done: this.victory,
        active: coalitionVotes >= 67 && !this.victory,
      },
      {
        id: 'vra1965',
        label: '5. Selma & Voting Rights (1965)',
        done: this.victory && this.selmaOccurred,
        active: this.selmaOccurred && !this.victory,
      },
    ];

    const score =
      coalitionVotes * 10 +
      Math.max(0, this.enforcement - 60) * 5 +
      (this.victory ? (this.maxDays - this.day) * 15 + 500 : 0);

    return {
      screen: this.screen,
      victory: this.victory,
      lossReason: this.lossReason,
      day: this.day,
      maxDays: this.maxDays,
      actionPoints: this.actionPoints,
      maxActionPoints: this.maxActionPoints,
      coalitionVotes,
      undecidedVotes,
      filibusterVotes,
      clotureTarget: this.clotureTarget,
      enforcement: this.enforcement,
      minEnforcement: this.minEnforcement,
      publicOpinion: this.publicOpinion,
      selectedBlocId: this.selectedBlocId,
      activeEvent: this.activeEvent ? { ...this.activeEvent } : null,
      selmaOccurred: this.selmaOccurred,
      milestones,
      opinionHistory: [...this.opinionHistory],
      logs: [...this.logs],
      score,
    };
  }
}

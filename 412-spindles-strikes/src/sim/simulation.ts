import EventEmitter from 'eventemitter3';
import type {
  ActiveModal,
  EndSummary,
  HousingTier,
  ScreenState,
  SimSnapshot,
  WageTier,
  WaterFlowLevel,
  WorkdayHours,
} from '../types';
import {
  COTTON_MARKET_BOOM,
  COTTON_MARKET_SLUMP,
  EARLY_FROST,
  LEGISLATIVE_INQUIRY,
  RENT_STRIKE_SITIN,
  RIVER_DROUGHT,
  TEN_HOUR_PETITION,
  TURNOUT_WALKOUT,
} from '../data/events';

const MAX_DAYS = 21;
const QUOTA_BOLTS = 150;
const BASE_CLOTH_PRICE = 8.5;
const SECONDS_PER_DAY = 8.5;
const SHIFT_START_HOUR = 5;
const BASE_BOLTS_PER_DAY = 9.0;
const MILL_OVERHEAD_PER_DAY = 8;

const FLOW_MULT = [0.62, 0.95, 1.28, 1.58] as const;
const FLOW_WEAR = [2.2, 5.2, 9.8, 15.8] as const;
const FLOW_UNREST = [-2.0, 0.5, 4.2, 8.5] as const;

const HOURS_UNREST: Record<WorkdayHours, number> = {
  10: -5.5,
  11: -2.0,
  12: 2.0,
  13: 6.0,
};

const WAGE_COST = [18, 27, 36] as const;
const WAGE_UNREST = [6.5, -1.5, -6.0] as const;

const HOUSING_COST = [8, 18, 30] as const;
const HOUSING_UNREST = [5.5, -1.5, -5.5] as const;

export interface SimEvents {
  'state-change': (snap: SimSnapshot) => void;
  'shift-bell': (type: 'start' | 'end') => void;
  'bolt-woven': (count: number) => void;
  'modal-open': (modal: ActiveModal) => void;
  'toast': (message: string) => void;
  'sfx': (key: string) => void;
  'game-end': (summary: EndSummary) => void;
}

export class MillSimulation extends EventEmitter<SimEvents> {
  public screen: ScreenState = 'title';
  public day = 1;
  public hour = SHIFT_START_HOUR;
  public paused = false;
  public speedMultiplier: 1 | 2 = 1;

  public funds = 260;
  public clothBolts = 0;
  public unrest = 22;
  public loomWear = 8;

  public waterFlow: WaterFlowLevel = 1;
  public workdayHours: WorkdayHours = 13;
  public wageTier: WageTier = 1;
  public housingTier: HousingTier = 1;

  public strikeActive = false;
  public strikeDaysLeft = 0;
  public rentStrikeActive = false;
  public rentStrikeDaysLeft = 0;
  public droughtDaysLeft = 0;
  public frostDaysLeft = 0;
  public marketDaysLeft = 0;
  public marketPriceMult = 1;

  public activeModal: ActiveModal | null = null;
  public endSummary: EndSummary | null = null;

  private petitionsMediated = 0;
  private crackdownsUsed = 0;
  private tenHourPetitionShown = false;
  private inquiryShown = false;
  private lastTurnoutDay = -3;
  private lastRandomEventDay = 1;
  private totalHoursLogged = 0;
  private daysLogged = 0;
  private partialBolts = 0;
  private prevInShift = true;
  private eventRngSeed = 1836;
  private emitAccum = 0;

  public reset(startPlaying = false): void {
    this.screen = startPlaying ? 'playing' : 'title';
    this.day = 1;
    this.hour = SHIFT_START_HOUR;
    this.paused = false;
    this.speedMultiplier = 1;

    this.funds = 260;
    this.clothBolts = 0;
    this.unrest = 22;
    this.loomWear = 8;

    this.waterFlow = 1;
    this.workdayHours = 13;
    this.wageTier = 1;
    this.housingTier = 1;

    this.strikeActive = false;
    this.strikeDaysLeft = 0;
    this.rentStrikeActive = false;
    this.rentStrikeDaysLeft = 0;
    this.droughtDaysLeft = 0;
    this.frostDaysLeft = 0;
    this.marketDaysLeft = 0;
    this.marketPriceMult = 1;

    this.activeModal = null;
    this.endSummary = null;

    this.petitionsMediated = 0;
    this.crackdownsUsed = 0;
    this.tenHourPetitionShown = false;
    this.inquiryShown = false;
    this.lastTurnoutDay = -3;
    this.lastRandomEventDay = 1;
    this.totalHoursLogged = 0;
    this.daysLogged = 0;
    this.partialBolts = 0;
    this.prevInShift = true;
    this.eventRngSeed = 1836;
    this.emitAccum = 0;

    this.emit('state-change', this.getSnapshot());
  }

  public startGame(): void {
    if (this.screen === 'playing') return;
    this.reset(true);
    this.emit('sfx', 'bell');
    this.emit('toast', 'Autumn Term begins! Weave 150 bolts in 21 days while keeping labor peace.');
  }

  public setWaterFlow(level: WaterFlowLevel): void {
    if (this.waterFlow === level) return;
    this.waterFlow = level;
    this.emit('sfx', 'click');
    this.emit('state-change', this.getSnapshot());
  }

  public setWorkdayHours(hours: WorkdayHours): void {
    if (this.workdayHours === hours) return;
    this.workdayHours = hours;
    this.emit('sfx', 'click');
    if (hours === 10) {
      this.emit('toast', '10-Hour Workday enacted — workers cheer the shorter shift!');
    }
    this.emit('state-change', this.getSnapshot());
  }

  public setWageTier(tier: WageTier): void {
    if (this.wageTier === tier) return;
    this.wageTier = tier;
    this.emit('sfx', 'click');
    this.emit('state-change', this.getSnapshot());
  }

  public setHousingTier(tier: HousingTier): void {
    if (this.housingTier === tier) return;
    this.housingTier = tier;
    this.emit('sfx', 'click');
    this.emit('state-change', this.getSnapshot());
  }

  public togglePause(): void {
    if (this.screen !== 'playing' || this.activeModal) return;
    this.paused = !this.paused;
    this.emit('sfx', 'click');
    this.emit('state-change', this.getSnapshot());
  }

  public toggleSpeed(): void {
    if (this.screen !== 'playing') return;
    this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
    this.emit('sfx', 'click');
    this.emit('state-change', this.getSnapshot());
  }

  public repairLooms(): boolean {
    if (this.screen !== 'playing' || this.activeModal) return false;
    if (this.loomWear <= 5 || this.funds < 25) return false;
    this.funds -= 25;
    this.loomWear = Math.max(0, this.loomWear - 35);
    this.emit('sfx', 'repair');
    this.emit('toast', 'Millwrights oiled the spindles and tightened drive belts (-35% wear).');
    this.emit('state-change', this.getSnapshot());
    return true;
  }

  public getEffectiveWaterFlow(): number {
    return this.droughtDaysLeft > 0 ? Math.min(this.waterFlow, 1) : this.waterFlow;
  }

  public isInShift(): boolean {
    const endHour = SHIFT_START_HOUR + this.workdayHours;
    return this.hour >= SHIFT_START_HOUR && this.hour < endHour;
  }

  public getDailyBoltsEstimate(): number {
    const effFlow = this.getEffectiveWaterFlow();
    const wearPenalty = this.loomWear >= 75 ? 0.65 : this.loomWear >= 50 ? 0.84 : 1.0;
    const strikeMult = this.strikeActive ? 0.0 : this.rentStrikeActive ? 0.65 : 1.0;
    const hoursMult = this.workdayHours / 11.5;
    return BASE_BOLTS_PER_DAY * FLOW_MULT[effFlow] * hoursMult * wearPenalty * strikeMult;
  }

  public getDailyNetEstimate(): number {
    const bolts = this.getDailyBoltsEstimate();
    const revenue = bolts * BASE_CLOTH_PRICE * this.marketPriceMult;
    const expenses = WAGE_COST[this.wageTier] + HOUSING_COST[this.housingTier] + MILL_OVERHEAD_PER_DAY;
    return revenue - expenses;
  }

  public step(dtSeconds: number): void {
    if (this.screen !== 'playing' || this.paused || this.activeModal) return;
    const clampedDt = Math.min(dtSeconds, 0.1) * this.speedMultiplier;
    const dayFraction = clampedDt / SECONDS_PER_DAY;
    const hoursDelta = dayFraction * 24;

    this.hour += hoursDelta;

    const nowInShift = this.isInShift();
    if (nowInShift && !this.prevInShift) {
      this.emit('shift-bell', 'start');
      this.emit('sfx', 'bell');
    } else if (!nowInShift && this.prevInShift) {
      this.emit('shift-bell', 'end');
    }
    this.prevInShift = nowInShift;

    // Continuous cloth weaving during active shift
    if (nowInShift && !this.strikeActive) {
      const boltsPerShiftHour = this.getDailyBoltsEstimate() / this.workdayHours;
      const produced = boltsPerShiftHour * hoursDelta;
      this.partialBolts += produced;
      if (this.partialBolts >= 1) {
        const whole = Math.floor(this.partialBolts);
        this.partialBolts -= whole;
        this.clothBolts += whole;
        const sale = whole * BASE_CLOTH_PRICE * this.marketPriceMult;
        this.funds += sale;
        this.emit('bolt-woven', whole);
      }
    }

    // Continuous wear & unrest drift
    const effFlow = this.getEffectiveWaterFlow();
    if (nowInShift && !this.strikeActive) {
      this.loomWear = Math.min(100, this.loomWear + FLOW_WEAR[effFlow] * (hoursDelta / this.workdayHours));
    }

    const dailyUnrestDelta =
      FLOW_UNREST[effFlow] +
      HOURS_UNREST[this.workdayHours] +
      WAGE_UNREST[this.wageTier] +
      HOUSING_UNREST[this.housingTier] +
      (this.loomWear >= 70 ? 2.5 : 0) +
      (this.frostDaysLeft > 0 ? 3.5 : 0);

    this.unrest = Math.max(0, Math.min(100, this.unrest + dailyUnrestDelta * dayFraction));

    // Day rollover
    if (this.hour >= 24) {
      this.hour -= 24;
      this.onEndOfDay();
    }

    this.emitAccum += clampedDt;
    if (this.emitAccum >= 0.12) {
      this.emitAccum = 0;
      this.emit('state-change', this.getSnapshot());
    }
  }

  private onEndOfDay(): void {
    // Pay daily payroll, boardinghouse upkeep & mill overhead
    const dailyCost = WAGE_COST[this.wageTier] + HOUSING_COST[this.housingTier] + MILL_OVERHEAD_PER_DAY;
    this.funds -= dailyCost;

    this.totalHoursLogged += this.workdayHours;
    this.daysLogged += 1;

    // Tick down status timers
    if (this.strikeDaysLeft > 0) {
      this.strikeDaysLeft -= 1;
      if (this.strikeDaysLeft === 0) {
        this.strikeActive = false;
        this.emit('toast', 'Workers have returned to the mill floor.');
      }
    }
    if (this.rentStrikeDaysLeft > 0) {
      this.rentStrikeDaysLeft -= 1;
      if (this.rentStrikeDaysLeft === 0) {
        this.rentStrikeActive = false;
        this.emit('toast', 'The boardinghouse sit-in has dispersed.');
      }
    }
    if (this.droughtDaysLeft > 0) {
      this.droughtDaysLeft -= 1;
      if (this.droughtDaysLeft === 0) {
        this.emit('toast', 'Autumn rains restored the canal water flow!');
      }
    }
    if (this.frostDaysLeft > 0) {
      this.frostDaysLeft -= 1;
    }
    if (this.marketDaysLeft > 0) {
      this.marketDaysLeft -= 1;
      if (this.marketDaysLeft === 0) {
        this.marketPriceMult = 1;
        this.emit('toast', 'Boston cloth prices returned to normal.');
      }
    }

    // Check loss conditions first
    if (this.funds < -120) {
      this.finishGame(
        false,
        'Mill Insolvency',
        'Heavy debts forced the Millbrook Textile Company to close its sluice gates before the end of the season.'
      );
      return;
    }

    if (this.unrest >= 98) {
      this.finishGame(
        false,
        'Town-Wide General Turn-Out',
        'Unchecked fatigue and harsh mill policies sparked a town-wide general strike. The spindles stand silent across Millbrook.'
      );
      return;
    }

    // Check season completion
    if (this.day >= MAX_DAYS) {
      if (this.clothBolts >= QUOTA_BOLTS && this.funds >= 0) {
        const avgHours = this.daysLogged > 0 ? this.totalHoursLogged / this.daysLogged : this.workdayHours;
        if (this.workdayHours === 10 && this.unrest <= 35 && this.crackdownsUsed === 0) {
          this.finishGame(
            true,
            'Model Mill Town of New England',
            `You met the ${QUOTA_BOLTS}-bolt quota, kept the ledger solvent, and enacted the historic 10-hour workday through peaceful mediation.`
          );
        } else if (this.unrest <= 60) {
          this.finishGame(
            true,
            'Balanced Town Mediator',
            `Millbrook completed its autumn term with ${this.clothBolts} bolts woven and $${Math.round(this.funds)} in treasury while keeping labor tensions manageable (avg ${avgHours.toFixed(1)}h shift).`
          );
        } else {
          this.finishGame(
            true,
            'Profit Over Peace',
            `You met the ${QUOTA_BOLTS}-bolt quota, yet bitter unrest and crackdowns have left Millbrook's boardinghouses restless for spring.`
          );
        }
      } else {
        this.finishGame(
          false,
          'Autumn Quota Missed',
          `By Day 21, Millbrook wove ${this.clothBolts} of the ${QUOTA_BOLTS} required cloth bolts (Treasury: $${Math.round(this.funds)}). Boston merchants cancelled next season's contract.`
        );
      }
      return;
    }

    this.day += 1;
    this.emit('sfx', 'coin');
    this.checkTriggers();
    this.emit('state-change', this.getSnapshot());
  }

  private nextRand(): number {
    // Deterministic LCG for reproducible playtesting
    this.eventRngSeed = (this.eventRngSeed * 1664525 + 1013904223) >>> 0;
    return this.eventRngSeed / 4294967296;
  }

  private checkTriggers(): void {
    const ctx = {
      workdayHours: this.workdayHours,
      unrest: this.unrest,
      loomWear: this.loomWear,
      housingTier: this.housingTier,
      wageTier: this.wageTier,
      funds: this.funds,
    };

    // 1. High unrest triggers a Courtyard Turn-Out!
    if (this.unrest >= 68 && !this.strikeActive && this.day - this.lastTurnoutDay >= 4) {
      this.lastTurnoutDay = this.day;
      this.strikeActive = true;
      this.strikeDaysLeft = 2;
      this.openModal(TURNOUT_WALKOUT.build(ctx), 'strike');
      return;
    }

    // 2. Day 5: Historic 10-Hour Workday Petition (if still > 10h)
    if (this.day === 5 && !this.tenHourPetitionShown && this.workdayHours > 10) {
      this.tenHourPetitionShown = true;
      this.openModal(TEN_HOUR_PETITION.build(ctx), 'event');
      return;
    }

    // 3. Day 13: Legislative Factory-Hour Inquiry
    if (this.day === 13 && !this.inquiryShown) {
      this.inquiryShown = true;
      this.openModal(LEGISLATIVE_INQUIRY.build(ctx), 'event');
      return;
    }

    // 4. Periodic Historical Events (Days 3, 8, 11, 16, 19)
    if (this.day - this.lastRandomEventDay >= 3 && (this.day === 3 || this.day === 8 || this.day === 11 || this.day === 16 || this.day === 18)) {
      this.lastRandomEventDay = this.day;
      const roll = this.nextRand();
      if (this.day === 8 || (roll < 0.30 && this.droughtDaysLeft === 0)) {
        this.openModal(RIVER_DROUGHT.build(ctx), 'event');
      } else if (roll < 0.55) {
        this.openModal(COTTON_MARKET_BOOM.build(ctx), 'event');
      } else if (roll < 0.78) {
        this.openModal(COTTON_MARKET_SLUMP.build(ctx), 'event');
      } else {
        this.openModal(EARLY_FROST.build(ctx), 'event');
      }
    }
  }

  private openModal(modal: ActiveModal, sfxKey: string): void {
    this.activeModal = modal;
    this.emit('sfx', sfxKey);
    this.emit('modal-open', modal);
    this.emit('state-change', this.getSnapshot());
  }

  public resolveModal(choiceId: string): void {
    if (!this.activeModal) return;
    const modalId = this.activeModal.id;
    this.activeModal = null;

    let triggerRentStrike = false;

    if (modalId === 'ten_hour_petition') {
      if (choiceId === 'enact_10h') {
        this.workdayHours = 10;
        this.unrest = Math.max(0, this.unrest - 22);
        this.petitionsMediated += 1;
        this.emit('toast', '10-Hour Workday signed into the Millbrook charter!');
      } else if (choiceId === 'compromise_11h') {
        this.workdayHours = Math.min(this.workdayHours, 11) as WorkdayHours;
        this.funds -= 25;
        this.unrest = Math.max(0, this.unrest - 11);
        this.petitionsMediated += 1;
        this.emit('toast', 'Workday reduced to 11 hours with an afternoon tea stipend.');
      } else {
        this.funds += 20;
        this.unrest = Math.min(100, this.unrest + 16);
        this.crackdownsUsed += 1;
        this.emit('toast', 'Petition rejected — resentment brews in the boardinghouses.');
        if (this.unrest >= 55) triggerRentStrike = true;
      }
    } else if (modalId === 'turnout_walkout') {
      if (choiceId === 'mediate_turnout') {
        this.strikeActive = false;
        this.strikeDaysLeft = 0;
        this.workdayHours = Math.max(10, this.workdayHours - 1) as WorkdayHours;
        this.wageTier = Math.min(2, this.wageTier + 1) as WageTier;
        this.unrest = Math.max(0, this.unrest - 24);
        this.petitionsMediated += 1;
        this.emit('toast', 'Turn-out peacefully resolved! Workers return to the looms.');
      } else if (choiceId === 'bonus_turnout') {
        this.strikeActive = false;
        this.strikeDaysLeft = 0;
        this.funds -= 45;
        this.unrest = Math.max(0, this.unrest - 14);
        this.petitionsMediated += 1;
        this.emit('toast', 'Relief bonus paid; the weavers resume their shifts.');
      } else {
        this.strikeActive = false;
        this.strikeDaysLeft = 0;
        this.funds += 25;
        this.unrest = Math.min(100, this.unrest + 18);
        this.crackdownsUsed += 1;
        triggerRentStrike = true;
      }
    } else if (modalId === 'rent_strike_sitin') {
      if (choiceId === 'waive_fines') {
        this.rentStrikeActive = false;
        this.rentStrikeDaysLeft = 0;
        this.funds -= 40;
        this.housingTier = Math.min(2, this.housingTier + 1) as HousingTier;
        this.unrest = Math.max(0, this.unrest - 25);
        this.petitionsMediated += 1;
        this.emit('toast', 'Fines repealed & boardinghouse fare upgraded. Sit-in ended!');
      } else {
        this.rentStrikeActive = true;
        this.rentStrikeDaysLeft = 2;
        this.unrest = Math.min(100, this.unrest + 14);
        this.crackdownsUsed += 1;
        this.emit('toast', 'Boardinghouse sit-in continues (-35% mill output for 2 days).');
      }
    } else if (modalId === 'legislative_inquiry') {
      if (choiceId === 'accept_commendation') {
        this.funds += 55;
        this.unrest = Math.max(0, this.unrest - 12);
        this.petitionsMediated += 1;
        this.emit('toast', 'State commendation awarded (+$55 civic grant)!');
      } else if (choiceId === 'reform_pledge') {
        this.workdayHours = Math.min(this.workdayHours, 11) as WorkdayHours;
        this.funds -= 30;
        this.loomWear = Math.max(0, this.loomWear - 25);
        this.unrest = Math.max(0, this.unrest - 14);
        this.petitionsMediated += 1;
        this.emit('toast', 'Reform pledge filed with the state legislature.');
      } else {
        this.funds -= 60;
        this.unrest = Math.min(100, this.unrest + 6);
        this.crackdownsUsed += 1;
        this.emit('toast', 'Paid $60 state labor penalty.');
      }
    } else if (modalId === 'river_drought') {
      if (choiceId === 'adapt_drought') {
        this.droughtDaysLeft = 3;
        this.unrest = Math.max(0, this.unrest - 6);
        this.emit('toast', 'River drought caps waterwheel speed for 3 days.');
      } else {
        this.funds -= 35;
        this.droughtDaysLeft = 1;
        this.emit('toast', 'Canal dredgers cleared the sluice — drought limited to 1 day.');
      }
    } else if (modalId === 'market_boom') {
      this.marketDaysLeft = 3;
      this.marketPriceMult = 1.3;
      if (choiceId === 'share_boom') {
        this.funds -= 20;
        this.unrest = Math.max(0, this.unrest - 10);
        this.emit('toast', 'Boston boom (+30% cloth price) — weavers appreciate the bonus!');
      } else {
        this.unrest = Math.min(100, this.unrest + 4);
        this.emit('toast', 'Boston boom active (+30% cloth price for 3 days).');
      }
    } else if (modalId === 'market_slump') {
      this.marketDaysLeft = 3;
      this.marketPriceMult = 0.75;
      if (choiceId === 'absorb_slump') {
        this.unrest = Math.max(0, this.unrest - 6);
        this.emit('toast', 'Wages protected through the Boston market slump.');
      } else {
        this.wageTier = Math.max(0, this.wageTier - 1) as WageTier;
        this.unrest = Math.min(100, this.unrest + 12);
        this.crackdownsUsed += 1;
        this.emit('toast', 'Wages trimmed during the slump — unrest rises.');
      }
    } else if (modalId === 'early_frost') {
      if (choiceId === 'extra_wood') {
        this.funds -= 28;
        this.unrest = Math.max(0, this.unrest - 8);
        this.emit('toast', 'Warm hearths and hot stew keep spirits bright!');
      } else {
        this.frostDaysLeft = 3;
        this.emit('toast', 'Rationed wood leaves boardinghouses chilly for 3 days.');
      }
    }

    this.emit('sfx', 'click');

    if (triggerRentStrike) {
      this.rentStrikeActive = true;
      this.rentStrikeDaysLeft = 2;
      this.openModal(
        RENT_STRIKE_SITIN.build({
          workdayHours: this.workdayHours,
          unrest: this.unrest,
          loomWear: this.loomWear,
          housingTier: this.housingTier,
          wageTier: this.wageTier,
          funds: this.funds,
        }),
        'strike'
      );
      return;
    }

    this.emit('state-change', this.getSnapshot());
  }

  private finishGame(victory: boolean, verdictTitle: string, verdictBody: string): void {
    this.screen = 'gameover';
    this.activeModal = null;
    const avgHours = this.daysLogged > 0 ? this.totalHoursLogged / this.daysLogged : this.workdayHours;
    this.endSummary = {
      victory,
      verdictTitle,
      verdictBody,
      daysCompleted: this.day,
      clothBolts: this.clothBolts,
      quotaBolts: QUOTA_BOLTS,
      funds: Math.round(this.funds),
      unrest: Math.round(this.unrest),
      avgWorkdayHours: Number(avgHours.toFixed(1)),
      petitionsMediated: this.petitionsMediated,
      crackdownsUsed: this.crackdownsUsed,
      tenHourEnacted: this.workdayHours === 10,
    };
    this.emit('sfx', victory ? 'bell' : 'strike');
    this.emit('game-end', this.endSummary);
    this.emit('state-change', this.getSnapshot());
  }

  public getSnapshot(): SimSnapshot {
    const score = Math.max(
      0,
      Math.round(this.clothBolts * 10 + Math.max(0, this.funds) + (100 - this.unrest) * 2)
    );
    return {
      screen: this.screen,
      day: this.day,
      maxDays: MAX_DAYS,
      hour: this.hour,
      inShift: this.isInShift(),
      paused: this.paused,
      speedMultiplier: this.speedMultiplier,
      funds: Math.round(this.funds),
      clothBolts: this.clothBolts,
      quotaBolts: QUOTA_BOLTS,
      clothPrice: Number((BASE_CLOTH_PRICE * this.marketPriceMult).toFixed(2)),
      dailyNetEstimate: Math.round(this.getDailyNetEstimate()),
      dailyBoltsEstimate: Number(this.getDailyBoltsEstimate().toFixed(1)),
      unrest: Math.round(this.unrest),
      loomWear: Math.round(this.loomWear),
      waterFlow: this.waterFlow,
      effectiveWaterFlow: this.getEffectiveWaterFlow(),
      workdayHours: this.workdayHours,
      wageTier: this.wageTier,
      housingTier: this.housingTier,
      strikeActive: this.strikeActive,
      strikeDaysLeft: this.strikeDaysLeft,
      rentStrikeActive: this.rentStrikeActive,
      rentStrikeDaysLeft: this.rentStrikeDaysLeft,
      droughtDaysLeft: this.droughtDaysLeft,
      frostDaysLeft: this.frostDaysLeft,
      marketDaysLeft: this.marketDaysLeft,
      marketPriceMult: this.marketPriceMult,
      activeModal: this.activeModal,
      endSummary: this.endSummary,
      score,
    };
  }
}

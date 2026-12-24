import EventEmitter from 'eventemitter3';
import {
  BANKRUPTCY_THRESHOLD,
  BOLT_PRICE,
  FORTIFY_COST,
  FORTIFY_GAIN,
  GUILD_TRAIN_COST,
  HISTORICAL_MILESTONES,
  MILL_SITES,
  PHASE_CONFIG,
  STARTING_CAPITAL,
  TOTAL_MONTHS,
  WHEEL_UPGRADE_COSTS,
  getPhaseForMonth,
} from '../data/historicalData';
import type {
  ActiveDispatch,
  MerchantPolicy,
  MillSiteState,
  SimState,
} from '../types';

export interface FloatingPopEvent {
  nx: number;
  ny: number;
  text: string;
  color: string;
}

export interface SimEvents {
  stateChanged: (state: SimState) => void;
  monthTick: (state: SimState) => void;
  sfx: (key: 'coin' | 'bell' | 'wheel' | 'mill' | 'upgrade' | 'sabotage' | 'drought' | 'click') => void;
  floatingPop: (pop: FloatingPopEvent) => void;
  gameOver: (state: SimState) => void;
}

const MONTH_DURATION_SEC = 2.4;
const SABOTAGE_MONTHS = new Set([19, 44, 74]);
const DROUGHT_MONTHS = new Set([31, 55, 79]);

export class Simulation extends EventEmitter<SimEvents> {
  public state: SimState;
  private monthAccumulator = 0;
  private rngState = 18120618;

  constructor(bestScore = 0) {
    super();
    this.state = this.createInitialState(bestScore);
  }

  private nextRand(): number {
    let t = (this.rngState += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  private createInitialState(bestScore: number): SimState {
    const mills: MillSiteState[] = MILL_SITES.map((cfg) => ({
      ...cfg,
      built: false,
      wheelLevel: 1,
      guildTrained: false,
    }));

    return {
      screen: 'title',
      paused: false,
      speed: 1,
      monthIndex: 0,
      year: 1807,
      month: 0,
      phase: 'PRE_EMBARGO',
      capital: STARTING_CAPITAL,
      monthlyNet: 180,
      lastShippingIncome: 300,
      lastShippingLoss: 0,
      lastIndustryIncome: 0,
      domesticBoltsPerMonth: 0,
      totalShippingLosses: 0,
      coastalDefense: 20,
      merchantPolicy: 'run',
      selectedMillId: mills[0].id,
      mills,
      droughtMonthsLeft: 0,
      droughtMitigated: false,
      sabotageMonthsLeft: 0,
      activeDispatch: null,
      embargoStats: { shippingLosses: 0, shippingIncome: 0, peakMillBolts: 0, monthsElapsed: 0 },
      warStats: { shippingLosses: 0, shippingIncome: 0, peakMillBolts: 0, monthsElapsed: 0 },
      history: [
        {
          monthIndex: 0,
          year: 1807,
          month: 0,
          phase: 'PRE_EMBARGO',
          shippingIncome: 300,
          industryIncome: 0,
          capital: STARTING_CAPITAL,
          industryBolts: 0,
        },
      ],
      outcome: 'none',
      score: 0,
      bestScore,
    };
  }

  public startNewGame(): void {
    const best = this.state.bestScore;
    this.rngState = 18120618;
    this.monthAccumulator = 0;
    this.state = this.createInitialState(best);
    this.state.screen = 'playing';
    this.state.activeDispatch = {
      id: 'intro_1807',
      tag: 'JAN 1807 • PORT LEDGER',
      title: 'Atlantic Clouds Gather',
      body: 'Your merchant fleet currently profits from neutral Atlantic trade, but British & French warships are harassing ships. Build your first New England river mill before trade freezes!',
      kind: 'historical',
      primaryLabel: 'Understood',
    };
    this.emit('sfx', 'bell');
    this.emit('stateChanged', this.state);
  }

  public setBestScore(best: number): void {
    if (Number.isFinite(best) && best > this.state.bestScore) {
      this.state.bestScore = best;
    }
  }

  public setPaused(paused: boolean): void {
    if (this.state.screen !== 'playing') return;
    this.state.paused = paused;
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public togglePause(): void {
    this.setPaused(!this.state.paused);
  }

  public setSpeed(speed: 1 | 2 | 3): void {
    this.state.speed = speed;
    if (this.state.paused && this.state.screen === 'playing') {
      this.state.paused = false;
    }
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public selectMill(millId: string): void {
    if (this.state.mills.some((m) => m.id === millId)) {
      this.state.selectedMillId = millId;
      this.emit('sfx', 'click');
      this.emit('stateChanged', this.state);
    }
  }

  public setMerchantPolicy(policy: MerchantPolicy): void {
    if (this.state.screen !== 'playing') return;
    if (this.state.merchantPolicy === policy) return;
    this.state.merchantPolicy = policy;
    this.emit('sfx', 'bell');
    this.emit('stateChanged', this.state);
  }

  public getMillMonthlyBolts(mill: MillSiteState): number {
    if (!mill.built) return 0;
    // Larger water wheels double daily/monthly output automatically: 1x -> 2x -> 4x
    const wheelMultiplier = Math.pow(2, mill.wheelLevel - 1);
    // Without apprentice guild, 25% production errors/waste; guild eliminates errors (0% waste)
    const errorFactor = mill.guildTrained ? 1.0 : 0.75;
    let bolts = mill.baseOutputBolts * wheelMultiplier * errorFactor;

    if (this.state.droughtMonthsLeft > 0) {
      bolts *= this.state.droughtMitigated ? 0.5 : 0;
    }
    if (this.state.sabotageMonthsLeft > 0) {
      bolts *= 0.6;
    }
    return Math.round(bolts);
  }

  public getTotalDomesticBolts(): number {
    return this.state.mills.reduce((sum, m) => sum + this.getMillMonthlyBolts(m), 0);
  }

  public buildMill(millId: string): boolean {
    if (this.state.screen !== 'playing') return false;
    const mill = this.state.mills.find((m) => m.id === millId);
    if (!mill || mill.built || this.state.capital < mill.buildCost) return false;

    this.state.capital -= mill.buildCost;
    mill.built = true;
    this.state.selectedMillId = mill.id;
    this.state.domesticBoltsPerMonth = this.getTotalDomesticBolts();
    this.emit('sfx', 'mill');
    this.emit('floatingPop', {
      nx: mill.nx,
      ny: mill.ny - 0.04,
      text: `${mill.name} Built!`,
      color: '#2a6f4e',
    });
    this.emit('stateChanged', this.state);
    return true;
  }

  public upgradeWaterWheel(millId: string): boolean {
    if (this.state.screen !== 'playing') return false;
    const mill = this.state.mills.find((m) => m.id === millId);
    if (!mill || !mill.built || mill.wheelLevel >= 3) return false;

    const cost = WHEEL_UPGRADE_COSTS[mill.wheelLevel];
    if (!cost || this.state.capital < cost) return false;

    this.state.capital -= cost;
    mill.wheelLevel += 1;
    this.state.domesticBoltsPerMonth = this.getTotalDomesticBolts();
    this.emit('sfx', 'wheel');
    this.emit('floatingPop', {
      nx: mill.nx,
      ny: mill.ny - 0.045,
      text: `2× Water Wheel!`,
      color: '#1f4e79',
    });
    this.emit('stateChanged', this.state);
    return true;
  }

  public trainApprenticeGuild(millId: string): boolean {
    if (this.state.screen !== 'playing') return false;
    const mill = this.state.mills.find((m) => m.id === millId);
    if (!mill || !mill.built || mill.guildTrained) return false;
    if (this.state.capital < GUILD_TRAIN_COST) return false;

    this.state.capital -= GUILD_TRAIN_COST;
    mill.guildTrained = true;
    this.state.domesticBoltsPerMonth = this.getTotalDomesticBolts();
    this.emit('sfx', 'upgrade');
    this.emit('floatingPop', {
      nx: mill.nx,
      ny: mill.ny - 0.045,
      text: `0% Errors (Guild)!`,
      color: '#9c6615',
    });
    this.emit('stateChanged', this.state);
    return true;
  }

  public fortifyHarbors(): boolean {
    if (this.state.screen !== 'playing') return false;
    if (this.state.coastalDefense >= 100 || this.state.capital < FORTIFY_COST) return false;

    this.state.capital -= FORTIFY_COST;
    this.state.coastalDefense = Math.min(100, this.state.coastalDefense + FORTIFY_GAIN);
    this.emit('sfx', 'coin');
    this.emit('floatingPop', {
      nx: 0.565,
      ny: 0.49,
      text: `Defense ${this.state.coastalDefense}%`,
      color: '#16324f',
    });
    this.emit('stateChanged', this.state);
    return true;
  }

  public resolveDispatch(choice: 'primary' | 'secondary'): void {
    const dispatch = this.state.activeDispatch;
    if (!dispatch) return;

    if (dispatch.kind === 'sabotage' && choice === 'primary') {
      const cost = dispatch.primaryCost ?? 150;
      if (this.state.capital >= cost) {
        this.state.capital -= cost;
        this.state.sabotageMonthsLeft = 0;
        this.emit('sfx', 'upgrade');
        this.emit('floatingPop', {
          nx: 0.51,
          ny: 0.52,
          text: `Smugglers Cleared!`,
          color: '#2a6f4e',
        });
      }
    } else if (dispatch.kind === 'drought' && choice === 'primary') {
      const cost = dispatch.primaryCost ?? 200;
      if (this.state.capital >= cost) {
        this.state.capital -= cost;
        this.state.droughtMitigated = true;
        this.emit('sfx', 'wheel');
        this.emit('floatingPop', {
          nx: 0.47,
          ny: 0.53,
          text: `Mill Ponds Opened!`,
          color: '#1f4e79',
        });
      }
    } else {
      this.emit('sfx', 'click');
    }

    this.state.activeDispatch = null;
    this.state.domesticBoltsPerMonth = this.getTotalDomesticBolts();
    this.emit('stateChanged', this.state);
  }

  /** Advance simulation by real seconds (called by Phaser update & window.game.sim) */
  public step(dtSeconds: number): void {
    if (this.state.screen !== 'playing' || this.state.paused) return;
    const clampedDt = Math.min(Math.max(dtSeconds, 0), 5);
    this.monthAccumulator += clampedDt * this.state.speed;

    while (this.monthAccumulator >= MONTH_DURATION_SEC && this.state.screen === 'playing') {
      this.monthAccumulator -= MONTH_DURATION_SEC;
      this.advanceOneMonth();
    }
  }

  private advanceOneMonth(): void {
    const s = this.state;
    s.monthIndex += 1;
    s.year = 1807 + Math.floor(s.monthIndex / 12);
    s.month = s.monthIndex % 12;

    const prevPhase = s.phase;
    s.phase = getPhaseForMonth(s.monthIndex);
    const phaseMeta = PHASE_CONFIG[s.phase];

    // Decrement active hazard timers
    if (s.droughtMonthsLeft > 0) {
      s.droughtMonthsLeft -= 1;
      if (s.droughtMonthsLeft === 0) s.droughtMitigated = false;
    }
    if (s.sabotageMonthsLeft > 0) {
      s.sabotageMonthsLeft -= 1;
    }

    // Check historical milestones
    if (HISTORICAL_MILESTONES[s.monthIndex]) {
      const m = HISTORICAL_MILESTONES[s.monthIndex];
      s.activeDispatch = {
        id: `milestone_${s.monthIndex}`,
        tag: m.tag,
        title: m.title,
        body: m.body,
        kind: 'historical',
        primaryLabel: 'Acknowledge',
      };
      this.emit('sfx', 'bell');
    } else if (prevPhase !== s.phase) {
      this.emit('sfx', 'bell');
    }

    // Check dynamic hazards (only when player has at least 1 built mill)
    const builtMillCount = s.mills.filter((m) => m.built).length;
    if (SABOTAGE_MONTHS.has(s.monthIndex) && builtMillCount > 0) {
      if (s.coastalDefense >= 50) {
        s.capital += 120;
        this.emit('sfx', 'upgrade');
        this.emit('floatingPop', {
          nx: 0.56,
          ny: 0.48,
          text: `Patrols Blocked Smugglers +$120`,
          color: '#2a6f4e',
        });
      } else {
        s.sabotageMonthsLeft = 2;
        s.activeDispatch = {
          id: `sabotage_${s.monthIndex}`,
          tag: 'HAZARD • SMUGGLER SABOTAGE',
          title: 'Cargo Sabotage Disrupts Mills!',
          body: 'Smugglers raided raw cotton barges along the coast! Mill output drops 40% for 2 months unless you dispatch emergency river patrols (or raise Coastal Defense to 50%+).',
          kind: 'sabotage',
          primaryLabel: 'Dispatch Patrols',
          primaryCost: 150,
          secondaryLabel: 'Endure Disruption',
        };
        this.emit('sfx', 'sabotage');
        this.emit('floatingPop', {
          nx: 0.51,
          ny: 0.55,
          text: `SABOTAGE! -40% Output`,
          color: '#9e2a2b',
        });
      }
    } else if (DROUGHT_MONTHS.has(s.monthIndex) && builtMillCount > 0) {
      s.droughtMonthsLeft = 2;
      s.droughtMitigated = false;
      s.activeDispatch = {
        id: `drought_${s.monthIndex}`,
        tag: 'HAZARD • SUMMER DROUGHT',
        title: 'New England River Drought!',
        body: 'Low summer rainfall has slowed river currents, halting water wheels for 2 months. Open emergency mill-pond sluices ($200) to maintain 50% production, or rely on reserves.',
        kind: 'drought',
        primaryLabel: 'Open Mill Ponds',
        primaryCost: 200,
        secondaryLabel: 'Hold Reserves',
      };
      this.emit('sfx', 'drought');
      this.emit('floatingPop', {
        nx: 0.45,
        ny: 0.54,
        text: `RIVER DROUGHT! Wheels Halted`,
        color: '#9c6615',
      });
    }

    // 1. Atlantic Shipping Calculation
    let shippingIncome = 0;
    let shippingLoss = 0;
    if (s.merchantPolicy === 'run') {
      shippingIncome = phaseMeta.shippingBaseProfit;
      // Coastal defense reduces seizure chance slightly
      const defenseReduction = (s.coastalDefense / 100) * 0.35;
      const effectiveSeizureChance = Math.max(0.08, phaseMeta.seizureChance - defenseReduction);
      if (this.nextRand() < effectiveSeizureChance) {
        shippingLoss = Math.round(phaseMeta.seizureLoss * (1 - defenseReduction * 0.5));
        s.totalShippingLosses += shippingLoss;
        this.emit('floatingPop', {
          nx: 0.64,
          ny: 0.52,
          text: `Ship Seized -$${shippingLoss}`,
          color: '#9e2a2b',
        });
      }
    } else {
      // Holding ships in port avoids seizure losses, tiny coastal cabotage upkeep
      shippingIncome = 25;
      shippingLoss = 0;
    }

    // 2. Domestic Manufacturing Output Calculation
    const bolts = this.getTotalDomesticBolts();
    // During War of 1812 blockade, imported British cloth vanishes -> domestic cloth price surges +25%!
    const wartimePriceBonus = s.phase === 'WAR_1812_BLOCKADE' ? 1.25 : 1.0;
    const industryIncome = Math.round(bolts * BOLT_PRICE * wartimePriceBonus);

    // 3. Port Overhead & Defense Upkeep
    const upkeep = 115 + builtMillCount * 22 + Math.round(s.coastalDefense * 0.45);
    const net = shippingIncome - shippingLoss + industryIncome - upkeep;

    s.capital = Math.round(s.capital + net);
    s.monthlyNet = net;
    s.lastShippingIncome = shippingIncome;
    s.lastShippingLoss = shippingLoss;
    s.lastIndustryIncome = industryIncome;
    s.domesticBoltsPerMonth = bolts;

    // Emit floating revenue pop over active mill if producing well
    if (industryIncome >= 200 && s.monthIndex % 2 === 0) {
      const builtMills = s.mills.filter((m) => m.built);
      const target = builtMills[s.monthIndex % builtMills.length];
      if (target) {
        this.emit('floatingPop', {
          nx: target.nx,
          ny: target.ny - 0.03,
          text: `+$${industryIncome} cloth`,
          color: '#2a6f4e',
        });
      }
    }

    // Update Embargo vs. War comparison stats
    if (s.phase === 'EMBARGO_1807') {
      s.embargoStats.monthsElapsed += 1;
      s.embargoStats.shippingLosses += shippingLoss;
      s.embargoStats.shippingIncome += shippingIncome;
      s.embargoStats.peakMillBolts = Math.max(s.embargoStats.peakMillBolts, bolts);
    } else if (s.phase === 'WAR_1812_BLOCKADE') {
      s.warStats.monthsElapsed += 1;
      s.warStats.shippingLosses += shippingLoss;
      s.warStats.shippingIncome += shippingIncome;
      s.warStats.peakMillBolts = Math.max(s.warStats.peakMillBolts, bolts);
    }

    // Record history point every 2 months (or final month)
    if (s.monthIndex % 2 === 0 || s.monthIndex >= TOTAL_MONTHS) {
      s.history.push({
        monthIndex: s.monthIndex,
        year: s.year,
        month: s.month,
        phase: s.phase,
        shippingIncome: Math.max(0, shippingIncome - shippingLoss),
        industryIncome,
        capital: s.capital,
        industryBolts: bolts,
      });
    }

    // Update score
    s.score = Math.max(
      0,
      Math.round(s.capital * 0.5 + bolts * 4 + s.coastalDefense * 12 + builtMillCount * 250 - s.totalShippingLosses * 0.25)
    );

    // Check Victory / Bankruptcy Defeat
    if (s.capital <= BANKRUPTCY_THRESHOLD) {
      s.screen = 'gameover';
      s.outcome = 'defeat_bankrupt';
      s.activeDispatch = null;
      this.finalizeScore();
      this.emit('sfx', 'sabotage');
      this.emit('gameOver', s);
    } else if (s.monthIndex >= TOTAL_MONTHS) {
      s.screen = 'gameover';
      s.activeDispatch = null;
      s.outcome = builtMillCount >= 2 || bolts >= 300 ? 'victory_industrial' : 'victory_survived';
      this.finalizeScore();
      this.emit('sfx', 'upgrade');
      this.emit('gameOver', s);
    }

    this.emit('monthTick', s);
    this.emit('stateChanged', s);
  }

  private finalizeScore(): void {
    if (this.state.score > this.state.bestScore) {
      this.state.bestScore = this.state.score;
    }
  }
}

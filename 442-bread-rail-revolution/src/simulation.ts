import {
  createInitialRailLines,
  MAX_TURNS,
  TELEGRAM_EVENTS,
} from './data/events';
import type {
  AllocationKey,
  AllocationPlan,
  EndingInfo,
  GameStateSnapshot,
  Gauges,
  LandReformPolicy,
  RailLineState,
  ScreenState,
  TelegramEvent,
  TurnReport,
} from './types';

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

export class Simulation {
  private screen: ScreenState = 'title';
  private turn = 1;
  private gauges: Gauges = {
    legitimacy: 58,
    sovietSupport: 52,
    frontMorale: 54,
    breadSupply: 48,
  };
  private lastDeltas: Gauges = {
    legitimacy: 0,
    sovietSupport: 0,
    frontMorale: 0,
    breadSupply: 0,
  };
  private allocation: AllocationPlan = {
    urbanGrain: 4,
    frontSupply: 4,
    railMaintenance: 2,
  };
  private landReform: LandReformPolicy = 'gradual';
  private fuelStrikeTurns = 0;
  private offensiveStrain = false;
  private railLines: RailLineState[] = createInitialRailLines();
  private selectedChoiceId: string = TELEGRAM_EVENTS[0].choices[0].id;
  private selectedNodeId: string | null = 'palace';
  private lastReport: TurnReport | null = null;
  private ending: EndingInfo | null = null;
  private score = 0;

  constructor() {
    this.rebalanceAllocation();
  }

  public reset(startImmediately = false): void {
    this.screen = startImmediately ? 'playing' : 'title';
    this.turn = 1;
    this.gauges = {
      legitimacy: 58,
      sovietSupport: 52,
      frontMorale: 54,
      breadSupply: 48,
    };
    this.lastDeltas = {
      legitimacy: 0,
      sovietSupport: 0,
      frontMorale: 0,
      breadSupply: 0,
    };
    this.landReform = 'gradual';
    this.fuelStrikeTurns = 0;
    this.offensiveStrain = false;
    this.railLines = createInitialRailLines();
    this.selectedChoiceId = TELEGRAM_EVENTS[0].choices[0].id;
    this.selectedNodeId = 'palace';
    this.lastReport = null;
    this.ending = null;
    this.score = 0;
    this.allocation = {
      urbanGrain: 4,
      frontSupply: 4,
      railMaintenance: 2,
    };
    this.rebalanceAllocation();
  }

  public startGame(): void {
    if (this.screen === 'gameover') {
      this.reset(true);
    } else {
      this.screen = 'playing';
    }
  }

  public getCurrentTelegram(): TelegramEvent {
    const idx = Math.min(this.turn - 1, TELEGRAM_EVENTS.length - 1);
    return TELEGRAM_EVENTS[idx];
  }

  public getAverageRailIntegrity(): number {
    const sum = this.railLines.reduce((acc, r) => acc + r.integrity, 0);
    return Math.round(sum / this.railLines.length);
  }

  public getMaxRailCapacity(): number {
    const avgIntegrity = this.getAverageRailIntegrity();
    // Base capacity 6..12 scaled by average rail integrity
    const base = Math.max(6, Math.min(12, Math.round(4 + (avgIntegrity / 100) * 8)));
    if (this.fuelStrikeTurns > 0) {
      return Math.max(4, Math.floor(base * 0.5));
    }
    return base;
  }

  public getGrainYieldPct(): number {
    let yieldPct = 100;
    if (this.landReform === 'delay') yieldPct -= 22;
    else if (this.landReform === 'accelerate') yieldPct += 25;
    // Autumn chill in turns 13-16 slightly lowers harvest
    if (this.turn >= 13) yieldPct -= 10;
    return yieldPct;
  }

  public getSiegePressure(): number {
    const breadDeficit = Math.max(0, 55 - this.gauges.breadSupply);
    const legitDeficit = Math.max(0, 55 - this.gauges.legitimacy);
    const sovietRadical = Math.max(0, 50 - this.gauges.sovietSupport) * 0.6;
    return clamp(breadDeficit * 0.9 + legitDeficit * 0.9 + sovietRadical, 0, 100);
  }

  public isMilitiaAlert(): boolean {
    return this.gauges.breadSupply < 42 || this.gauges.sovietSupport < 40;
  }

  public adjustAllocation(key: AllocationKey, delta: number): boolean {
    if (this.screen !== 'playing') return false;
    const maxCap = this.getMaxRailCapacity();
    const used =
      this.allocation.urbanGrain +
      this.allocation.frontSupply +
      this.allocation.railMaintenance;
    const nextVal = this.allocation[key] + delta;
    if (nextVal < 0) return false;
    if (delta > 0 && used >= maxCap) return false;
    this.allocation[key] = nextVal;
    return true;
  }

  public setLandReform(policy: LandReformPolicy): void {
    if (this.screen !== 'playing') return;
    this.landReform = policy;
  }

  public selectTelegramChoice(choiceId: string): void {
    if (this.screen !== 'playing') return;
    const ev = this.getCurrentTelegram();
    if (ev.choices.some((c) => c.id === choiceId)) {
      this.selectedChoiceId = choiceId;
    }
  }

  public selectNode(nodeId: string | null): void {
    this.selectedNodeId = nodeId;
  }

  private rebalanceAllocation(): void {
    const maxCap = this.getMaxRailCapacity();
    let { urbanGrain, frontSupply, railMaintenance } = this.allocation;
    let total = urbanGrain + frontSupply + railMaintenance;

    if (total > maxCap) {
      const ratio = maxCap / total;
      urbanGrain = Math.floor(urbanGrain * ratio);
      frontSupply = Math.floor(frontSupply * ratio);
      railMaintenance = Math.max(0, maxCap - urbanGrain - frontSupply);
    } else if (total < maxCap) {
      // Auto-assign spare cars sensibly so the player doesn't waste capacity accidentally
      let spare = maxCap - total;
      while (spare > 0) {
        if (this.gauges.breadSupply <= this.gauges.frontMorale) {
          urbanGrain++;
        } else {
          frontSupply++;
        }
        spare--;
      }
    }
    this.allocation = { urbanGrain, frontSupply, railMaintenance };
  }

  private applyFrozenLines(): void {
    const frozenIds = new Set(['line_grain_yards', 'line_yards_vyborg', 'line_yards_narva']);
    for (const line of this.railLines) {
      line.frozen = this.fuelStrikeTurns > 0 && frozenIds.has(line.id);
    }
  }

  public dispatchTurn(): TurnReport | null {
    if (this.screen !== 'playing') return null;

    const prev: Gauges = { ...this.gauges };
    const ev = this.getCurrentTelegram();
    const choice = ev.choices.find((c) => c.id === this.selectedChoiceId) ?? ev.choices[0];

    let dLegit = 0;
    let dSoviet = 0;
    let dFront = 0;
    let dBread = 0;
    let railDelta = 0;

    // 1. Militia Seizure check at the Petrograd Rail Yards
    let militiaSeizedCars = 0;
    const effectiveUrban = this.allocation.urbanGrain;
    if (this.isMilitiaAlert() && effectiveUrban >= 2) {
      // Deterministic cadence based on unrest severity + turn parity
      const unrestScore = (45 - Math.min(45, this.gauges.breadSupply)) + (45 - Math.min(45, this.gauges.sovietSupport));
      if (unrestScore >= 24 || (unrestScore >= 12 && this.turn % 2 === 0)) {
        militiaSeizedCars = unrestScore >= 34 && effectiveUrban >= 3 ? 2 : 1;
      }
    }
    const deliveredUrbanCars = Math.max(0, effectiveUrban - militiaSeizedCars);

    // 2. Urban Grain Delivery effect (scaled by Land Reform yield)
    const yieldMult = this.getGrainYieldPct() / 100;
    // Petrograd consumes ~4.2 equivalent grain units per fortnight
    const urbanFoodNet = deliveredUrbanCars * 3.1 * yieldMult - 11.5;
    dBread += urbanFoodNet;
    if (militiaSeizedCars > 0) {
      dLegit -= militiaSeizedCars * 3.5;
      dSoviet += militiaSeizedCars * 1.5; // Militias redistribute locally but undermine authority
    }

    // 3. Front-Line Troop Supply effect
    // Front needs ~3.5 cars normally, ~5.0 during active offensive
    const frontDemand = this.offensiveStrain ? 14.5 : 10.5;
    const frontNet = this.allocation.frontSupply * 3.1 - frontDemand;
    dFront += frontNet;
    if (this.offensiveStrain) {
      // Continuing an unpopular offensive drains Provisional Gov't legitimacy & Soviet patience
      dLegit -= 4.5;
      dSoviet -= 3.5;
    }

    // 4. Rail Maintenance & Wear
    const naturalWear = this.fuelStrikeTurns > 0 ? -9 : -5;
    railDelta += naturalWear + this.allocation.railMaintenance * 4.2;

    // 5. Land-Reform Timeline Policy effects
    if (this.landReform === 'delay') {
      dLegit += 2.5;
      dSoviet -= 4.5;
      dBread -= 2;
    } else if (this.landReform === 'gradual') {
      dLegit += 0.5;
      dSoviet -= 0.5;
    } else if (this.landReform === 'accelerate') {
      dSoviet += 4.5;
      dBread += 3;
      dLegit -= 3.5;
      dFront -= 1.5;
    }

    // 6. Cross-system feedback (Dual Power & Bread Queue Pressure)
    if (this.gauges.breadSupply < 35) {
      dLegit -= 4.5;
      dSoviet -= 3;
    } else if (this.gauges.breadSupply >= 65) {
      dLegit += 2;
      dSoviet += 2;
    }

    if (this.gauges.frontMorale < 30) {
      dLegit -= 4;
    }

    // 7. Apply Telegram Choice effects
    dLegit += choice.deltas.legitimacy ?? 0;
    dSoviet += choice.deltas.sovietSupport ?? 0;
    dFront += choice.deltas.frontMorale ?? 0;
    dBread += choice.deltas.breadSupply ?? 0;
    railDelta += choice.railIntegrityDelta ?? 0;

    if (typeof choice.offensiveActive === 'boolean') {
      this.offensiveStrain = choice.offensiveActive;
    }

    // Apply gauge updates
    this.gauges.legitimacy = clamp(this.gauges.legitimacy + dLegit, 0, 100);
    this.gauges.sovietSupport = clamp(this.gauges.sovietSupport + dSoviet, 0, 100);
    this.gauges.frontMorale = clamp(this.gauges.frontMorale + dFront, 0, 100);
    this.gauges.breadSupply = clamp(this.gauges.breadSupply + dBread, 0, 100);

    // Apply rail integrity updates
    for (const line of this.railLines) {
      const bonus = line.frozen ? -2 : 0;
      line.integrity = clamp(line.integrity + railDelta + bonus, 20, 100);
    }

    // Update Fuel Strike timer
    let fuelStrikeStarted = false;
    if (this.fuelStrikeTurns > 0) {
      this.fuelStrikeTurns--;
    }

    // Check next turn's auto fuel strike or choice trigger
    if (choice.triggerFuelStrike && choice.triggerFuelStrike > 0) {
      this.fuelStrikeTurns = Math.max(this.fuelStrikeTurns, choice.triggerFuelStrike);
      fuelStrikeStarted = true;
    }

    this.lastDeltas = {
      legitimacy: this.gauges.legitimacy - prev.legitimacy,
      sovietSupport: this.gauges.sovietSupport - prev.sovietSupport,
      frontMorale: this.gauges.frontMorale - prev.frontMorale,
      breadSupply: this.gauges.breadSupply - prev.breadSupply,
    };

    // Update score based on stability kept across the fortnight
    const turnScore = Math.round(
      (this.gauges.legitimacy + this.gauges.sovietSupport + this.gauges.frontMorale + this.gauges.breadSupply) * 0.8
    );
    this.score += turnScore;

    // Evaluate collapse / climax conditions
    let siegeTriggered = false;
    const ending = this.evaluateEnding();

    if (ending) {
      this.ending = ending;
      this.screen = 'gameover';
      siegeTriggered = ending.id === 'october_siege';
    } else {
      // Advance turn
      this.turn++;
      const nextEv = this.getCurrentTelegram();
      this.selectedChoiceId = nextEv.choices[0].id;
      if (nextEv.autoFuelStrikeTurns && nextEv.autoFuelStrikeTurns > 0) {
        this.fuelStrikeTurns = nextEv.autoFuelStrikeTurns;
        fuelStrikeStarted = true;
      }
      this.applyFrozenLines();
      this.rebalanceAllocation();
    }

    const parts: string[] = [];
    if (militiaSeizedCars > 0) {
      parts.push(`MILITIA SEIZED ${militiaSeizedCars} GRAIN CAR${militiaSeizedCars > 1 ? 'S' : ''} AT RAIL YARDS!`);
    }
    if (fuelStrikeStarted) {
      parts.push('COAL FUEL STRIKE: Half the rail network frozen for 3 turns!');
    }
    if (ending) {
      parts.push(`OUTCOME: ${ending.title}`);
    } else if (parts.length === 0) {
      parts.push(
        `Dispatched ${deliveredUrbanCars} grain, ${this.allocation.frontSupply} front, ${this.allocation.railMaintenance} maint. cars.`
      );
    }

    const report: TurnReport = {
      turn: ev.turn,
      dateLabel: ev.dateLabel,
      deltas: { ...this.lastDeltas },
      militiaSeizedCars,
      fuelStrikeActive: this.fuelStrikeTurns > 0,
      fuelStrikeStarted,
      siegeTriggered,
      summary: parts.join(' '),
    };
    this.lastReport = report;
    return report;
  }

  private evaluateEnding(): EndingInfo | null {
    const { legitimacy, sovietSupport, frontMorale, breadSupply } = this.gauges;

    // Immediate Winter Palace Siege if bread & legitimacy critically collapse
    if (breadSupply <= 10 && legitimacy <= 22) {
      return {
        id: 'october_siege',
        kicker: `${this.getCurrentTelegram().dateLabel} · WINTER PALACE SIEGE`,
        title: 'WINTER PALACE SIEGE',
        description:
          'Crimson bread lines choked Vyborg and Narva while Dual Power shattered. Armed Red Guards seized the rail yards, bridges, and Winter Palace—ushering in the revolutionary seizure of power.',
        victory: false,
        score: this.score,
      };
    }

    if (legitimacy <= 0) {
      return {
        id: 'provisional_collapse',
        kicker: `${this.getCurrentTelegram().dateLabel} · REGIME COLLAPSE`,
        title: 'PROVISIONAL GOV’T COLLAPSE',
        description:
          'Stripped of legitimacy by war exhaustion, rail paralysis, and Dual Power deadlock, the Provisional Government dissolved before October arrived.',
        victory: false,
        score: this.score,
      };
    }

    if (frontMorale <= 0) {
      return {
        id: 'front_mutiny',
        kicker: `${this.getCurrentTelegram().dateLabel} · EASTERN FRONT MUTINY`,
        title: 'EASTERN FRONT COLLAPSE',
        description:
          'Starved of rations and rolling stock, entire divisions abandoned the trenches and commandeered locomotives back toward Petrograd, ending the war effort in chaos.',
        victory: false,
        score: this.score,
      };
    }

    if (breadSupply <= 0) {
      return {
        id: 'october_siege',
        kicker: `${this.getCurrentTelegram().dateLabel} · FAMINE UPRISING`,
        title: 'WINTER PALACE SIEGE',
        description:
          'Petrograd bakeries ran completely dry. With bread queues turning crimson across every district, factory militias stormed the Rail Yards and Winter Palace.',
        victory: false,
        score: this.score,
      };
    }

    // Reached end of Turn 16 (Late Oct 1917)
    if (this.turn >= MAX_TURNS) {
      const survived = legitimacy >= 30 && breadSupply >= 30 && frontMorale >= 25;
      if (survived) {
        const finalBonus = (legitimacy + sovietSupport + frontMorale + breadSupply) * 10;
        this.score += finalBonus;
        return {
          id: 'constituent_victory',
          kicker: 'LATE OCT 1917 · HISTORICAL SURVIVAL',
          title: 'CONSTITUENT ASSEMBLY REACHED',
          description:
            'Against coal strikes, frozen switches, and war strain, your rail dispatches kept Petrograd fed and Dual Power intact through October—reaching the Constituent Assembly.',
          victory: true,
          score: this.score,
        };
      }
      return {
        id: 'october_siege',
        kicker: 'LATE OCT 1917 · OCTOBER REVOLUTION',
        title: 'OCTOBER SEIZURE OF POWER',
        description:
          'By late October, Dual Power could no longer hold. Red Guards occupied the Rail Yards and stormed the Winter Palace as Petrograd’s workers and soldiers proclaimed Soviet power.',
        victory: false,
        score: this.score,
      };
    }

    return null;
  }

  public getSnapshot(): GameStateSnapshot {
    const ev = this.getCurrentTelegram();
    return {
      screen: this.screen,
      turn: this.turn,
      maxTurns: MAX_TURNS,
      dateLabel: ev.dateLabel,
      score: this.score,
      lives: this.gauges.legitimacy > 0 && this.gauges.frontMorale > 0 && this.gauges.breadSupply > 0 ? 1 : 0,
      gauges: { ...this.gauges },
      lastDeltas: { ...this.lastDeltas },
      allocation: { ...this.allocation },
      maxRailCapacity: this.getMaxRailCapacity(),
      grainYieldPct: this.getGrainYieldPct(),
      landReform: this.landReform,
      fuelStrikeTurns: this.fuelStrikeTurns,
      militiaAlert: this.isMilitiaAlert(),
      siegePressure: this.getSiegePressure(),
      offensiveStrain: this.offensiveStrain,
      railLines: this.railLines.map((r) => ({ ...r })),
      currentTelegram: ev,
      selectedChoiceId: this.selectedChoiceId,
      selectedNodeId: this.selectedNodeId,
      lastReport: this.lastReport ? { ...this.lastReport } : null,
      ending: this.ending ? { ...this.ending } : null,
      player: {
        role: '1917 Rail & Supply Analyst',
        selectedNodeId: this.selectedNodeId,
        turn: this.turn,
      },
    };
  }
}

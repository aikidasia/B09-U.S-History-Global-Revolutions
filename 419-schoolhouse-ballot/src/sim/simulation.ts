import { bus } from '../events';
import {
  BLACK_CODE_ORDINANCES,
  COSTS,
  COUNTY_CONFIGS,
  END_YEAR,
  FEDERAL_ALLOCATIONS,
  HISTORICAL_EVENTS,
  START_YEAR,
  getAmendmentLabelForYear,
  getEraLabelForYear,
} from './data';
import type {
  CountyId,
  CountyState,
  GameSnapshot,
  HistoricalEvent,
  PillarType,
  PlaqueCondition,
  ScreenMode,
  TurnSummaryItem,
} from '../types';

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function getPlaqueCondition(enforcement: number): PlaqueCondition {
  if (enforcement >= 60) return 0; // gleaming brass
  if (enforcement >= 32) return 1; // tarnished bronze
  return 2; // cracked & oxidized
}

export class GameSimulation {
  private screen: ScreenMode = 'title';
  private year: number = START_YEAR;
  private funds: number = FEDERAL_ALLOCATIONS[START_YEAR];
  private selectedCountyId: CountyId = 'cedar_bluff';
  private counties: CountyState[] = [];
  private injunctionsWon = 0;
  private schoolsFunded = 0;
  private panicActive = false;
  private withdrawalActive = false;
  private activeEvent: HistoricalEvent | null = null;
  private lastTurnReport: TurnSummaryItem[] = [];
  private muted = false;
  private elapsedSimSeconds = 0;
  private ordinanceCursor = 0;

  constructor() {
    this.resetData('title');
  }

  private resetData(targetScreen: ScreenMode): void {
    this.screen = targetScreen;
    this.year = START_YEAR;
    this.funds = FEDERAL_ALLOCATIONS[START_YEAR];
    this.selectedCountyId = 'cedar_bluff';
    this.injunctionsWon = 0;
    this.schoolsFunded = 0;
    this.panicActive = false;
    this.withdrawalActive = false;
    this.lastTurnReport = [];
    this.elapsedSimSeconds = 0;
    this.ordinanceCursor = 0;

    this.counties = COUNTY_CONFIGS.map((cfg) => ({
      id: cfg.id,
      name: cfg.name,
      regionTag: cfg.regionTag,
      description: cfg.description,
      mapX: cfg.mapX,
      mapY: cfg.mapY,
      literacy: cfg.initialLiteracy,
      voterTurnout: cfg.initialVoterTurnout,
      debt: cfg.initialDebt,
      enforcement: cfg.initialEnforcement,
      schoolLevel: 1,
      courtLevel: 1,
      creditLevel: 1,
      volunteers: cfg.initialVolunteers,
      volunteersMobilizedThisYear: false,
      grantsThisYear: { school: 0, legal: 0, land: 0 },
      activeOrdinance: null,
      panicAffected: false,
      lastYearDelta: {
        literacy: 0,
        voterTurnout: 0,
        debt: 0,
        enforcement: 0,
        rolledBack: false,
      },
    }));

    this.activeEvent = targetScreen === 'playing' ? HISTORICAL_EVENTS[START_YEAR] : null;
  }

  public startNewGame(): void {
    this.resetData('playing');
    bus.emit('game:started');
    bus.emit('sfx:play', 'turn');
    this.emitState();
  }

  public dismissEvent(): void {
    if (!this.activeEvent) return;
    this.activeEvent = null;
    bus.emit('sfx:play', 'select');
    this.emitState();
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    this.emitState();
  }

  public selectCounty(id: CountyId): void {
    if (!this.counties.some((c) => c.id === id)) return;
    this.selectedCountyId = id;
    bus.emit('county:selected', id);
    bus.emit('sfx:play', 'select');
    this.emitState();
  }

  public getCounty(id: CountyId): CountyState {
    const found = this.counties.find((c) => c.id === id);
    if (!found) {
      throw new Error(`Unknown county: ${id}`);
    }
    return found;
  }

  public fundPillar(countyId: CountyId, pillar: PillarType): boolean {
    if (this.screen !== 'playing') return false;
    const county = this.getCounty(countyId);
    const cost = COSTS[pillar];
    if (this.funds < cost || county.grantsThisYear[pillar] >= 2) {
      return false;
    }

    this.funds -= cost;
    county.grantsThisYear[pillar] += 1;

    if (pillar === 'school') {
      const volunteerBonus = county.volunteers * 2;
      const gain = 9 + volunteerBonus;
      county.literacy = clamp(county.literacy + gain, 0, 100);
      county.schoolLevel = clamp(county.schoolLevel + (county.grantsThisYear.school === 1 ? 1 : 0), 1, 4);
      this.schoolsFunded += 1;
      bus.emit('feedback:spawn', {
        countyId,
        text: `+${gain}% Literacy`,
        tone: 'positive',
      });
    } else if (pillar === 'legal') {
      const enfGain = this.year >= 1868 ? 16 : 14;
      const voteGain = this.year >= 1870 ? 9 : 6;
      county.enforcement = clamp(county.enforcement + enfGain, 0, 100);
      county.voterTurnout = clamp(county.voterTurnout + voteGain, 0, 100);
      county.courtLevel = clamp(county.courtLevel + (county.grantsThisYear.legal === 1 ? 1 : 0), 1, 4);
      bus.emit('feedback:spawn', {
        countyId,
        text: `+${enfGain} Enforcement · +${voteGain}% Ballot`,
        tone: 'legal',
      });
    } else if (pillar === 'land') {
      const debtDrop = this.panicActive ? 11 : 13;
      county.debt = clamp(county.debt - debtDrop, 0, 100);
      county.creditLevel = clamp(county.creditLevel + (county.grantsThisYear.land === 1 ? 1 : 0), 1, 4);
      county.panicAffected = false;
      bus.emit('feedback:spawn', {
        countyId,
        text: `-${debtDrop}% Debt`,
        tone: 'positive',
      });
    }

    bus.emit('sfx:play', 'fund');
    this.emitState();
    return true;
  }

  public fileInjunction(countyId: CountyId): boolean {
    if (this.screen !== 'playing') return false;
    const county = this.getCounty(countyId);
    if (!county.activeOrdinance) return false;
    if (this.funds < COSTS.injunction) return false;

    this.funds -= COSTS.injunction;
    county.activeOrdinance = null;
    county.enforcement = clamp(county.enforcement + 14, 0, 100);
    county.voterTurnout = clamp(county.voterTurnout + 6, 0, 100);
    this.injunctionsWon += 1;

    bus.emit('feedback:spawn', {
      countyId,
      text: 'INJUNCTION FILED! Black Code Blocked',
      tone: 'legal',
    });
    bus.emit('sfx:play', 'injunction');
    this.emitState();
    return true;
  }

  public mobilizeVolunteers(countyId: CountyId): boolean {
    if (this.screen !== 'playing') return false;
    const county = this.getCounty(countyId);
    if (county.volunteersMobilizedThisYear || county.volunteers >= 4) return false;
    if (this.funds < COSTS.volunteers) return false;

    this.funds -= COSTS.volunteers;
    county.volunteers += 1;
    county.volunteersMobilizedThisYear = true;
    county.literacy = clamp(county.literacy + 4, 0, 100);
    county.enforcement = clamp(county.enforcement + 4, 0, 100);

    bus.emit('feedback:spawn', {
      countyId,
      text: `Volunteers Tier ${county.volunteers}!`,
      tone: 'volunteer',
    });
    bus.emit('sfx:play', 'volunteer');
    this.emitState();
    return true;
  }

  public advanceYear(): void {
    if (this.screen !== 'playing') return;

    // Resolve current year effects on each county
    const report: TurnSummaryItem[] = [];
    const nextYear = this.year + 1;
    const isWithdrawalEra = nextYear >= 1875;
    const isPanicYear = nextYear === 1873;

    let anyRollback = false;

    for (const county of this.counties) {
      const prevLit = county.literacy;
      const prevVote = county.voterTurnout;
      const prevDebt = county.debt;
      const prevEnf = county.enforcement;
      const notes: string[] = [];

      // 1. Natural enforcement erosion (worse if Legal Aid wasn't funded and worse in 1875-1877)
      let enfDrop = isWithdrawalEra ? 13 : nextYear >= 1871 ? 9 : 6;
      if (county.grantsThisYear.legal > 0) {
        enfDrop = Math.max(2, enfDrop - 4);
      }
      if (county.activeOrdinance) {
        enfDrop += county.activeOrdinance.severity;
        notes.push(`Unblocked ${county.activeOrdinance.title} eroded enforcement`);
      }
      // Volunteers provide modest civic resilience
      enfDrop = Math.max(1, enfDrop - Math.floor(county.volunteers * 1.5));
      county.enforcement = clamp(county.enforcement - enfDrop, 0, 100);

      // 2. Volunteer passive literacy support
      if (county.volunteers > 0) {
        const volLit = county.volunteers * 2;
        county.literacy = clamp(county.literacy + volLit, 0, 100);
        notes.push(`Volunteers maintained schools (+${volLit}% literacy)`);
      }

      // 3. Rollback check when enforcement protections are weak (< 42) or ordinance active
      let rolledBack = false;
      if (county.enforcement < 42 || county.activeOrdinance !== null) {
        rolledBack = true;
        anyRollback = true;
        const severity = county.enforcement < 28 ? 2 : 1;
        const voteLoss = (county.activeOrdinance ? 10 : 7) * severity;
        const litLoss = Math.max(0, 5 * severity - county.volunteers * 2);
        const debtCreep = 6 * severity;

        county.voterTurnout = clamp(county.voterTurnout - voteLoss, 0, 100);
        county.literacy = clamp(county.literacy - litLoss, 0, 100);
        county.debt = clamp(county.debt + debtCreep, 0, 100);
        notes.push(`Civic rollback: Ballot -${voteLoss}%, Debt +${debtCreep}%`);

        bus.emit('feedback:spawn', {
          countyId: county.id,
          text: `ROLLBACK! Ballot -${voteLoss}%`,
          tone: 'negative',
        });
      } else {
        // Stable enforcement encourages organic civic growth
        if (nextYear >= 1870) {
          county.voterTurnout = clamp(county.voterTurnout + 3, 0, 100);
        }
        if (county.creditLevel >= 2 && !isPanicYear) {
          county.debt = clamp(county.debt - 2, 0, 100);
        }
      }

      // 4. Era-specific historical shocks for the upcoming year
      if (nextYear === 1867) {
        county.enforcement = clamp(county.enforcement + 8, 0, 100);
      }
      if (nextYear === 1870 && county.enforcement >= 50) {
        county.voterTurnout = clamp(county.voterTurnout + 8, 0, 100);
      }
      if (isPanicYear) {
        const panicSpike = Math.max(6, 18 - county.creditLevel * 3);
        county.debt = clamp(county.debt + panicSpike, 0, 100);
        county.panicAffected = true;
        notes.push(`Panic of 1873 tightened credit (Debt +${panicSpike}%)`);
      } else if (nextYear === 1874 && county.panicAffected) {
        const aftershock = Math.max(3, 8 - county.creditLevel * 2);
        county.debt = clamp(county.debt + aftershock, 0, 100);
        county.panicAffected = false;
      }

      // Reset yearly counters
      county.volunteersMobilizedThisYear = false;
      county.grantsThisYear = { school: 0, legal: 0, land: 0 };

      county.lastYearDelta = {
        literacy: county.literacy - prevLit,
        voterTurnout: county.voterTurnout - prevVote,
        debt: county.debt - prevDebt,
        enforcement: county.enforcement - prevEnf,
        rolledBack,
      };

      report.push({
        countyId: county.id,
        countyName: county.name,
        notes,
        rolledBack,
      });
    }

    this.lastTurnReport = report;

    // Check end of Reconstruction era (after resolving 1877)
    if (this.year >= END_YEAR) {
      this.screen = 'gameover';
      this.activeEvent = null;
      bus.emit('sfx:play', 'turn');
      this.emitState();
      return;
    }

    // Move to next year
    this.year = nextYear;
    this.panicActive = this.year === 1873 || this.year === 1874;
    this.withdrawalActive = this.year >= 1876;

    // Carry over up to $20 unspent funds + new federal allocation
    const carryover = Math.min(20, this.funds);
    const allocation = FEDERAL_ALLOCATIONS[this.year] ?? 30;
    this.funds = carryover + allocation;

    // Spawn Black Code ordinances deterministically on key years
    this.spawnBlackCodesForYear(this.year);

    // Show historical dispatch if this year has one
    this.activeEvent = HISTORICAL_EVENTS[this.year] ?? null;

    bus.emit('sfx:play', anyRollback || this.activeEvent?.isPanic ? 'alert' : 'turn');
    this.emitState();
  }

  private spawnBlackCodesForYear(year: number): void {
    const assignOrdinance = (countyId: CountyId): void => {
      const county = this.getCounty(countyId);
      if (county.activeOrdinance) return;
      const ord = BLACK_CODE_ORDINANCES[this.ordinanceCursor % BLACK_CODE_ORDINANCES.length];
      this.ordinanceCursor += 1;
      county.activeOrdinance = { ...ord };
    };

    if (year === 1866) {
      assignOrdinance('red_clay');
      assignOrdinance('pine_ridge');
    } else if (year === 1869) {
      assignOrdinance('magnolia');
    } else if (year === 1871) {
      assignOrdinance('red_clay');
      assignOrdinance('cedar_bluff');
    } else if (year === 1874) {
      assignOrdinance('pine_ridge');
      assignOrdinance('magnolia');
    } else if (year === 1875) {
      assignOrdinance('red_clay');
    } else if (year === 1876) {
      assignOrdinance('cedar_bluff');
      assignOrdinance('magnolia');
    }
  }

  public stepClock(seconds: number): void {
    this.elapsedSimSeconds += Math.max(0, seconds);
  }

  public getSnapshot(): GameSnapshot {
    const count = this.counties.length || 1;
    const avgLiteracy = Math.round(this.counties.reduce((s, c) => s + c.literacy, 0) / count);
    const avgVoterTurnout = Math.round(this.counties.reduce((s, c) => s + c.voterTurnout, 0) / count);
    const avgDebt = Math.round(this.counties.reduce((s, c) => s + c.debt, 0) / count);
    const avgEnforcement = Math.round(this.counties.reduce((s, c) => s + c.enforcement, 0) / count);
    const totalVolunteers = this.counties.reduce((s, c) => s + c.volunteers, 0);

    const score = Math.max(
      0,
      Math.round(
        avgLiteracy * 4 +
          avgVoterTurnout * 4 +
          (100 - avgDebt) * 3 +
          this.injunctionsWon * 45 +
          totalVolunteers * 30
      )
    );

    const victory = avgLiteracy >= 55 && avgVoterTurnout >= 45 && avgDebt <= 50;
    let legacyGrade = 'Fragile Gains';
    let legacySummary =
      'Federal withdrawal left several counties exposed to debt traps and rollback, though pockets of literacy endure.';

    if (score >= 950 && victory) {
      legacyGrade = 'Enduring Civic Foundation';
      legacySummary =
        'Against Black Codes, banking panics, and federal withdrawal, your schoolhouses, legal precedents, and community volunteer networks forged a resilient civic legacy.';
    } else if (victory) {
      legacyGrade = 'Resilient Communities';
      legacySummary =
        'Your balanced investments in schools, courts, and credit relief helped families weather the Panic of 1873 and retain vital community institutions after 1877.';
    } else if (score >= 620) {
      legacyGrade = 'Contested Legacy';
      legacySummary =
        'Dedicated teachers and local volunteers preserved meaningful literacy, but waning federal enforcement allowed heavy ballot rollback and sharecropping debt.';
    }

    const lives = avgEnforcement >= 60 ? 3 : avgEnforcement >= 35 ? 2 : 1;
    const selected = this.getCounty(this.selectedCountyId);

    return {
      screen: this.screen,
      year: this.year,
      startYear: START_YEAR,
      endYear: END_YEAR,
      eraLabel: getEraLabelForYear(this.year),
      amendmentLabel: getAmendmentLabelForYear(this.year),
      funds: this.funds,
      nextYearAllocation: FEDERAL_ALLOCATIONS[this.year + 1] ?? 0,
      selectedCountyId: this.selectedCountyId,
      counties: this.counties.map((c) => ({
        ...c,
        grantsThisYear: { ...c.grantsThisYear },
        activeOrdinance: c.activeOrdinance ? { ...c.activeOrdinance } : null,
        lastYearDelta: { ...c.lastYearDelta },
      })),
      avgLiteracy,
      avgVoterTurnout,
      avgDebt,
      avgEnforcement,
      totalVolunteers,
      injunctionsWon: this.injunctionsWon,
      schoolsFunded: this.schoolsFunded,
      score,
      lives,
      panicActive: this.panicActive,
      withdrawalActive: this.withdrawalActive,
      activeEvent: this.activeEvent ? { ...this.activeEvent } : null,
      lastTurnReport: this.lastTurnReport.map((r) => ({ ...r, notes: [...r.notes] })),
      legacyGrade,
      legacySummary,
      victory,
      muted: this.muted,
      elapsedSimSeconds: this.elapsedSimSeconds,
      player: {
        countyId: selected.id,
        x: Math.round(selected.mapX * 2048),
        y: Math.round(selected.mapY * 1024),
      },
    };
  }

  private emitState(): void {
    bus.emit('state:changed', this.getSnapshot());
  }
}

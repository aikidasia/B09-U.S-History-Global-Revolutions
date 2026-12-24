import {
  DistrictParcel,
  HistoricalMilestone,
  HolcGrade,
  PolicyAuditSummary,
  PolicyState,
  YearSnapshot,
  ZoneType,
} from '../types';

export const START_YEAR = 1945;
export const END_YEAR = 1975;
export const GRID_COLS = 6;
export const GRID_ROWS = 5;

export const HISTORICAL_MILESTONES: HistoricalMilestone[] = [
  {
    year: 1945,
    title: '1945 — GI Bill Enacted',
    summary:
      'Returning WWII veterans seek federally backed mortgages and college tuition. Your housing-credit and tuition rules set who builds generational wealth.',
  },
  {
    year: 1949,
    title: '1949 — Postwar Housing Boom',
    summary:
      'Tract home construction accelerates along the metropolitan rim. Watch how credit access shapes suburban vs. inner-ring home equity.',
  },
  {
    year: 1956,
    title: '1956 — Interstate Highway Act',
    summary:
      'Federal transport funds arrive. Highway Priority carves expressways through inner-ring neighborhoods; Transit Priority strengthens rail corridors.',
  },
  {
    year: 1962,
    title: '1962 — Urban Crossroads',
    summary:
      'Tax bases and neighborhood wealth diverge sharply. Use Commercial Enterprise and Downtown Renewal zoning to bolster the urban core.',
  },
  {
    year: 1968,
    title: '1968 — Fair Housing Era',
    summary:
      'Two decades of compounding home equity reveal the long-term legacy of postwar lending maps and infrastructure routing.',
  },
];

interface ParcelTemplate {
  col: number;
  row: number;
  name: string;
  zone: ZoneType;
  isMinority: boolean;
  isCorridor: boolean;
  isTransitNode?: boolean;
  isHighwayNode?: boolean;
}

const PARCEL_TEMPLATES: ParcelTemplate[] = [
  // Row 0 — Northern Suburban Rim
  { col: 0, row: 0, name: 'Oakridge Acres', zone: 'undeveloped', isMinority: false, isCorridor: false },
  { col: 1, row: 0, name: 'Cedar Heights', zone: 'suburban', isMinority: false, isCorridor: false },
  { col: 2, row: 0, name: 'Meadowbrook Park', zone: 'suburban', isMinority: false, isCorridor: false },
  { col: 3, row: 0, name: 'Fairview Terrace', zone: 'undeveloped', isMinority: false, isCorridor: false },
  { col: 4, row: 0, name: 'Pinecrest Hills', zone: 'undeveloped', isMinority: false, isCorridor: false },
  { col: 5, row: 0, name: 'Northgate Estates', zone: 'undeveloped', isMinority: false, isCorridor: false },

  // Row 1 — Upper Inner Ring & Suburban Edge
  { col: 0, row: 1, name: 'Westfield Manor', zone: 'suburban', isMinority: false, isCorridor: false },
  { col: 1, row: 1, name: 'Bronzeville North', zone: 'inner_ring', isMinority: true, isCorridor: false },
  { col: 2, row: 1, name: 'Civic Center North', zone: 'downtown', isMinority: false, isCorridor: false, isTransitNode: true },
  { col: 3, row: 1, name: 'Midtown Exchange', zone: 'commercial', isMinority: false, isCorridor: false },
  { col: 4, row: 1, name: 'Elmwood Gardens', zone: 'suburban', isMinority: false, isCorridor: false },
  { col: 5, row: 1, name: 'Eastbrook Farms', zone: 'undeveloped', isMinority: false, isCorridor: false },

  // Row 2 — Primary East-West Infrastructure Corridor & Core
  { col: 0, row: 2, name: 'Suncrest Suburbs', zone: 'suburban', isMinority: false, isCorridor: true, isTransitNode: true },
  { col: 1, row: 2, name: 'St. Clair Quarter', zone: 'inner_ring', isMinority: true, isCorridor: true, isHighwayNode: true },
  { col: 2, row: 2, name: 'Downtown Renewal Core', zone: 'downtown', isMinority: false, isCorridor: true, isTransitNode: true },
  { col: 3, row: 2, name: 'Union Square Core', zone: 'downtown', isMinority: false, isCorridor: true },
  { col: 4, row: 2, name: 'Harborview Row', zone: 'inner_ring', isMinority: true, isCorridor: true, isHighwayNode: true },
  { col: 5, row: 2, name: 'Rolling Meadows', zone: 'suburban', isMinority: false, isCorridor: true, isTransitNode: true },

  // Row 3 — Lower Inner Ring & Commercial Belt
  { col: 0, row: 3, name: 'Riverbend Tracts', zone: 'undeveloped', isMinority: false, isCorridor: false },
  { col: 1, row: 3, name: 'Mill Creek Ward', zone: 'inner_ring', isMinority: true, isCorridor: false },
  { col: 2, row: 3, name: 'Southside Commons', zone: 'inner_ring', isMinority: true, isCorridor: false, isTransitNode: true },
  { col: 3, row: 3, name: 'Old Market District', zone: 'inner_ring', isMinority: true, isCorridor: false },
  { col: 4, row: 3, name: 'Enterprise Plaza', zone: 'commercial', isMinority: false, isCorridor: false },
  { col: 5, row: 3, name: 'Sycamore Valley', zone: 'undeveloped', isMinority: false, isCorridor: false },

  // Row 4 — Southern Riverfront & Outer Suburbs
  { col: 0, row: 4, name: 'Clearwater Downs', zone: 'undeveloped', isMinority: false, isCorridor: false },
  { col: 1, row: 4, name: 'Southport Village', zone: 'suburban', isMinority: false, isCorridor: false },
  { col: 2, row: 4, name: 'Riverfront Commerce', zone: 'commercial', isMinority: false, isCorridor: false },
  { col: 3, row: 4, name: 'Willow Creek', zone: 'suburban', isMinority: false, isCorridor: false },
  { col: 4, row: 4, name: 'Greenbriar Woods', zone: 'undeveloped', isMinority: false, isCorridor: false },
  { col: 5, row: 4, name: 'Parkway Estates', zone: 'undeveloped', isMinority: false, isCorridor: false },
];

export class MetroSimulation {
  public year = START_YEAR;
  public policies: PolicyState;
  public parcels: DistrictParcel[] = [];
  public history: YearSnapshot[] = [];
  public recentMilestone: HistoricalMilestone | null = HISTORICAL_MILESTONES[0];

  constructor(initialPolicies?: Partial<PolicyState>) {
    this.policies = {
      housingCredit: initialPolicies?.housingCredit ?? 'redlined',
      tuitionAccess: initialPolicies?.tuitionAccess ?? 'restricted',
      infrastructure: initialPolicies?.infrastructure ?? 'highway',
    };
    this.reset(this.policies);
  }

  public reset(policies?: Partial<PolicyState>): void {
    if (policies) {
      this.policies = {
        housingCredit: policies.housingCredit ?? this.policies.housingCredit,
        tuitionAccess: policies.tuitionAccess ?? this.policies.tuitionAccess,
        infrastructure: policies.infrastructure ?? this.policies.infrastructure,
      };
    }
    this.year = START_YEAR;
    this.parcels = PARCEL_TEMPLATES.map((tpl) => {
      const baseEquity =
        tpl.zone === 'downtown'
          ? 12.0
          : tpl.zone === 'commercial'
            ? 10.5
            : tpl.zone === 'suburban'
              ? 8.5
              : tpl.zone === 'inner_ring'
                ? 7.2
                : 4.5;

      const basePop =
        tpl.zone === 'inner_ring'
          ? 4200
          : tpl.zone === 'downtown'
            ? 3100
            : tpl.zone === 'suburban'
              ? 1800
              : tpl.zone === 'commercial'
                ? 1400
                : 350;

      const baseTax =
        tpl.zone === 'downtown'
          ? 74
          : tpl.zone === 'commercial'
            ? 66
            : tpl.zone === 'inner_ring'
              ? 52
              : tpl.zone === 'suburban'
                ? 44
                : 15;

      return {
        id: `p_${tpl.col}_${tpl.row}`,
        col: tpl.col,
        row: tpl.row,
        name: tpl.name,
        zone: tpl.zone,
        baseZone: tpl.zone,
        isMinorityNeighborhood: tpl.isMinority,
        isCorridor: tpl.isCorridor,
        isBisectedByHighway: false,
        hasTransitStation: Boolean(tpl.isTransitNode),
        hasHighwayInterchange: Boolean(tpl.isHighwayNode),
        holcGrade: 'B' as HolcGrade,
        homeEquity: baseEquity,
        population: basePop,
        taxContribution: baseTax,
        developmentLevel: tpl.zone === 'undeveloped' ? 0.12 : 0.72,
      };
    });

    this.syncPolicyEffectsOnParcels();
    this.recentMilestone = HISTORICAL_MILESTONES[0];
    this.history = [this.computeSnapshot()];
  }

  public setPolicy(partial: Partial<PolicyState>): void {
    this.policies = { ...this.policies, ...partial };
    this.syncPolicyEffectsOnParcels();
  }

  public rezoneParcel(parcelId: string, newZone: ZoneType): boolean {
    const parcel = this.parcels.find((p) => p.id === parcelId);
    if (!parcel) return false;
    if (parcel.zone === newZone) return false;

    parcel.zone = newZone;
    parcel.developmentLevel = Math.max(parcel.developmentLevel, 0.55);

    if (newZone === 'commercial') {
      parcel.taxContribution = Math.min(100, parcel.taxContribution + 14);
      parcel.homeEquity += 0.8;
    } else if (newZone === 'downtown') {
      parcel.taxContribution = Math.min(100, parcel.taxContribution + 18);
      parcel.population = Math.round(parcel.population * 1.12);
    } else if (newZone === 'suburban') {
      parcel.population = Math.max(parcel.population, 1600);
      parcel.taxContribution = Math.max(36, parcel.taxContribution);
    }

    this.syncPolicyEffectsOnParcels();
    return true;
  }

  public syncPolicyEffectsOnParcels(): void {
    const isRedlined = this.policies.housingCredit === 'redlined';
    const isHighway = this.policies.infrastructure === 'highway';
    const highwayActive = isHighway && this.year >= 1956;

    for (const p of this.parcels) {
      // HOLC / Credit Grading
      if (isRedlined) {
        if (p.isMinorityNeighborhood) {
          p.holcGrade = 'D';
        } else if (p.zone === 'suburban') {
          p.holcGrade = 'A';
        } else if (p.zone === 'downtown' || p.zone === 'commercial') {
          p.holcGrade = 'B';
        } else {
          p.holcGrade = 'B';
        }
      } else {
        // Equitable GI Bill Mortgages
        if (p.zone === 'downtown' || p.zone === 'commercial') {
          p.holcGrade = 'A';
        } else if (p.isMinorityNeighborhood) {
          p.holcGrade = 'B';
        } else if (p.zone === 'suburban') {
          p.holcGrade = 'A';
        } else {
          p.holcGrade = 'B';
        }
      }

      // Highway bisection of inner-ring corridor blocks once 1956 Interstate Act arrives (or planned corridor preview)
      p.isBisectedByHighway = p.isMinorityNeighborhood && p.isCorridor && highwayActive;
    }
  }

  public advanceYear(): YearSnapshot | null {
    if (this.year >= END_YEAR) return null;

    this.year += 1;
    this.syncPolicyEffectsOnParcels();

    const isEquitableCredit = this.policies.housingCredit === 'equitable';
    const isBroadTuition = this.policies.tuitionAccess === 'broad';
    const isTransit = this.policies.infrastructure === 'transit';
    const postHighwayAct = this.year >= 1956;

    // Count zoning composition for network synergies
    let commercialCount = 0;
    let downtownCount = 0;
    let suburbanCount = 0;
    for (const p of this.parcels) {
      if (p.zone === 'commercial') commercialCount++;
      if (p.zone === 'downtown') downtownCount++;
      if (p.zone === 'suburban') suburbanCount++;
    }

    const commercialSynergy = Math.min(1.3, 0.85 + commercialCount * 0.08);
    const renewalSynergy = Math.min(1.25, 0.85 + downtownCount * 0.09);

    // Organic suburban expansion of undeveloped outer parcels
    const expansionChance = isTransit ? 0.07 : postHighwayAct ? 0.24 : 0.14;
    let expandedThisYear = 0;
    for (const p of this.parcels) {
      if (p.zone === 'undeveloped' && expandedThisYear < 1) {
        // Deterministic pseudo-random trigger based on year and coordinates
        const hash = ((this.year * 17 + p.col * 31 + p.row * 13) % 100) / 100;
        if (hash < expansionChance) {
          p.zone = 'suburban';
          p.developmentLevel = 0.48;
          p.population = 1550;
          p.homeEquity = Math.max(p.homeEquity, 9.5);
          p.taxContribution = 42;
          expandedThisYear++;
        }
      }
    }

    // Update each parcel's home equity, population, and tax contribution
    for (const p of this.parcels) {
      const tuitionBonus = isBroadTuition ? 0.42 : p.isMinorityNeighborhood ? 0.06 : 0.34;

      if (p.isMinorityNeighborhood) {
        if (isEquitableCredit) {
          // Equitable GI Bill mortgages fuel steady generational equity
          let growth = 1.12 + tuitionBonus;
          if (isTransit) growth += 0.28;
          if (p.isBisectedByHighway) growth -= 0.72;
          if (p.zone === 'commercial' || p.zone === 'downtown') growth += 0.18;
          p.homeEquity = Math.min(62, Math.max(4, p.homeEquity + growth));
          p.taxContribution = Math.min(
            98,
            Math.max(18, p.taxContribution + (isTransit ? 1.4 : -0.35) + (commercialSynergy - 1) * 2.2)
          );
          p.population = Math.round(p.population * (p.isBisectedByHighway ? 0.96 : 1.012));
        } else {
          // Redlined lending starves inner-ring minority neighborhoods of mortgage capital
          let growth = 0.16 + tuitionBonus * 0.35;
          if (p.isBisectedByHighway) {
            // Interstate displacement causes direct equity & population loss
            growth -= 0.48;
            p.population = Math.max(1200, Math.round(p.population * 0.935));
            p.taxContribution = Math.max(14, p.taxContribution - 2.3);
          } else {
            p.population = Math.max(1800, Math.round(p.population * (isTransit ? 1.005 : 0.985)));
            p.taxContribution = Math.max(
              18,
              Math.min(82, p.taxContribution + (isTransit ? 0.4 : -1.1))
            );
          }
          p.homeEquity = Math.min(34, Math.max(3.5, p.homeEquity + growth));
        }
      } else if (p.zone === 'suburban') {
        // Postwar suburban tracts thrive on FHA/GI Bill mortgages, amplified by highways
        let growth = isEquitableCredit ? 1.02 : 1.24;
        growth += tuitionBonus * 0.85;
        if (!isTransit) growth += postHighwayAct ? 0.48 : 0.22;
        else growth -= 0.12;
        p.homeEquity = Math.min(68, Math.max(6, p.homeEquity + growth));
        p.population = Math.min(7200, Math.round(p.population * (isTransit ? 1.018 : 1.045)));
        p.taxContribution = Math.min(88, p.taxContribution + (isTransit ? 0.5 : 0.9));
        p.developmentLevel = Math.min(1, p.developmentLevel + (isTransit ? 0.03 : 0.07));
      } else if (p.zone === 'downtown') {
        // Urban core vitality depends heavily on Transit Priority & balanced commercial zoning
        let taxDelta = isTransit ? 1.55 : postHighwayAct ? -1.85 : -0.9;
        taxDelta += (commercialSynergy - 1.0) * 3.0 + (isEquitableCredit ? 0.45 : -0.35);
        p.taxContribution = Math.min(100, Math.max(22, p.taxContribution + taxDelta));
        p.homeEquity = Math.min(60, Math.max(7, p.homeEquity + (isTransit ? 1.05 : 0.32) + tuitionBonus * 0.6));
        p.population = Math.max(1400, Math.round(p.population * (isTransit ? 1.016 : 0.982)));
      } else if (p.zone === 'commercial') {
        let taxDelta = (isTransit ? 1.45 : 0.25) * renewalSynergy + (isEquitableCredit ? 0.5 : -0.2);
        p.taxContribution = Math.min(100, Math.max(28, p.taxContribution + taxDelta));
        p.homeEquity = Math.min(58, Math.max(8, p.homeEquity + (isTransit ? 0.95 : 0.55) + tuitionBonus * 0.5));
      } else {
        // Undeveloped
        p.homeEquity = Math.min(18, p.homeEquity + 0.15);
      }

      // Slight sprawl drag on downtown if suburban count is very high under highways
      if (p.zone === 'downtown' && !isTransit && suburbanCount > 11) {
        p.taxContribution = Math.max(20, p.taxContribution - 0.45);
      }
    }

    this.syncPolicyEffectsOnParcels();

    const milestone = HISTORICAL_MILESTONES.find((m) => m.year === this.year);
    if (milestone) {
      this.recentMilestone = milestone;
    }

    const snap = this.computeSnapshot();
    this.history.push(snap);
    return snap;
  }

  public computeSnapshot(): YearSnapshot {
    const yearsElapsed = this.year - START_YEAR;
    const progress = yearsElapsed / (END_YEAR - START_YEAR);

    const majorityParcels = this.parcels.filter(
      (p) => !p.isMinorityNeighborhood && (p.zone === 'suburban' || p.zone === 'downtown' || p.zone === 'commercial')
    );
    const minorityParcels = this.parcels.filter((p) => p.isMinorityNeighborhood);

    const avg = (arr: DistrictParcel[], fn: (p: DistrictParcel) => number): number =>
      arr.length === 0 ? 0 : arr.reduce((sum, p) => sum + fn(p), 0) / arr.length;

    const majorityEquity = Number(avg(majorityParcels, (p) => p.homeEquity).toFixed(1));
    const minorityEquity = Number(avg(minorityParcels, (p) => p.homeEquity).toFixed(1));
    const equityGapRatio = Number((majorityEquity / Math.max(1, minorityEquity)).toFixed(2));
    const equityGapDollars = Number(Math.max(0, majorityEquity - minorityEquity).toFixed(1));

    // College graduation rate (historical US baseline ~6% in 1945 -> rises with GI Bill tuition access)
    const prevSnap = this.history[this.history.length - 1];
    let collegeGradRate = 6.2;
    if (prevSnap && yearsElapsed > 0) {
      const tuitionStep = this.policies.tuitionAccess === 'broad' ? 0.88 : 0.34;
      const equityBoost = this.policies.housingCredit === 'equitable' ? 0.18 : -0.04;
      collegeGradRate = Math.min(42, Math.max(6, prevSnap.collegeGradRate + tuitionStep + equityBoost));
    }
    collegeGradRate = Number(collegeGradRate.toFixed(1));

    // Urban-core tax vitality (downtown + commercial + inner-ring weighted)
    const coreParcels = this.parcels.filter(
      (p) => p.zone === 'downtown' || p.zone === 'commercial' || p.isMinorityNeighborhood
    );
    const urbanCoreVitality = Math.round(
      Math.min(100, Math.max(10, avg(coreParcels, (p) => p.taxContribution)))
    );

    // Suburban sprawl index (0-100)
    const suburbanParcels = this.parcels.filter((p) => p.zone === 'suburban');
    const suburbanShare = suburbanParcels.length / this.parcels.length;
    const highwaySprawlBoost = this.policies.infrastructure === 'highway' ? 24 * progress : -6 * progress;
    const suburbanSprawl = Math.round(
      Math.min(100, Math.max(12, suburbanShare * 115 + highwaySprawlBoost + 8))
    );

    const transitRidership = Math.round(
      Math.min(
        100,
        Math.max(
          10,
          (this.policies.infrastructure === 'transit' ? 54 + progress * 34 : 42 - progress * 24) +
            (urbanCoreVitality - 50) * 0.25
        )
      )
    );

    return {
      year: this.year,
      majorityEquity,
      minorityEquity,
      equityGapRatio,
      equityGapDollars,
      collegeGradRate,
      urbanCoreVitality,
      suburbanSprawl,
      transitRidership,
    };
  }

  public getCurrentSnapshot(): YearSnapshot {
    return this.history[this.history.length - 1] ?? this.computeSnapshot();
  }

  public getPolicyAuditSummary(): PolicyAuditSummary {
    const finalSnap = this.getCurrentSnapshot();
    const startSnap = this.history[0] ?? finalSnap;

    // Composite policy outcome score (0-100): rewards closing the equity gap, high college grad rate, strong urban core vitality
    const equityScore = Math.max(0, Math.min(40, 44 - (finalSnap.equityGapRatio - 1) * 14));
    const coreScore = Math.min(35, finalSnap.urbanCoreVitality * 0.35);
    const eduScore = Math.min(25, (finalSnap.collegeGradRate / 36) * 25);
    const score = Math.round(equityScore + coreScore + eduScore);

    let grade = 'C';
    let headline = 'Uneven Postwar Expansion';
    if (score >= 82) {
      grade = 'A';
      headline = 'Inclusive Metropolitan Prosperity';
    } else if (score >= 68) {
      grade = 'B';
      headline = 'Balanced Growth with Remaining Gaps';
    } else if (score >= 52) {
      grade = 'C';
      headline = 'Suburban Boom, Fractured Urban Core';
    } else {
      grade = 'D';
      headline = 'Deepening Redlining & Urban Disinvestment';
    }

    const equityFinding =
      finalSnap.equityGapRatio <= 1.45
        ? `Equitable GI Bill lending narrowed the home-equity ratio to ${finalSnap.equityGapRatio.toFixed(2)}x ($${finalSnap.minorityEquity}k vs $${finalSnap.majorityEquity}k), enabling broad generational wealth.`
        : `Discriminatory credit rules widened the home-equity ratio to ${finalSnap.equityGapRatio.toFixed(2)}x ($${finalSnap.minorityEquity}k in inner-ring minority districts vs $${finalSnap.majorityEquity}k in majority suburbs).`;

    const infrastructureFinding =
      this.policies.infrastructure === 'transit'
        ? `Transit Priority preserved inner-ring communities and lifted Urban-Core Tax Vitality to ${finalSnap.urbanCoreVitality}/100 while moderating sprawl (${finalSnap.suburbanSprawl}/100).`
        : `Interstate Highway Priority fueled suburban sprawl (${finalSnap.suburbanSprawl}/100) while bisected inner-ring districts eroded Urban-Core Tax Vitality to ${finalSnap.urbanCoreVitality}/100.`;

    const educationFinding =
      this.policies.tuitionAccess === 'broad'
        ? `Broad GI Bill tuition access raised regional college graduation to ${finalSnap.collegeGradRate}%, lifting upward mobility across neighborhoods.`
        : `Restricted GI Bill tuition access held college graduation to ${finalSnap.collegeGradRate}%, limiting postwar wage and mobility gains.`;

    const historicalTakeaway =
      'Between 1945 and 1975, federal mortgage underwriting, GI Bill education benefits, and the 1956 Interstate Highway Act reshaped American cities—demonstrating how policy maps directly determine who accumulates generational wealth.';

    return {
      grade,
      headline,
      equityFinding,
      infrastructureFinding,
      educationFinding,
      historicalTakeaway,
      finalSnapshot: finalSnap,
      startSnapshot: startSnap,
      score,
    };
  }
}

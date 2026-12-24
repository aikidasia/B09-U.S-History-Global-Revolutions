export type OverlayMode = 'zoning' | 'redlining' | 'infrastructure' | 'wealth';

export type HousingCreditPolicy = 'equitable' | 'redlined';
export type TuitionPolicy = 'broad' | 'restricted';
export type InfrastructurePolicy = 'transit' | 'highway';

export type ZoneType =
  | 'downtown'
  | 'inner_ring'
  | 'suburban'
  | 'commercial'
  | 'undeveloped';

export type ZoningTool = 'inspect' | 'suburban' | 'commercial' | 'downtown';

export type HolcGrade = 'A' | 'B' | 'C' | 'D';

export interface PolicyState {
  housingCredit: HousingCreditPolicy;
  tuitionAccess: TuitionPolicy;
  infrastructure: InfrastructurePolicy;
}

export interface DistrictParcel {
  id: string;
  col: number;
  row: number;
  name: string;
  zone: ZoneType;
  baseZone: ZoneType;
  isMinorityNeighborhood: boolean;
  isCorridor: boolean;
  isBisectedByHighway: boolean;
  hasTransitStation: boolean;
  hasHighwayInterchange: boolean;
  holcGrade: HolcGrade;
  homeEquity: number; // in thousands of dollars ($k)
  population: number;
  taxContribution: number; // 0-100 scale
  developmentLevel: number; // 0 to 1
}

export interface YearSnapshot {
  year: number;
  majorityEquity: number; // $k average
  minorityEquity: number; // $k average
  equityGapRatio: number; // majority / minority
  equityGapDollars: number; // $k difference
  collegeGradRate: number; // %
  urbanCoreVitality: number; // 0-100
  suburbanSprawl: number; // 0-100
  transitRidership: number; // 0-100
}

export interface HistoricalMilestone {
  year: number;
  title: string;
  summary: string;
}

export interface PolicyAuditSummary {
  grade: string;
  headline: string;
  equityFinding: string;
  infrastructureFinding: string;
  educationFinding: string;
  historicalTakeaway: string;
  finalSnapshot: YearSnapshot;
  startSnapshot: YearSnapshot;
  score: number;
}

export type GameScreen = 'title' | 'playing' | 'gameover';

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    year: number;
    playing: boolean;
    overlay: OverlayMode;
    policies: PolicyState;
    metrics: YearSnapshot;
    selectedParcelId: string | null;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  stepYear(): void;
  reset(preset?: 'equitable_transit' | 'redlined_highway' | 'balanced'): void;
  setPolicy(partial: Partial<PolicyState>): void;
  setOverlay(mode: OverlayMode): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

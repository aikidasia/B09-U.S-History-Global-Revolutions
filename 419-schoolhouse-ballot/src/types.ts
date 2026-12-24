export type CountyId = 'cedar_bluff' | 'red_clay' | 'magnolia' | 'pine_ridge';

export type PillarType = 'school' | 'legal' | 'land';

export type PlaqueCondition = 0 | 1 | 2; // 0 = gleaming, 1 = tarnished, 2 = cracked

export type ScreenMode = 'title' | 'playing' | 'gameover';

export interface ActiveOrdinance {
  id: string;
  title: string;
  description: string;
  severity: number; // rollback penalty per year if unblocked
}

export interface CountyConfig {
  id: CountyId;
  name: string;
  regionTag: string;
  description: string;
  /** Normalized 0..1 coordinates on the 2048x1024 map clearing */
  mapX: number;
  mapY: number;
  initialLiteracy: number;
  initialVoterTurnout: number;
  initialDebt: number;
  initialEnforcement: number;
  initialVolunteers: number;
}

export interface CountyState {
  id: CountyId;
  name: string;
  regionTag: string;
  description: string;
  mapX: number;
  mapY: number;
  literacy: number;        // 0..100
  voterTurnout: number;    // 0..100
  debt: number;            // 0..100 (lower is better)
  enforcement: number;     // 0..100
  schoolLevel: number;     // 1..4
  courtLevel: number;      // 1..4
  creditLevel: number;     // 1..4
  volunteers: number;      // 0..4 community volunteer network tiers
  volunteersMobilizedThisYear: boolean;
  grantsThisYear: Record<PillarType, number>;
  activeOrdinance: ActiveOrdinance | null;
  panicAffected: boolean;
  lastYearDelta: {
    literacy: number;
    voterTurnout: number;
    debt: number;
    enforcement: number;
    rolledBack: boolean;
  };
}

export interface HistoricalEvent {
  year: number;
  eraLabel: string;
  title: string;
  amendmentBadge: string;
  summary: string;
  effectText: string;
  isPanic?: boolean;
  isWithdrawal?: boolean;
}

export interface TurnSummaryItem {
  countyId: CountyId;
  countyName: string;
  notes: string[];
  rolledBack: boolean;
}

export interface GameSnapshot {
  screen: ScreenMode;
  year: number;
  startYear: number;
  endYear: number;
  eraLabel: string;
  amendmentLabel: string;
  funds: number;
  nextYearAllocation: number;
  selectedCountyId: CountyId;
  counties: CountyState[];
  avgLiteracy: number;
  avgVoterTurnout: number;
  avgDebt: number;
  avgEnforcement: number;
  totalVolunteers: number;
  injunctionsWon: number;
  schoolsFunded: number;
  score: number;
  lives: number; // civic resilience index (0..3) for standard state contract
  panicActive: boolean;
  withdrawalActive: boolean;
  activeEvent: HistoricalEvent | null;
  lastTurnReport: TurnSummaryItem[];
  legacyGrade: string;
  legacySummary: string;
  victory: boolean;
  muted: boolean;
  elapsedSimSeconds: number;
  player: {
    countyId: CountyId;
    x: number;
    y: number;
  };
}

export interface FloatingFeedback {
  countyId: CountyId;
  text: string;
  tone: 'positive' | 'negative' | 'legal' | 'volunteer';
}

export interface GameHandle {
  state: GameSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  selectCounty(id: CountyId): void;
  fund(pillar: PillarType): boolean;
  fileInjunction(): boolean;
  mobilizeVolunteers(): boolean;
  advanceYear(): void;
  dismissEvent(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

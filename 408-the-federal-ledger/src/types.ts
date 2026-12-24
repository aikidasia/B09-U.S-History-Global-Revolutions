export type GameScreen = 'title' | 'playing' | 'resolution' | 'gameover';

export interface TreasuryMetrics {
  creditRating: number;      // 0 - 100
  silverReserves: number;    // $ millions (e.g. 12.0)
  agrarianSupport: number;   // 0 - 100
  frontierStability: number; // 0 - 100
}

export interface MetricDeltas {
  creditRating: number;
  silverReserves: number;
  agrarianSupport: number;
  frontierStability: number;
}

export type ChapterId = 1 | 2 | 3 | 4 | 5;

export interface PolicyValues {
  // Ch 1: Federal Assumption of State War Debts
  bondInterestRate: number;      // 3 - 8 (%)
  assumptionRatio: number;       // 0 - 100 (%)
  redemptionMode: 'par' | 'discount';

  // Ch 2: Capital-City Compromise
  capitalDeal: 'potomac' | 'philadelphia_rebate' | 'partisan_push';
  tempSeatClause: boolean;

  // Ch 3: Chartering the National Bank
  constructionMode: 'loose' | 'balanced' | 'strict';
  bankCapital: number;           // 2 - 10 ($M)

  // Ch 4: Revenue Tariffs & Excise Taxes
  customsTariff: number;         // 5 - 25 (%)
  whiskeyExcise: number;         // 0 - 30 (cents/gal)
  revenueCutters: boolean;

  // Ch 5: Whiskey Rebellion Crisis
  exciseRelief: number;          // 0 - 60 (%)
  militiaPosture: 'stand_down' | 'defensive_guard' | 'federal_march';
  grainSubsidy: number;          // 0 - 4 ($M)
}

export interface ChapterResolution {
  chapterId: ChapterId;
  passed: boolean;
  headline: string;
  narrative: string;
  historicalNote: string;
  deltas: MetricDeltas;
  bondAction: 'honor' | 'seal' | 'charter' | 'tariff' | 'crisis';
}

export interface EndSummary {
  victory: boolean;
  grade: 'S' | 'A' | 'B' | 'C' | 'F';
  title: string;
  tierLabel: string;
  subtitle: string;
  epilogue: string;
  lossReason?: string;
}

export interface GameStateSnapshot {
  screen: GameScreen;
  score: number;
  lives: number;
  chapter: ChapterId;
  year: number;
  stampsCollected: number;
  metrics: TreasuryMetrics;
  creditTier: string;
  victory: boolean | null;
  player: {
    x: number;
    y: number;
    creditRating: number;
    silverReserves: number;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  submitBill(): void;
  nextChapter(): void;
  restart(): void;
  setPolicy<K extends keyof PolicyValues>(key: K, value: PolicyValues[K]): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

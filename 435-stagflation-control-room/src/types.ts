export type ScreenState = 'title' | 'playing' | 'gameover';

export type CafeLevel = 0 | 1 | 2;

export interface QuarterRecord {
  quarterIndex: number;
  label: string;
  year: number;
  quarter: number;
  inflation: number;
  unemployment: number;
  miseryIndex: number;
  gasLines: number;
  oilPrice: number;
  sprLevel: number;
  oilDemand: number;
  fedRate: number;
  priceControls: boolean;
  cafeLevel: CafeLevel;
  sprActive: boolean;
  shockEvent: 'none' | 'embargo_1973' | 'shock_1979';
}

export interface PolicyState {
  fedRate: number;          // 4.0 to 20.0 (%)
  priceControls: boolean;   // Emergency retail price cap
  cafeLevel: CafeLevel;     // 0 = Off, 1 = Moderate, 2 = Strict
  sprActiveQuarters: number; // Remaining quarters of active SPR release (0..3)
}

export interface SimMetrics {
  quarterIndex: number;     // 0..39 (1973 Q1 .. 1982 Q4)
  inflation: number;        // %
  unemployment: number;     // %
  miseryIndex: number;      // inflation + unemployment
  gasLines: number;         // 0..100%
  oilPrice: number;         // $/barrel
  sprLevel: number;         // 0..100%
  oilDemand: number;        // 0.58..1.05 (1.00 = 100% baseline)
  pentUpInflation: number;  // hidden pressure accumulated while price controls are on
  highMiseryStreak: number; // consecutive quarters with misery >= 28
  highLinesStreak: number;  // consecutive quarters with gasLines >= 95
}

export interface ReportSummary {
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  title: string;
  failed: boolean;
  failureReason: string | null;
  avgMisery: number;
  peakInflation: number;
  peakUnemployment: number;
  peakGasLines: number;
  finalOilDemandPct: number;
  quartersCompleted: number;
  takeaways: string[];
  score: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    quarterIndex: number;
    quarterLabel: string;
    inflation: number;
    unemployment: number;
    miseryIndex: number;
    gasLines: number;
    oilPrice: number;
    sprLevel: number;
    oilDemand: number;
    fedRate: number;
    priceControls: boolean;
    cafeLevel: CafeLevel;
    autoPlay: boolean;
    player: {
      x: number;
      y: number;
      fedRate: number;
      priceControls: boolean;
      cafeLevel: CafeLevel;
    };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  nextQuarter(): void;
  setFedRate(rate: number): void;
  setPriceControls(enabled: boolean): void;
  setCafeLevel(level: CafeLevel): void;
  releaseSpr(): boolean;
  reset(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

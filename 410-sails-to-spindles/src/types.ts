export type EraPhaseId =
  | 'PRE_EMBARGO'
  | 'EMBARGO_1807'
  | 'NON_INTERCOURSE'
  | 'WAR_1812_BLOCKADE';

export type MerchantPolicy = 'hold' | 'run';

export interface MillSiteConfig {
  id: string;
  name: string;
  river: string;
  /** Normalized coordinates (0..1) on the 2048x1024 map image */
  nx: number;
  ny: number;
  buildCost: number;
  baseOutputBolts: number;
}

export interface MillSiteState extends MillSiteConfig {
  built: boolean;
  /** 1 = standard wheel (1x), 2 = larger wheel (2x), 3 = twin great wheel (4x) */
  wheelLevel: number;
  /** False = 25% production error rate; True = 0% production errors */
  guildTrained: boolean;
}

export interface PortSiteConfig {
  id: string;
  name: string;
  nx: number;
  ny: number;
  blockadeRadiusNorm: number;
}

export interface HistoryPoint {
  monthIndex: number;
  year: number;
  month: number;
  phase: EraPhaseId;
  shippingIncome: number;
  industryIncome: number;
  capital: number;
  industryBolts: number;
}

export interface PhaseComparisonStats {
  shippingLosses: number;
  shippingIncome: number;
  peakMillBolts: number;
  monthsElapsed: number;
}

export interface ActiveDispatch {
  id: string;
  tag: string;
  title: string;
  body: string;
  kind: 'historical' | 'sabotage' | 'drought';
  primaryLabel?: string;
  primaryCost?: number;
  secondaryLabel?: string;
}

export interface SimState {
  screen: 'title' | 'playing' | 'gameover';
  paused: boolean;
  speed: 1 | 2 | 3;
  /** 0 = Jan 1807, 96 = Jan 1815 (End of War / Treaty of Ghent) */
  monthIndex: number;
  year: number;
  month: number;
  phase: EraPhaseId;
  capital: number;
  monthlyNet: number;
  lastShippingIncome: number;
  lastShippingLoss: number;
  lastIndustryIncome: number;
  domesticBoltsPerMonth: number;
  totalShippingLosses: number;
  coastalDefense: number;
  merchantPolicy: MerchantPolicy;
  selectedMillId: string;
  mills: MillSiteState[];
  droughtMonthsLeft: number;
  droughtMitigated: boolean;
  sabotageMonthsLeft: number;
  activeDispatch: ActiveDispatch | null;
  embargoStats: PhaseComparisonStats;
  warStats: PhaseComparisonStats;
  history: HistoryPoint[];
  outcome: 'none' | 'victory_industrial' | 'victory_survived' | 'defeat_bankrupt';
  score: number;
  bestScore: number;
}

export interface GameHandle {
  state: {
    screen: string;
    score: number;
    lives: number;
    player: { capital: number; domesticBolts: number; coastalDefense: number; year: number; month: number };
    simState: SimState;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  restartGame(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

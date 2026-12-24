export type ScreenState = 'title' | 'playing' | 'gameover';

export type WaterFlowLevel = 0 | 1 | 2 | 3; // Low, Steady, Brisk, Max
export type WorkdayHours = 10 | 11 | 12 | 13;
export type WageTier = 0 | 1 | 2; // Low, Fair, High
export type HousingTier = 0 | 1 | 2; // Spartan, Decent, Warm

export type ModalCategory = 'petition' | 'turnout' | 'event' | 'inquiry';

export interface ModalChoice {
  id: string;
  label: string;
  effectSummary: string;
  tone: 'mediate' | 'neutral' | 'crackdown';
}

export interface ActiveModal {
  id: string;
  category: ModalCategory;
  tagText: string;
  title: string;
  body: string;
  choices: ModalChoice[];
}

export interface EndSummary {
  victory: boolean;
  verdictTitle: string;
  verdictBody: string;
  daysCompleted: number;
  clothBolts: number;
  quotaBolts: number;
  funds: number;
  unrest: number;
  avgWorkdayHours: number;
  petitionsMediated: number;
  crackdownsUsed: number;
  tenHourEnacted: boolean;
}

export interface SimSnapshot {
  screen: ScreenState;
  day: number;
  maxDays: number;
  hour: number; // 0..24
  inShift: boolean;
  paused: boolean;
  speedMultiplier: 1 | 2;
  funds: number;
  clothBolts: number;
  quotaBolts: number;
  clothPrice: number;
  dailyNetEstimate: number;
  dailyBoltsEstimate: number;
  unrest: number; // 0..100
  loomWear: number; // 0..100
  waterFlow: WaterFlowLevel;
  effectiveWaterFlow: number; // reduced during drought
  workdayHours: WorkdayHours;
  wageTier: WageTier;
  housingTier: HousingTier;
  strikeActive: boolean;
  strikeDaysLeft: number;
  rentStrikeActive: boolean;
  rentStrikeDaysLeft: number;
  droughtDaysLeft: number;
  frostDaysLeft: number;
  marketDaysLeft: number;
  marketPriceMult: number;
  activeModal: ActiveModal | null;
  endSummary: EndSummary | null;
  score: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    day: number;
    funds: number;
    clothBolts: number;
    unrest: number;
    loomWear: number;
    workdayHours: WorkdayHours;
    waterFlow: WaterFlowLevel;
    strikeActive: boolean;
    rentStrikeActive: boolean;
    modalOpen: boolean;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  reset(): void;
  chooseModalOption(index: number): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

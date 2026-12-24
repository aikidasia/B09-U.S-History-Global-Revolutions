export type ScreenState = 'title' | 'playing' | 'gameover';

export type LandReformPolicy = 'delay' | 'gradual' | 'accelerate';

export type AllocationKey = 'urbanGrain' | 'frontSupply' | 'railMaintenance';

export interface AllocationPlan {
  urbanGrain: number;
  frontSupply: number;
  railMaintenance: number;
}

export interface Gauges {
  legitimacy: number;     // 0-100: Provisional Gov't Legitimacy
  sovietSupport: number;  // 0-100: Soviet / Worker Support
  frontMorale: number;    // 0-100: WWI Eastern Front Morale
  breadSupply: number;    // 0-100: Petrograd Bread Supply
}

export interface RailLineState {
  id: string;
  name: string;
  from: string;
  to: string;
  integrity: number; // 0-100
  frozen: boolean;
  role: AllocationKey;
}

export interface MapNodeDef {
  id: string;
  name: string;
  shortName: string;
  nx: number; // normalized 0..1 inside map play area
  ny: number;
  iconKey: 'palace_icon' | 'factory_icon' | 'grain_icon' | 'front_icon' | 'locomotive';
  kind: 'district' | 'hub' | 'front' | 'hinterland';
  hasBreadQueue?: boolean;
  linkedAlloc?: AllocationKey;
  description: string;
}

export interface TelegramChoice {
  id: string;
  label: string;
  effectSummary: string;
  deltas: Partial<Gauges>;
  railIntegrityDelta?: number;
  triggerFuelStrike?: number; // turns
  offensiveActive?: boolean;
}

export interface TelegramEvent {
  turn: number;
  dateLabel: string;
  code: string;
  origin: string;
  urgency: string;
  title: string;
  body: string;
  choices: [TelegramChoice, TelegramChoice];
  autoFuelStrikeTurns?: number;
}

export interface TurnReport {
  turn: number;
  dateLabel: string;
  deltas: Gauges;
  militiaSeizedCars: number;
  fuelStrikeActive: boolean;
  fuelStrikeStarted: boolean;
  siegeTriggered: boolean;
  summary: string;
}

export interface EndingInfo {
  id: 'constituent_victory' | 'october_siege' | 'front_mutiny' | 'provisional_collapse';
  kicker: string;
  title: string;
  description: string;
  victory: boolean;
  score: number;
}

export interface GameStateSnapshot {
  screen: ScreenState;
  turn: number;
  maxTurns: number;
  dateLabel: string;
  score: number;
  lives: number;
  gauges: Gauges;
  lastDeltas: Gauges;
  allocation: AllocationPlan;
  maxRailCapacity: number;
  grainYieldPct: number;
  landReform: LandReformPolicy;
  fuelStrikeTurns: number;
  militiaAlert: boolean;
  siegePressure: number; // 0-100
  offensiveStrain: boolean;
  railLines: RailLineState[];
  currentTelegram: TelegramEvent;
  selectedChoiceId: string;
  selectedNodeId: string | null;
  lastReport: TurnReport | null;
  ending: EndingInfo | null;
  player: {
    role: string;
    selectedNodeId: string | null;
    turn: number;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  dispatchTurn(): void;
  startGame(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

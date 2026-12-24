export type ProvinceStatus = 'loyal' | 'contested' | 'warlord';
export type ScreenState = 'title' | 'playing' | 'gameover';
export type EditorialStance = 'bold' | 'moderate';

export interface Province {
  id: string;
  name: string;
  region: string;
  /** Normalized coordinates on the 2048x1024 ink-wash China map (0..1) */
  nx: number;
  ny: number;
  status: ProvinceStatus;
  hasPress: boolean;
  pressBold: boolean;
  hasUniversity: boolean;
  safePassageTurns: number;
  taxYield: number;
  flavor: string;
}

export interface RailLink {
  id: string;
  from: string;
  to: string;
  name: string;
  cost: number;
  built: boolean;
}

export interface StatDelta {
  taxAuthority?: number;
  literacy?: number;
  unity?: number;
  enthusiasm?: number;
  treasury?: number;
  fragmentationShift?: number;
  loyalProvinceId?: string;
  warlordProvinceId?: string;
}

export interface EventChoice {
  label: string;
  effectsText: string;
  delta: StatDelta;
  dispatch: string;
}

export interface HistoricalEvent {
  id: string;
  triggerTurn?: number;
  kicker: string;
  title: string;
  dateLabel: string;
  body: string;
  choices: EventChoice[];
}

export interface GameStateSnapshot {
  screen: ScreenState;
  turnIndex: number;
  totalTurns: number;
  dateLabel: string;
  taxAuthority: number;
  literacy: number;
  unity: number;
  enthusiasm: number;
  fragmentation: number;
  treasury: number;
  actionPoints: number;
  maxActionPoints: number;
  selectedProvinceId: string | null;
  activeEvent: HistoricalEvent | null;
  outcome: 'none' | 'victory' | 'defeat_tax' | 'defeat_warlord' | 'defeat_goals';
  score: number;
  lives: number;
  railsBuilt: number;
  pressesBuilt: number;
  debatesHeld: number;
  provinces: Province[];
  rails: RailLink[];
  lastDispatch: { title: string; body: string; isAlert: boolean } | null;
}

export interface MapEffectEvent {
  provinceId: string;
  text: string;
  color: string;
  kind: 'rail' | 'press' | 'permit' | 'debate' | 'raid' | 'assembly';
  railId?: string;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    turnIndex: number;
    dateLabel: string;
    taxAuthority: number;
    literacy: number;
    unity: number;
    enthusiasm: number;
    fragmentation: number;
    treasury: number;
    actionPoints: number;
    selectedProvinceId: string | null;
    outcome: string;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  selectProvince(id: string | null): void;
  endTurn(): void;
  startGame(): void;
  restartGame(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

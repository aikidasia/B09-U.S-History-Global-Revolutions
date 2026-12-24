export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

export type TaskKey = 'farming' | 'shelter' | 'diplomacy' | 'gold';

export type ScreenState = 'title' | 'playing' | 'gameover';

export interface LaborAllocation {
  farming: number;
  shelter: number;
  diplomacy: number;
  gold: number;
}

export interface ColonyMeters {
  food: number;
  water: number;
  shelter: number;
  health: number;
  diplomacy: number;
  profit: number;
}

export interface MeterDeltas {
  food: number;
  water: number;
  shelter: number;
  health: number;
  diplomacy: number;
  profit: number;
}

export interface HazardEvent {
  id: string;
  title: string;
  detail: string;
  severity: 'good' | 'warn' | 'crisis';
  inkBlots: number;
  sfx: 'chime' | 'wind' | 'inkblot' | 'alert' | 'coin' | 'hammer';
  visualEffect?: 'pest_swarm' | 'freeze' | 'trade_gift' | 'starving' | 'scout_return';
}

export interface TurnReport {
  monthIndex: number;
  monthLabel: string;
  season: Season;
  deltas: MeterDeltas;
  settlersLost: number;
  events: HazardEvent[];
  summaryText: string;
  severity: 'good' | 'normal' | 'warn' | 'crisis';
}

export interface ColonyState {
  screen: ScreenState;
  monthIndex: number; // 0..11 (12 months total)
  totalMonths: number;
  season: Season;
  monthLabel: string;
  settlers: number;
  initialSettlers: number;
  meters: ColonyMeters;
  labor: LaborAllocation;
  emergencyRationing: boolean;
  scoutingActive: boolean;
  inkBlotCount: number; // 0..8 progressive parchment stains
  starvingMonths: number;
  victory: boolean;
  score: number;
  lastReport: TurnReport | null;
  chronicle: string;
  chronicleSeverity: 'normal' | 'warn' | 'good';
}

export interface LifetimeRecord {
  bestScore: number;
  victories: number;
  runsPlayed: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    month: number;
    season: Season;
    settlers: number;
    meters: ColonyMeters;
    inkBlotCount: number;
    victory: boolean;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  advanceTurn(): void;
  setAllocation(task: TaskKey, count: number): void;
  toggleRationing(): void;
  toggleScouting(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

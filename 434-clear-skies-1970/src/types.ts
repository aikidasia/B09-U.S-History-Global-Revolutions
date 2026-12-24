export type ScreenState = 'title' | 'playing' | 'gameover';

export type NodeType = 'factory' | 'highway' | 'farmland' | 'treatment_pad' | 'town';

export type PolicyTool = 'catalytic' | 'wastewater' | 'ddt' | null;

export type FactoryStatus = 'polluting' | 'violating' | 'fined' | 'retrofitting' | 'clean' | 'shutdown';

export interface MapNodeConfig {
  id: string;
  name: string;
  type: NodeType;
  /** Normalized 0..1 coordinates on the 2048x1024 watershed map */
  nx: number;
  ny: number;
  description: string;
  airImpact: number;
  waterImpact: number;
  jobsWeight: number;
}

export interface MapNodeState extends MapNodeConfig {
  /** Factory-specific status */
  factoryStatus: FactoryStatus;
  /** Remaining quarters for retrofit completion or fine suppression */
  statusTimerQuarters: number;
  /** Upgrade level (0 = unaddressed, 1 = Phase I, 2 = Phase II for highways; 0/1 for farms & treatment pads) */
  level: number;
  maxLevel: number;
}

export interface CrisisSite {
  id: string;
  name: string;
  nx: number;
  ny: number;
}

export interface ActiveCrisis {
  site: CrisisSite;
  elapsedSec: number;
  severity: number;
}

export interface SimulationState {
  screen: ScreenState;
  won: boolean;
  endReason: string;
  airQuality: number;
  riverClarity: number;
  employment: number;
  budget: number; // in thousands ($K)
  quarterIndex: number; // 0 = Q1 1970 .. 23 = Q4 1975
  quarterProgress: number; // 0..1 within current quarter
  speed: 0 | 1 | 2;
  selectedTool: PolicyTool;
  nodes: MapNodeState[];
  activeCrisis: ActiveCrisis | null;
  crisesResolved: number;
  violationsHandled: number;
  standardsDeployed: number;
  score: number;
  bestScore: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    airQuality: number;
    riverClarity: number;
    employment: number;
    budget: number;
    quarter: string;
    activeCrisis: boolean;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startTerm(): void;
  selectTool(tool: PolicyTool): void;
  triggerCrisisNow(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

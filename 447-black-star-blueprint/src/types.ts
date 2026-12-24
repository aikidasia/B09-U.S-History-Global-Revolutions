export type NodeId = 'dam' | 'cocoa' | 'port' | 'school' | 'accra';

export type ScreenState = 'title' | 'playing' | 'gameover';

export interface RegionAction {
  id: string;
  label: string;
  cost: number; // £M (negative means yields funds, e.g. loan)
  effectSummary: string;
  canRun: (state: SimState) => { ok: boolean; reason?: string };
  apply: (state: SimState) => string; // returns short toast message
}

export interface RegionDefinition {
  id: NodeId;
  name: string;
  shortName: string;
  textureKey: string;
  frameSize: number;
  mapX: number; // normalized 0..1 on 2048x1024 map
  mapY: number;
  stageNames: [string, string, string];
  description: string;
  actions: RegionAction[];
}

export interface EventChoice {
  id: string;
  label: string;
  effectText: string;
  apply: (state: SimState) => string;
}

export interface GameEvent {
  id: string;
  kicker: string;
  title: string;
  description: string;
  condition?: (state: SimState) => boolean;
  choices: EventChoice[];
}

export interface SimState {
  screen: ScreenState;
  term: number; // 1..16
  maxTerms: number;
  treasury: number; // £M
  sovereignGrowth: number; // 0..100
  foreignDebt: number; // 0..100 (crisis at >= 100)
  voltaWater: number; // 20..100 %
  electricity: number; // computed MW
  cocoaPrice: number; // 55..145 global market index
  education: number; // 0..100 %
  teacherSupply: number; // 25..100 %
  alignment: number; // -50 (West) .. +50 (East), balanced in [-15, 15]
  summitsHosted: number;
  portBottleneck: boolean;
  energyEfficiencyBonus: number; // +MW multiplier
  stages: Record<NodeId, 0 | 1 | 2>; // 0=Stage1, 1=Stage2, 2=Stage3
  usedActionsThisTerm: string[];
  usedEventIds: string[];
  activeEvent: GameEvent | null;
  selectedNode: NodeId | null;
  outcome: 'none' | 'victory' | 'debt_crisis' | 'collapse' | 'incomplete';
  lastTermSummary: string;
  score: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    player: {
      term: number;
      treasury: number;
      sovereignGrowth: number;
      foreignDebt: number;
      selectedNode: NodeId | null;
    };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  selectNode(nodeId: NodeId | null): void;
  advanceTerm(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

export type GameScreen = 'title' | 'playing' | 'gameover';

export type MapNodeId =
  | 'washington'
  | 'antietam'
  | 'fort_monroe'
  | 'border_states'
  | 'new_york'
  | 'charleston'
  | 'london'
  | 'paris';

export type DispatchKind = 'parchment' | 'cable' | 'crisis';

export interface Meters {
  cabinet: number;        // 0..100 (0 => collapse loss)
  borderCoalition: number; // 0..100 (<35 => political fracture crisis)
  euroRisk: number;       // 0..100 (100 => European recognition loss)
  treasury: number;       // 0..100 (<25 => war bond crunch)
  usct: number;           // 0..200000
}

export interface MeterDelta {
  cabinet?: number;
  borderCoalition?: number;
  euroRisk?: number;
  treasury?: number;
  usct?: number;
}

export interface PolicyChoice {
  id: string;
  label: string;
  description: string;
  tags: string[];
  effects: MeterDelta;
  outcomeTitle: string;
  outcomeText: string;
  setsVictoryMomentum?: boolean;
  issuesEmancipation?: 'full' | 'narrow';
  enablesUsctGrowth?: number; // extra USCT per subsequent turn
  logSummary: string;
}

export interface DispatchItem {
  id: string;
  kind: DispatchKind;
  origin: MapNodeId;
  originLabel: string;
  sender: string;
  date: string;
  title: string;
  teaser: string;
  body: string;
  advisorNote: string;
  choices: PolicyChoice[];
}

export interface TurnDefinition {
  index: number;
  date: string;
  shortYear: string;
  phaseTitle: string;
  dispatches: DispatchItem[];
}

export interface HistoryEntry {
  date: string;
  title: string;
  summary: string;
}

export type OutcomeType = 'victory' | 'cabinet_collapse' | 'euro_recognition' | null;

export interface GameState {
  screen: GameScreen;
  turnIndex: number; // 0..9
  totalTurns: number;
  dateLabel: string;
  phaseTitle: string;
  meters: Meters;
  lastDelta: MeterDelta;
  victoryMomentum: boolean;
  emancipationIssued: boolean;
  emancipationTiming: 'none' | 'early' | 'post_antietam' | 'narrow';
  emancipationTurn: number | null;
  usctPerTurn: number;
  activeDispatches: DispatchItem[];
  resolvedIds: string[];
  inspectedDispatchId: string | null;
  crisisInjectedThisTurn: boolean;
  history: HistoryEntry[];
  outcome: OutcomeType;
  score: number;
  lives: number;
  paused: boolean;
  elapsed: number;
  player: {
    x: number;
    y: number;
    activeNode: MapNodeId;
  };
}

export interface GameHandle {
  state: GameState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  restart(): void;
  inspectDispatch(id: string | null): void;
  choosePolicy(dispatchId: string, choiceId: string): void;
  issueEarlyProclamation(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

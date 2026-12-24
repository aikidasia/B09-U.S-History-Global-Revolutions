export type ScreenState = 'title' | 'playing' | 'stage_clear' | 'victory' | 'gameover';

export type PortStatus = 'active' | 'pressured' | 'collapsed';

export type DispatchMode = 'standard' | 'cipher' | 'decoy';

export type RoadHazard = 'none' | 'weather' | 'patrol';

export type PortraitId = 0 | 1 | 2 | 3; // 0: Printer, 1: Daughter of Liberty, 2: Merchant, 3: Royal Governor

export interface PortConfig {
  id: string;
  name: string;
  colony: string;
  /** Normalized map coordinates [0..1] on the 2048x1024 colonial_seaboard texture */
  u: number;
  v: number;
  /** Label offset direction so adjacent port names never overlap */
  labelOffset: { x: number; y: number };
  /** Whether this port starts as a print-shop / core active hub */
  isHub?: boolean;
}

export interface PortState {
  id: string;
  name: string;
  colony: string;
  u: number;
  v: number;
  labelOffset: { x: number; y: number };
  isHub: boolean;
  boycott: number; // 0..100
  pressure: number; // 0..100
  status: PortStatus;
  blockadedTimer: number; // seconds remaining of governor countermeasure
  boostFlash: number; // visual flash timer
  activeNeighbors: number;
}

export interface RoadState {
  id: string;
  fromId: string;
  toId: string;
  hazard: RoadHazard;
  hazardTimer: number;
  patrolProgress: number; // 0..1 along road for patrol animation
  patrolDir: 1 | -1;
  syncGlow: number; // 0..1
}

export interface RiderState {
  id: number;
  fromId: string;
  toId: string;
  roadId: string;
  mode: DispatchMode;
  progress: number; // 0..1
  speed: number; // progress per second
  delayed: boolean;
  deadline: number; // seconds remaining before missed-deadline penalty
  maxDeadline: number;
  missedDeadline: boolean;
  interceptChecked: boolean;
}

export interface StageConfig {
  index: number;
  yearLabel: string;
  actName: string;
  threshold: number; // Coordinated boycott % needed to repeal
  pressureRate: number; // base customs pressure gain/sec
  decayRate: number; // isolated boycott decay/sec
  maxPatrols: number;
  maxWeather: number;
  eventInterval: number;
  introMessage: string;
  repealHeadline: string;
  repealSummary: string;
}

export interface FeedMessage {
  portrait: PortraitId;
  speaker: string;
  text: string;
  urgent?: boolean;
}

export interface SimSnapshot {
  screen: ScreenState;
  score: number;
  lives: number;
  stageIndex: number;
  stageName: string;
  yearLabel: string;
  boycottVolume: number;
  threshold: number;
  tradeSupport: number;
  ink: number;
  maxInk: number;
  activePorts: number;
  collapsedPorts: number;
  dispatchesCompleted: number;
  leaksTriggered: number;
  selectedPortId: string | null;
  dispatchMode: DispatchMode;
  player: {
    x: number;
    y: number;
    selectedPortId: string | null;
    ink: number;
  };
}

export interface GameHandle {
  state: SimSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  dispatch(fromId: string, toId: string, mode?: DispatchMode): boolean;
  setMode(mode: DispatchMode): void;
  nextStage(): void;
  restart(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

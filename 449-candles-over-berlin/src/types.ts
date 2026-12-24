export type GameScreen = 'title' | 'playing' | 'gameover';

export type CityId = 'warsaw' | 'budapest' | 'prague' | 'leipzig';
export type CheckpointId = 'bornholmer' | 'charlie' | 'oberbaum';
export type NodeId = CityId | CheckpointId;

export type ActionId =
  | 'coordinate_march'
  | 'spark_breakthrough'
  | 'reroute_marchers'
  | 'diplomatic_gesture';

export interface CityConfig {
  id: CityId;
  name: string;
  subtitle: string;
  x: number; // Virtual 1280x720 coordinates
  y: number;
  targets: NodeId[];
  initialPressure: number;
  hotkey: string;
}

export interface CheckpointConfig {
  id: CheckpointId;
  name: string;
  shortName: string;
  subtitle: string;
  x: number; // Virtual 1280x720 coordinates
  y: number;
  openThreshold: number; // Momentum % at which gate opens or readiness threshold
  hotkey: string;
}

export interface CityNodeState {
  id: CityId;
  name: string;
  subtitle: string;
  x: number;
  y: number;
  pressure: number; // 0..100
  demonstrators: number;
  stalled: boolean;
  stallTimer: number;
  cooldown: number;
  pulse: number;
}

export interface CheckpointState {
  id: CheckpointId;
  name: string;
  shortName: string;
  subtitle: string;
  x: number;
  y: number;
  queue: number; // 0..100
  peacefulProgress: number; // 0..100
  frozen: boolean;
  freezeTimer: number;
  opened: boolean;
  cooldown: number;
  pulse: number;
}

export interface MarchPacket {
  id: number;
  from: NodeId;
  to: NodeId;
  progress: number; // 0..1
  speed: number;
  strength: number;
  isBreakthrough: boolean;
}

export interface TickerItem {
  tag: string;
  text: string;
  urgent: boolean;
}

export interface SimFeedbackEvent {
  type: 'march' | 'breakthrough' | 'reroute' | 'diplomacy' | 'freeze' | 'stall' | 'gate_open' | 'win' | 'loss';
  nodeId?: NodeId;
  label?: string;
  color?: string;
}

export interface GameSnapshot {
  screen: GameScreen;
  won: boolean;
  lossReason: string;
  elapsed: number;
  dayProgress: number; // 0..60 (Sep 10 to Nov 9, 1989)
  dateLabel: string;
  phaseLabel: string;
  momentum: number; // 0..100
  tension: number; // 0..100
  diplomacy: number; // 0..100
  score: number; // Peaceful demonstrators mobilized
  lives: number; // Remaining tension buffer / 100 - tension rounded
  gatesOpened: number;
  deescalations: number;
  selectedNode: NodeId;
  cities: Record<CityId, CityNodeState>;
  checkpoints: Record<CheckpointId, CheckpointState>;
  marches: MarchPacket[];
  ticker: TickerItem;
  player: {
    selectedNode: NodeId;
    diplomacy: number;
  };
}

export interface GameHandle {
  state: GameSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  restartGame(): void;
  selectNode(id: NodeId): void;
  triggerAction(action: ActionId): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

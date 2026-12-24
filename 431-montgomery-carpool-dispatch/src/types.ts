export type ScreenState = 'title' | 'playing' | 'victory' | 'gameover';

export type NodeKind = 'church' | 'workplace' | 'junction';

export interface MapNode {
  id: string;
  name: string;
  shortName: string;
  kind: NodeKind;
  x: number;
  y: number;
}

export interface RoadEdge {
  id: string;
  from: string;
  to: string;
  kind: 'main' | 'backroad';
  length: number;
}

export interface ChurchState {
  nodeId: string;
  waitingRiders: number;
  maxQueue: number;
  demandRate: number;
  pulseTimer: number;
}

export interface RouteState {
  id: string;
  churchId: string;
  workplaceId: string;
  useBackroads: boolean;
  color: number;
  pathNodes: string[];
  wagonIds: string[];
}

export type WagonStatus = 'to_workplace' | 'to_church' | 'broken' | 'delayed';

export interface WagonState {
  id: string;
  routeId: string;
  spriteKey: 'wagon_base' | 'wagon_ochre' | 'wagon_burgundy';
  status: WagonStatus;
  passengers: number;
  capacity: number;
  /** Index into current directional path nodes */
  segmentIndex: number;
  /** 0..1 along current segment */
  segmentT: number;
  x: number;
  y: number;
  angle: number;
  delayTimer: number;
  breakdownTimer: number;
  ridersWalked: boolean;
}

export interface MechanicVanState {
  active: boolean;
  targetWagonId: string | null;
  x: number;
  y: number;
  angle: number;
  homeX: number;
  homeY: number;
  returning: boolean;
  repairProgress: number;
}

export interface CheckpointState {
  id: string;
  edgeId: string;
  x: number;
  y: number;
  timeLeft: number;
  finesIssued: number;
}

export interface WalkingGroup {
  id: string;
  x: number;
  y: number;
  targetNodeId: string;
  targetX: number;
  targetY: number;
  count: number;
}

export interface FloatingCallout {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
}

export interface ActivePressureEvent {
  id: string;
  title: string;
  description: string;
  timeLeft: number;
  demandMultiplier: number;
  costMultiplier: number;
  breakdownMultiplier: number;
}

export interface SimSnapshot {
  screen: ScreenState;
  day: number;
  maxDays: number;
  dateLabel: string;
  coverage: number;
  momentum: number;
  fuel: number;
  tires: number;
  cash: number;
  score: number;
  totalRidersServed: number;
  avgCoverage: number;
  fleetCount: number;
  maxFleet: number;
  paused: boolean;
  speedMultiplier: number;
  rallyCooldown: number;
  supplyCooldown: number;
  mechanicBusy: boolean;
  brokenCount: number;
  checkpointCount: number;
  activeEvent: ActivePressureEvent | null;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    day: number;
    coverage: number;
    momentum: number;
    fuel: number;
    tires: number;
    cash: number;
    fleetCount: number;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  restart(): void;
  triggerRally(): boolean;
  triggerSupply(): boolean;
  deployMechanic(): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

export type GameScreen = 'title' | 'playing' | 'gameover' | 'victory';
export type ToolMode = 'dispatch' | 'tent' | 'liaison';
export type RegionSide = 'west' | 'east';
export type CrossingId = 'north_customs' | 'south_customs';
export type JunctionId = 'west_jct' | 'east_jct';
export type StationId = 'westgate' | 'bracken' | 'oakhaven' | 'valenford' | 'kestrel' | 'marlow';

export interface Vec2 {
  x: number;
  y: number;
}

export interface StationConfig {
  id: StationId;
  name: string;
  side: RegionSide;
  x: number;
  y: number;
  targetStationId: StationId;
}

export interface JunctionConfig {
  id: JunctionId;
  name: string;
  side: RegionSide;
  x: number;
  y: number;
}

export interface CustomsConfig {
  id: CrossingId;
  name: string;
  x: number;
  y: number;
}

export interface StationState {
  id: StationId;
  name: string;
  side: RegionSide;
  x: number;
  y: number;
  passengers: number;
  maxCapacity: number;
  tentTimer: number; // > 0 when a Support Tent is pitched
  dispatchedRecently: number;
}

export interface JunctionState {
  id: JunctionId;
  name: string;
  side: RegionSide;
  x: number;
  y: number;
  route: CrossingId;
}

export interface CustomsState {
  id: CrossingId;
  name: string;
  x: number;
  y: number;
  delayTimer: number; // > 0 during Customs Inspection Bottleneck
  liaisonTimer: number; // > 0 when Liaison Team is stationed here
  queueCount: number;
}

export interface HeadworksState {
  x: number;
  y: number;
  westRatio: number; // 0.30 to 0.70 (eastRatio = 1 - westRatio)
  inflowRate: number; // 1.0 normal, ~0.58 during drought
  droughtTimer: number;
  disputeSide: RegionSide | null;
  disputeTimer: number;
  liaisonTimer: number;
  westWater: number; // 0..100
  eastWater: number; // 0..100
}

export interface TrainEntity {
  id: number;
  originId: StationId;
  destId: StationId;
  side: RegionSide;
  crossingId: CrossingId;
  waypoints: Vec2[];
  segmentLengths: number[];
  totalLength: number;
  distance: number;
  crossingDistance: number;
  state: 'enroute_to_border' | 'inspecting' | 'enroute_to_dest';
  inspectRemaining: number;
  passengers: number;
  x: number;
  y: number;
  angle: number;
}

export interface BulletinState {
  tag: string;
  text: string;
  tone: 'info' | 'warn' | 'good';
  timer: number;
}

export interface FloatingNote {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
  age: number;
}

export interface SimEventCallbacks {
  onSfx?: (
    name: 'whistle' | 'click' | 'switch' | 'sluice' | 'treaty' | 'alert' | 'deploy' | 'arrival'
  ) => void;
  onFloat?: (x: number, y: number, text: string, color: string) => void;
  onShiftEnd?: (victory: boolean) => void;
}

export interface SaveRecord {
  bestScore: number;
  shiftsCompleted: number;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    day: number;
    stability: number;
    passengersCleared: number;
    availableTrains: number;
    westWater: number;
    eastWater: number;
    player: {
      tool: ToolMode;
      goodwill: number;
    };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  dispatchStation(id: StationId): boolean;
  toggleJunction(id: JunctionId): void;
  shiftSluice(deltaWest: number): void;
  enactTreaty(kind: 'schedule' | 'canal'): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

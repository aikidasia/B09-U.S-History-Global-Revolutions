export type ScreenMode = 'title' | 'playing' | 'gameover';

export type DepotId = 'lancaster' | 'reading' | 'york';
export type RouteMode = 'direct' | 'detour';
export type RationsMode = 'half' | 'standard' | 'boost';

export interface Vec2 {
  x: number;
  y: number;
}

export interface DepotConfig {
  id: DepotId;
  name: string;
  shortName: string;
  cargoLabel: string;
  pos: Vec2;
  directWaypoints: Vec2[];
  detourWaypoints: Vec2[];
  togglePos: Vec2;
  cooldownSec: number;
  rewards: {
    rations: number;
    morale: number;
    sanitation: number;
    drill: number;
  };
}

export interface WagonEntity {
  id: number;
  depotId: DepotId;
  routeMode: RouteMode;
  x: number;
  y: number;
  angle: number;
  speed: number;
  waypoints: Vec2[];
  waypointIndex: number;
  customDetour: boolean;
  cargoLabel: string;
}

export interface PatrolConfig {
  id: string;
  name: string;
  waypoints: Vec2[];
  speed: number;
  detectRadius: number;
}

export interface PatrolEntity {
  id: string;
  name: string;
  x: number;
  y: number;
  angle: number;
  speed: number;
  detectRadius: number;
  waypoints: Vec2[];
  waypointIndex: number;
}

export interface EnvoyShipEntity {
  id: number;
  x: number;
  y: number;
  progress: number; // 0 to 1
  startPos: Vec2;
  endPos: Vec2;
  expectedGain: number;
}

export interface DuelEvent {
  id: number;
  x: number;
  y: number;
  timer: number;
}

export interface GameStateSnapshot {
  screen: ScreenMode;
  victory: boolean;
  endReason: string;
  paused: boolean;
  score: number;
  lives: number;
  day: number;
  maxDays: number;
  dateLabel: string;
  troops: number;
  morale: number;
  rations: number;
  sanitation: number;
  drill: number;
  fatigue: number;
  alliance: number;
  rationsMode: RationsMode;
  drillActive: boolean;
  disciplineBreakdown: boolean;
  grumbling: boolean;
  selectedWagonId: number | null;
  depotRoutes: Record<DepotId, RouteMode>;
  depotCooldowns: Record<DepotId, number>;
  sanitationCooldown: number;
  envoyCooldown: number;
  convoysDelivered: number;
  convoysIntercepted: number;
  envoysCompleted: number;
  player: { x: number; y: number; wagons: number };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  restart(): void;
  dispatchDepot(id: DepotId): boolean;
  toggleDepotRoute(id: DepotId): void;
  cycleRations(): void;
  orderSanitation(): boolean;
  toggleDrill(): void;
  sendEnvoy(): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

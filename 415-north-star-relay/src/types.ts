export type ScreenState = 'title' | 'playing' | 'gameover';
export type PhaseState = 'dusk' | 'night' | 'dawn';

export type StationType = 'safehouse' | 'church' | 'ferry' | 'sanctuary';
export type LanternSignal = 'amber' | 'blue' | 'red';
export type LaundrySignal = 'quilt_safe' | 'coat_warn';
export type FerryWindow = 'early' | 'late';

export interface WaystationDef {
  id: string;
  name: string;
  type: StationType;
  nx: number; // Normalized map X in [0, 1]
  ny: number; // Normalized map Y in [0, 1]
  capacity: number;
  hasLaundry?: boolean;
  hasBookDrop?: boolean;
  hasBackupShelter?: boolean;
  defaultFerryWindow?: FerryWindow;
  lore: string;
}

export interface WaystationState {
  id: string;
  lantern: LanternSignal;
  laundry: LaundrySignal;
  ferryWindow: FerryWindow;
  flooded: boolean;
  bookDropAvailable: boolean;
  backupShelterActive: boolean;
  backupShelterUsed: boolean;
  extraCapacity: number;
}

export interface RouteEdge {
  id: string;
  from: string;
  to: string;
  bidirectional?: boolean;
  isRiverCrossing?: boolean;
}

export interface PatrolDef {
  id: string;
  edgeId: string;
  window: FerryWindow | 'all';
  label: string;
}

export interface ActivePatrol extends PatrolDef {
  distracted: boolean;
  sweepPhase: number; // 0..1 animation progress
}

export interface TravelerGroup {
  id: string;
  name: string;
  size: number;
  currentNodeId: string;
  plannedTargetId: string | null;
  stamina: number;
  maxStamina: number;
  status: 'waiting' | 'moving' | 'sanctuary' | 'sheltered';
  // Runtime night movement
  moveFromId: string | null;
  moveToId: string | null;
  moveEdgeId: string | null;
  moveProgress: number; // 0..1
  moveSpeed: number;
  inFog: boolean;
  retreating: boolean;
  encounteredPatrol: boolean;
  stealthBonus: boolean;
  departureWindow: FerryWindow;
}

export interface NightScenario {
  night: number;
  title: string;
  forecast: string;
  decoysGranted: number;
  patrols: PatrolDef[];
  fogEdgeIds: string[];
  floodedStationIds: string[];
  arrivals: Array<{
    id: string;
    name: string;
    size: number;
    stationId: string;
    stamina: number;
  }>;
}

export interface DawnEventLog {
  kind: 'sanctuary' | 'patrol' | 'supply' | 'fog' | 'shelter' | 'info';
  text: string;
}

export interface FloatingCallout {
  id: number;
  nx: number;
  ny: number;
  text: string;
  color: string;
  createdAt: number;
}

export interface BestRecord {
  bestScore: number;
  bestNights: number;
  victories: number;
}

export interface GameStateSnapshot {
  screen: ScreenState;
  phase: PhaseState;
  night: number;
  maxNights: number;
  score: number;
  lives: number; // Maps to Secrecy / 20 for contract compatibility
  secrecy: number; // 0..100
  supplies: number;
  decoysRemaining: number;
  sanctuaryCount: number;
  totalTravelers: number;
  selectedStationId: string | null;
  victory: boolean;
  endReason: string;
  nightElapsed: number;
  nightDuration: number;
  fastPace: boolean;
  player: { x: number; y: number };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  selectStation(stationId: string | null): void;
  beginNightWatch(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

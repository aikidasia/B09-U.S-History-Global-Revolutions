export type CityId = 'paris' | 'berlin' | 'vienna' | 'budapest' | 'milan';

export type ScreenState = 'title' | 'playing' | 'charter' | 'gameover';

export type WireStatus = 'intact' | 'cut' | 'repairing' | 'jammed';

export interface CityConfig {
  id: CityId;
  name: string;
  subtitle: string;
  u: number; // Normalized X [0..1] on europe_map.png
  v: number; // Normalized Y [0..1] on europe_map.png
  keyHint: string;
  initialLiberals: number;
  initialArtisans: number;
  initialNationalists: number;
}

export interface CityState {
  id: CityId;
  name: string;
  subtitle: string;
  u: number;
  v: number;
  signal: number;           // 0..100; <35 dim gray static hum, 0 connection failure
  momentum: number;         // 0..100; builds toward charter readiness
  charterProgress: number;  // 0..100; at 100 charter negotiation is ready
  charterRatified: boolean;
  liberals: number;         // 0..100
  artisans: number;         // 0..100
  nationalists: number;     // 0..100
  isFading: boolean;
  isOffline: boolean;
  offlineAlertCooldown: number;
  dispatchFlash: number;    // 0..1 visual glow timer
}

export interface WireConfig {
  id: string;
  from: CityId;
  to: CityId;
  name: string;
}

export interface WireState {
  id: string;
  from: CityId;
  to: CityId;
  name: string;
  status: WireStatus;
  repairProgress: number; // 0..1 when repairing
  sparkTimer: number;     // visual spark cadence
  jamTimer: number;       // visual interference wave phase
}

export interface PulseEntity {
  id: number;
  wireId: string;
  from: CityId;
  to: CityId;
  t: number; // 0..1 along wire
  speed: number;
  kind: 'dispatch' | 'ambient' | 'jammed';
}

export interface CourierEntity {
  id: number;
  wireId: string;
  from: CityId;
  to: CityId;
  t: number; // 0..1 along cut wire
  speed: number;
}

export interface StormEntity {
  id: number;
  u: number;
  v: number;
  vx: number;
  vy: number;
  radiusU: number; // normalized radius on map
  life: number;
  maxLife: number;
  rotation: number;
}

export interface CharterChoice {
  label: string;
  tag: string;
  description: string;
  bandwidthCost: number;
  unityDelta: number;
  threatDelta: number;
  signalDelta: number;
  ratifies: boolean;
  tickerLine: string;
}

export interface CharterDilemma {
  id: string;
  cityId: CityId;
  kicker: string;
  title: string;
  body: string;
  endsSerfdom?: boolean;
  choices: CharterChoice[];
}

export interface SimEvent {
  type:
    | 'telegraph'
    | 'spark_snap'
    | 'static_hum'
    | 'connection_rip'
    | 'charter_ready'
    | 'charter_signed'
    | 'serfdom_ended'
    | 'courier_sent'
    | 'jam_cleared'
    | 'wire_repaired'
    | 'storm_spawned'
    | 'gameover';
  cityId?: CityId;
  wireId?: string;
  message?: string;
}

export interface SelectionTarget {
  kind: 'city' | 'wire';
  id: string;
}

export interface GameStateSummary {
  screen: ScreenState;
  score: number;
  lives: number;
  unity: number;
  threat: number;
  bandwidth: number;
  monthIndex: number;
  monthLabel: string;
  chartersRatified: number;
  serfdomAbolished: boolean;
  victory: boolean;
  paused: boolean;
  stormActive: boolean;
  alertMessage: string | null;
  activeCharterId: string | null;
  player: {
    selectedKind: string | null;
    selectedId: string | null;
  };
}

export interface GameHandle {
  state: GameStateSummary;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startNewRun(): void;
  dispatchCity(cityId: CityId): boolean;
  repairWire(wireId: string): boolean;
  sendCourier(wireId: string): boolean;
  clearJam(wireId: string): boolean;
  chooseCharter(index: number): boolean;
  triggerTestHazard(kind: 'cut' | 'jam' | 'storm' | 'fade'): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

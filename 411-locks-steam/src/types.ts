export type ToolId =
  | 'canal'
  | 'lock'
  | 'steamboat'
  | 'warehouse'
  | 'telegraph'
  | 'rail'
  | 'inspect';

export type Season = 'Spring' | 'Summer' | 'Fall' | 'Winter';

export type TerrainType = 'land' | 'lake' | 'river';

export type TransportMode = 'wagon' | 'canal' | 'steamboat' | 'rail';

export interface GridTile {
  col: number;
  row: number;
  terrain: TerrainType;
  elevation: 0 | 1 | 2 | 3; // 3 = 570ft, 2 = 420ft, 1 = 220ft, 0 = 0ft
  isStepBorder: boolean;    // True on escarpment columns where elevation drops from west neighbor
  hasTurnpike: boolean;
  hasCanal: boolean;
  hasLock: boolean;
  lockDamaged: boolean;
  lockGateOpen: number;     // 0 = closed, 1 = open (animated)
  hasRail: boolean;
  hubId: string | null;
}

export interface HubCity {
  id: string;
  name: string;
  col: number;
  row: number;
  elevation: 0 | 1 | 2 | 3;
  role: 'grain' | 'inland' | 'atlantic';
  tier: 1 | 2 | 3;
  population: number;
  grainDelivered: number;
  warehouses: number;
  telegraphEast: boolean;   // Connected via telegraph to next hub east
  bestCostToNY: number;
  bestDaysToNY: number;
}

export interface RouteStep {
  col: number;
  row: number;
  mode: TransportMode;
}

export interface FreightVehicle {
  id: number;
  mode: TransportMode;
  originHubId: string;
  path: RouteStep[];
  stepIndex: number;
  progress: number;         // 0..1 along current segment
  lockWaitTimer: number;    // Seconds paused while lock gate cycles
  cargoTons: number;
  ratePerTon: number;
  x: number;
  y: number;
  angle: number;
  frozen: boolean;
}

export interface TelegraphLink {
  fromHubId: string;
  toHubId: string;
  zapTimer: number;
  zapProgress: number; // 0..1 traveling pulse
}

export interface FloatingPop {
  id: number;
  col: number;
  row: number;
  text: string;
  color: string;
  age: number;
  duration: number;
}

export interface GameSnapshot {
  screen: 'title' | 'playing' | 'gameover' | 'victory';
  treasury: number;
  score: number;
  year: number;
  season: Season;
  seasonProgress: number;
  activeRatePerTon: number;
  activeTransitDays: number;
  dominantMode: TransportMode;
  grainDelivered: number;
  stockpile: number;
  stockpileCap: number;
  boomedHubs: number;
  lakeSteamboats: number;
  riverSteamboats: number;
  railUnlocked: boolean;
  telegraphCount: number;
  damagedLock: { col: number; row: number } | null;
  paused: boolean;
  speed: 1 | 2;
  sandboxMode: boolean;
}

export interface GameHandle {
  state: GameSnapshot & {
    lives: number;
    player: { tool: ToolId; treasury: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  selectTool(tool: ToolId): void;
  clickTile(col: number, row: number): boolean;
  repairDamagedLock(): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

export type PracticeType =
  | 'bare'
  | 'contour'
  | 'strip'
  | 'grass'
  | 'trees'
  | 'hardpan';

export type ToolId = 'contour' | 'strip' | 'grass' | 'trees' | 'mulch';

export type WeatherEventType = 'clear' | 'blizzard' | 'locust' | 'flood';

export type WindDir = 'W' | 'NW' | 'SW' | 'N' | 'E';

export interface Resources {
  hours: number;
  tractor: number;
  seeds: number;
  stalks: number;
}

export interface TileData {
  col: number;
  row: number;
  practice: PracticeType;
  topsoil: number; // 0..100
  moisture: number; // 0..100
  mulchTimer: number; // seconds remaining of emergency stubble mulch
  windExposure: number; // 0.15..1.0 (lower = sheltered by upwind trees)
  shelterLevel: number; // 0..3 (0 = unsheltered, 3 = directly behind trees)
  erodingRate: number; // current topsoil loss/sec for visual feedback
  locustFlash: number; // visual flash timer when nibbled
  floodFlash: number; // visual flash timer when flooded
}

export interface HazardEvent {
  type: Exclude<WeatherEventType, 'clear'>;
  startAt: number; // seconds into season
  duration: number; // seconds
  headline: string;
  detail: string;
}

export interface SeasonDef {
  index: number; // 1..5
  name: string;
  subtitle: string;
  duration: number; // seconds
  windDir: WindDir;
  baseWindMph: number;
  droughtFactor: number; // multiplier on moisture evaporation
  hazards: HazardEvent[];
  allotment: Resources;
}

export interface ToolDef {
  id: ToolId;
  key: string;
  name: string;
  shortDesc: string;
  cost: Partial<Resources>;
}

export interface TradeOffer {
  id: string;
  title: string;
  detail: string;
  give: Partial<Resources>;
  receive: Partial<Resources>;
}

export interface SimEventMap {
  stateChanged: () => void;
  tileWorked: (col: number, row: number, tool: ToolId) => void;
  toast: (heading: string, body: string, tone?: 'normal' | 'hazard' | 'good') => void;
  hazardStarted: (type: Exclude<WeatherEventType, 'clear'>) => void;
  seasonChanged: (seasonIndex: number) => void;
  gameEnded: (won: boolean) => void;
  floatingText: (col: number, row: number, text: string, color: string) => void;
}

export interface GameStateSnapshot {
  screen: 'title' | 'playing' | 'gameover';
  won: boolean;
  score: number;
  season: number;
  seasonName: string;
  seasonProgress: number;
  avgFertility: number;
  hardpanCount: number;
  shelterbeltCount: number;
  weather: WeatherEventType;
  windDir: WindDir;
  windMph: number;
  paused: boolean;
  speed: 1 | 2;
  selectedTool: ToolId;
  resources: Resources;
  player: { col: number; row: number };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  restart(): void;
  selectTool(tool: ToolId): void;
  applyTool(col: number, row: number, tool?: ToolId): boolean;
  executeTrade(tradeId: string): boolean;
  toggleExchange(open?: boolean): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

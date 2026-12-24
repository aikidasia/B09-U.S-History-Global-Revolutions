export type LineId = 'cp' | 'up';

export type ToolId = 'auto' | 'dynamite' | 'shovel' | 'snowshed' | 'gauge';

export type ScreenMode = 'title' | 'playing' | 'paused' | 'victory' | 'gameover';

export interface Vec2 {
  x: number;
  y: number;
}

export interface TrackSegment {
  id: string;
  line: LineId;
  index: number; // 0..9
  start: Vec2;
  end: Vec2;
  mid: Vec2;
  angle: number;
  length: number;
  isMountain: boolean;
  built: boolean;
  buildProgress: number; // 0..1
  hasGranite: boolean;
  blastingTimer: number; // >0 while dynamite fuse is burning
  hasSnow: boolean;
  shovelingTimer: number; // >0 while clearing snow
  hasSnowshed: boolean;
  badGauge: boolean;
  stationName?: string;
}

export interface TrainEntity {
  id: number;
  line: LineId;
  progress: number; // segment index float 0..builtCount
  speed: number; // segments per second
  state: 'running' | 'holding' | 'stalled' | 'returning';
  stallTimer: number;
  delivered: boolean;
  x: number;
  y: number;
  angle: number;
}

export interface BonusEvent {
  id: number;
  line: LineId;
  segmentIndex: number;
  title: string;
  stationName: string;
  timeRemaining: number;
  maxTime: number;
  completed: boolean;
}

export interface TimeZoneDial {
  id: 'pacific' | 'mountain' | 'central' | 'eastern';
  label: string;
  city: string;
  currentMinutes: number; // minutes from midnight (e.g., 523 = 8:43)
  targetMinutes: number; // exact hour (540=9:00, 600=10:00, 660=11:00, 720=12:00)
  locked: boolean;
}

export interface SavedRecords {
  bestScore: number;
  fastestWinSec: number | null;
  victories: number;
}

export interface GameStateSnapshot {
  screen: ScreenMode;
  score: number;
  lives: number;
  morale: number;
  elapsedSec: number;
  cpBuilt: number;
  upBuilt: number;
  totalSegmentsPerLine: number;
  cpSupply: number;
  upSupply: number;
  dynamite: number;
  timber: number;
  activeTool: ToolId;
  cpSwitchOpen: boolean;
  upSwitchOpen: boolean;
  unifiedZones: number;
  allZonesUnified: boolean;
  dialsOpen: boolean;
  blizzardActive: boolean;
  activeTrains: number;
  activeBonus: string | null;
  player: {
    x: number;
    y: number;
    tool: ToolId;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  restart(): void;
  dispatchTrain(line: LineId): boolean;
  openDials(open: boolean): void;
  alignAllDials(): void;
  selectTool(tool: ToolId): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

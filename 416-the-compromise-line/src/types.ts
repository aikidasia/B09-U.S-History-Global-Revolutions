export type ScreenState = 'title' | 'playing' | 'gameover';

export type RegionStatus =
  | 'free'
  | 'slave'
  | 'popular'       // Popular Sovereignty / Contested (#C88A36)
  | 'unorganized'   // Federal / Unorganized territory
  | 'foreign'       // Spanish / Mexican / British prior to acquisition
  | 'rep_1860'      // 1860 Republican North
  | 'sdem_1860'     // 1860 Southern Democrat South
  | 'cu_1860'       // 1860 Constitutional Union Border
  | 'ndem_1860';    // 1860 Northern Democrat pocket

export type LineStatus = 'none' | 'active' | 'extended' | 'repealed' | 'struck_down';

export interface MapRegionDef {
  id: string;
  name: string;
  shortLabel: string;
  /** Normalized polygon vertices [x, y] within [0..1, 0..1] map box */
  points: [number, number][];
  /** Normalized label anchor [x, y] */
  labelPos: [number, number];
  /** Initial 1819 status */
  initialStatus: RegionStatus;
  /** Brief atlas note shown on hover/tap */
  defaultNote: string;
  /** Optional smaller font for compact regions */
  smallLabel?: boolean;
}

export interface BlocPosition {
  bloc: string;
  color: 'free' | 'slave' | 'contested' | 'neutral';
  stance: string;
}

export interface VoteTally {
  yeaNorth: number;
  nayNorth: number;
  yeaSouth: number;
  naySouth: number;
  passed: boolean;
}

export interface CrisisOption {
  id: string;
  label: string;
  isHistorical: boolean;
  summary: string;
  tag: string;
  /** Resulting Senate seats after this vote (includes baseline admissions for the era) */
  freeSeats: number;
  slaveSeats: number;
  tensionDelta: number;
  unityDelta: number;
  lineStatus: LineStatus;
  partyLabel: string;
  /** Map region status overrides applied upon choosing this option */
  regionUpdates: Record<string, RegionStatus>;
  /** Trigger Bleeding Kansas conflict sparks */
  bleedingKansas?: boolean;
  /** Trigger Dred Scott judicial wave */
  dredScottRipple?: boolean;
  /** Vote breakdown for animated tally bar */
  vote: VoteTally;
  /** Immediate outcome of the chosen policy */
  outcomeText: string;
  /** Concise historical reality note */
  historicalNote: string;
}

export interface CrisisTurn {
  id: string;
  year: number;
  title: string;
  subtitle: string;
  /** Optional bridge note explaining admissions between previous turn and this one */
  eraBridge?: string;
  /** Baseline Senate seats entering this crisis (before the vote) */
  entryFreeSeats: number;
  entrySlaveSeats: number;
  /** Baseline map updates entering this crisis (e.g., Mexican Cession by 1850) */
  entryRegionUpdates?: Record<string, RegionStatus>;
  /** Region IDs highlighted with a gold pulse on the map during this crisis */
  focusRegions: string[];
  dilemma: string;
  blocs: BlocPosition[];
  options: CrisisOption[];
}

export interface DecisionRecord {
  year: number;
  crisisTitle: string;
  optionLabel: string;
  isHistorical: boolean;
  freeSeats: number;
  slaveSeats: number;
  tension: number;
  partyUnity: number;
}

export interface SimulationState {
  screen: ScreenState;
  turnIndex: number;
  year: number;
  phase: 'deciding' | 'impact';
  freeSeats: number;
  slaveSeats: number;
  tension: number;
  partyUnity: number;
  partyLabel: string;
  lineStatus: LineStatus;
  bleedingKansas: boolean;
  dredScottRipple: boolean;
  regions: Record<string, RegionStatus>;
  selectedOptionId: string | null;
  history: DecisionRecord[];
  score: number;
  lives: number;
  player: { role: string };
}

export interface GameHandle {
  state: SimulationState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  chooseOption(index: number): void;
  nextTurn(): void;
  restart(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

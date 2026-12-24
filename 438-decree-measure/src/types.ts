export type ScreenState = 'title' | 'playing' | 'gameover';
export type DrawerTab = 'decrees' | 'borders' | 'clubs' | null;
export type ClubId = 'jacobin' | 'moderate' | 'feuillant';
export type DecreeStatus = 'available' | 'stalled' | 'enacted';

export type EndingType =
  | 'constitutional_victory'
  | 'fragile_republic'
  | 'reign_of_terror'
  | 'coalition_invasion';

export interface ClubState {
  id: ClubId;
  name: string;
  shortName: string;
  ideology: string;
  color: string;
  alignment: number; // 0..100
  agitated: boolean;
  lastRemark: string;
}

export interface DecreeEffects {
  trust?: number;
  liberties?: number;
  borders?: number;
  treasury?: number;
  clubs?: Partial<Record<ClubId, number>>;
}

export interface DecreeDef {
  id: string;
  title: string;
  yearTag: string;
  category: 'rights' | 'metric' | 'courts' | 'civic';
  minSession: number;
  treasuryCost: number;
  description: string;
  historicalNote: string;
  effects: DecreeEffects;
  opposingClub: ClubId;
  stallThreshold: number; // if opposingClub.alignment < stallThreshold, triggers heated debate
  debateArgument: string;
}

export interface ActiveDebate {
  decreeId: string;
  clubId: ClubId;
  argument: string;
  turnsStalled: number;
}

export interface FrontierState {
  id: string;
  name: string;
  regionType: 'frontier' | 'province';
  threat: number; // 0..100
  fortified: boolean;
  summary: string;
}

export interface CrisisChoice {
  id: string;
  label: string;
  detail: string;
  isEmergencySuspension?: boolean;
  effects: DecreeEffects;
  maxLibertiesDelta?: number;
  frontierRelief?: number;
}

export interface CrisisEvent {
  id: string;
  session: number;
  yearTag: string;
  title: string;
  description: string;
  choices: CrisisChoice[];
}

export interface GameState {
  screen: ScreenState;
  session: number; // 1..12
  maxSessions: number;
  yearLabel: string;
  eraName: string;
  actionPoints: number;
  maxActionPoints: number;
  trust: number;
  liberties: number;
  maxLiberties: number;
  borders: number;
  treasury: number;
  metricLevel: number; // 0..2 (bronze meter bars unlocked)
  terrorSpiral: boolean;
  emergencySuspensions: number;
  score: number;
  lives: number;
  player: {
    enactedReforms: number;
    totalReforms: number;
    metricReformed: boolean;
  };
  clubs: Record<ClubId, ClubState>;
  decreeStatuses: Record<string, DecreeStatus>;
  activeDebate: ActiveDebate | null;
  frontiers: FrontierState[];
  activeCrisis: CrisisEvent | null;
  lastChronicle: string;
  ending: EndingType | null;
  paused: boolean;
}

export interface GameHandle {
  state: GameState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  restart(): void;
  openTab(tab: DrawerTab): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

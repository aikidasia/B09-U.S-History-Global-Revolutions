export type Discipline = 'Musician' | 'Poet' | 'Visual Artist' | 'Journalist';

export type NodeKind = 'push' | 'corridor' | 'pull' | 'harlem';

export interface CityNode {
  id: string;
  name: string;
  region: string;
  kind: NodeKind;
  /** Normalized coordinates (0..1) relative to migration_map.png */
  nx: number;
  ny: number;
  summary: string;
  factors: string[];
}

export interface RailCorridor {
  id: string;
  from: string;
  to: string;
  name: string;
  isSouthern: boolean;
  blocked: boolean;
  blockReason?: string;
}

export interface Artist {
  id: string;
  name: string;
  discipline: Discipline;
  portraitIndex: number; // 0..7 in artist_portraits_4x2.png
  originCityId: string;
  originName: string;
  traitName: string;
  traitDesc: string;
  cost: number;
  essayBonus: number;
  jazzBonus: number;
  impactBonus: number;
  influenceBonus: number;
  cooldownWeeks: number;
}

export interface CollaborationRecord {
  id: string;
  title: string;
  week: number;
  artists: [string, string];
  disciplines: [Discipline, Discipline];
  impactGain: number;
}

export interface Milestone {
  id: string;
  title: string;
  requirement: string;
  pairKey: string; // sorted "DisciplineA+DisciplineB"
  unlocked: boolean;
}

export type GameScreen = 'title' | 'playing' | 'victory' | 'gameover';

export interface WeeklyProjection {
  balanceLabel: string;
  balanceClass: 'status-good' | 'status-warn' | 'status-bad';
  interestDelta: number;
  impactDelta: number;
  influenceDelta: number;
  routeClear: boolean;
  activeRoutePath: string[];
  blockedCorridorsOnRoute: RailCorridor[];
}

export interface PersistedRecords {
  bestImpact: number;
  fastestWinWeeks: number | null;
  victories: number;
}

export interface GameSnapshot {
  screen: GameScreen;
  week: number;
  publicInterest: number;
  culturalImpact: number;
  influence: number;
  essays: number;
  jazz: number;
  maxSlots: number;
  activeRouteOption: 'eastern' | 'midwest';
  rosterCount: number;
  terminalCount: number;
  collabCount: number;
  milestonesUnlocked: number;
  score: number;
  lives: number;
  player: { x: number; y: number };
}

export interface GameHandle {
  state: GameSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  publishWeek(): void;
  selectTab(tab: 'desk' | 'terminal' | 'collab'): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

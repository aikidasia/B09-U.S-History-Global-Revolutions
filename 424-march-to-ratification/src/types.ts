export type RegionId = 'west' | 'midwest' | 'south' | 'northeast';

export type CampaignPhase = 'federal' | 'ratification';

export type ScreenMode = 'title' | 'playing' | 'gameover';

export type StateStatus = 'uncommitted' | 'grassroots' | 'ratified';

export interface StateDefinition {
  id: string;
  name: string;
  region: RegionId;
  /** Polygon vertices in 1200x700 logical map space */
  polygon: Array<[number, number]>;
  /** Label & ribbon anchor point */
  centroid: [number, number];
  /** Optional callout pill position for compact East Coast states */
  calloutPos?: [number, number];
  /** Starting support (0-100) in Spring 1913 */
  initialSupport: number;
  /** True if state already had full women's suffrage by early 1913 */
  earlySuffrage: boolean;
  /** Resistance multiplier (higher = harder to persuade, more likely opposition target) */
  difficulty: number;
  /** Neighboring state IDs for subtle spillover */
  neighbors: string[];
  /** Pivotal historical note */
  historicalNote: string;
}

export interface StateRuntime {
  id: string;
  name: string;
  region: RegionId;
  support: number;
  status: StateStatus;
  oppositionActive: boolean;
  actedThisTurn: boolean;
  ratifiedTurn: number | null;
}

export interface TurnScheduleEntry {
  turn: number;
  label: string;
  year: number;
  headline: string;
}

export interface CampaignSnapshot {
  screen: ScreenMode;
  phase: CampaignPhase;
  turn: number;
  maxTurns: number;
  dateLabel: string;
  federalPressure: number;
  ratifiedCount: number;
  targetRatifications: number;
  funds: number;
  speakers: number;
  flyers: number;
  coalitions: number;
  fundraisedThisTurn: boolean;
  delayedRegion: RegionId | null;
  selectedStateId: string | null;
  decisiveStateName: string | null;
  won: boolean;
  score: number;
  highScore: number;
  lastHeadline: string;
  lastHeadlineTone: 'normal' | 'warn' | 'celebrate';
}

export interface GameHandle {
  state: {
    screen: ScreenMode;
    score: number;
    lives: number;
    player: {
      turn: number;
      phase: CampaignPhase;
      funds: number;
      ratifiedCount: number;
      federalPressure: number;
      selectedStateId: string | null;
    };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startCampaign(): void;
  selectState(stateId: string | null): void;
  advanceTurn(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

export type ScreenState = 'title' | 'playing' | 'gameover';

export type BlocType = 'populous' | 'small';

export type ChamberMode = 'virginia' | 'new_jersey' | 'bicameral';

export type PowerOwner = 'federal' | 'shared' | 'state';

export type PowerKey =
  | 'taxation'
  | 'commerce'
  | 'defense'
  | 'courts'
  | 'currency'
  | 'elections';

export interface SeparationChecks {
  presidentialVeto: boolean;
  judicialReview: boolean;
  senateConfirmation: boolean;
  houseRevenueOrigin: boolean;
}

export interface DraftConfig {
  chamberMode: ChamberMode;
  /** 0 = equal per state, 100 = pure population weight (for House / Unicameral) */
  housePopWeight: number;
  /** 0 = pure population weight, 100 = pure equal state vote (for Senate) */
  senateEqualWeight: number;
  powers: Record<PowerKey, PowerOwner>;
  checks: SeparationChecks;
}

export interface StatePreferences {
  /** Positive prefers population representation, negative prefers equal-state */
  repLean: number;
  /** Ideal power owner per domain */
  preferredPowers: Record<PowerKey, PowerOwner>;
  /** How strongly this state values separation-of-powers checks (0.5..1.4) */
  checksWeight: number;
  /** Historical note shown during caucus */
  profileNote: string;
}

export interface StateDelegation {
  id: string;
  abbr: string;
  name: string;
  bloc: BlocType;
  /** Normalized world coordinates on the 2048x1024 Independence Hall floor */
  deskX: number;
  deskY: number;
  approval: number; // 0..100
  tension: number; // 0..100
  walkedOut: boolean;
  caucusCooldown: number; // seconds
  approvalBonus: number; // persistent deal / caucus modifier
  preferences: StatePreferences;
}

export type CrisisType = 'deadlock' | 'lobbyist';

export interface ActiveCrisis {
  id: string;
  type: CrisisType;
  targetStateId: string;
  title: string;
  description: string;
  timeRemaining: number;
}

export type ModalType =
  | null
  | { kind: 'draft'; tab: 'representation' | 'powers' | 'separation' }
  | { kind: 'caucus'; stateId: string }
  | { kind: 'podium' };

export interface ConventionMetrics {
  supportingStates: number;
  activeStates: number;
  walkedOutStates: number;
  workability: number; // 0..100
  federalBalance: number; // 0..100 (50 = balanced federalism)
  checksScore: number; // 0..100
  canRatify: boolean;
}

export interface GameStateSnapshot {
  screen: ScreenState;
  score: number;
  lives: number; // remaining walkouts allowed before union dissolves (4 - walkedOut)
  outcome: 'none' | 'ratified' | 'dissolved_walkout' | 'dissolved_time';
  day: number;
  maxDays: number;
  recessCooldown: number;
  recessActiveTimer: number;
  draft: DraftConfig;
  states: StateDelegation[];
  metrics: ConventionMetrics;
  activeCrisis: ActiveCrisis | null;
  player: { x: number; y: number; moving: boolean };
  toast: string;
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startNewGame(): void;
  openDraft(tab?: 'representation' | 'powers' | 'separation'): void;
  openCaucus(stateId: string): void;
  openPodium(): void;
  closeModal(): void;
  callRatificationVote(): void;
  triggerRecess(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

export type DelegationId = 'upland' | 'delta' | 'maritime';
export type SealId = DelegationId | 'foreign';
export type ScreenMode = 'title' | 'playing' | 'gameover';

export interface Meters {
  unity: number; // 0-100 National Unity
  ports: number; // 0-100 Rice Port Recovery
  trust: number; // 0-100 Public Trust
}

export interface DelegationState {
  id: DelegationId;
  name: string;
  shortName: string;
  regionLabel: string;
  trust: number; // 0-100
  autonomyHonored: boolean;
  coreDemand: string;
  statusNote: string;
}

export interface OutsideEvent {
  type: 'march' | 'strike' | 'festival' | 'foreign';
  tag: string;
  title: string;
  description: string;
  strikeActive?: boolean;
}

export interface PolicyClause {
  id: string;
  title: string;
  summary: string;
  tag: string;
  tagStyle: 'federal' | 'caution' | 'risk';
  honorsFederalism: boolean;
  meterDelta: Meters;
  delegationDelta: Record<DelegationId, number>;
  outcomeText: string;
  clearsStrike?: boolean;
  autonomyPledgeFor?: DelegationId[];
  foreignAction?: 'expose' | 'counter' | 'concede';
}

export interface RoundScenario {
  round: number; // 1..7
  year: number; // 1945..1957
  kicker: string;
  title: string;
  briefing: string;
  outsideEvent?: OutsideEvent;
  hasForeignEnvoy?: boolean;
  foreignInitialClaim?: string;
  foreignHiddenTerms?: string;
  clauses: PolicyClause[];
}

export interface SignedAccord {
  round: number;
  year: number;
  issueTitle: string;
  clauseTitle: string;
  honoredFederalism: boolean;
}

export interface RoundOutcome {
  round: number;
  year: number;
  clause: PolicyClause;
  meterDeltaApplied: Meters;
  harmonyBonusApplied: number;
  harmonyStreak: number;
  strikeResolved: boolean;
}

export interface LegacyOutcome {
  rank: string;
  title: string;
  summary: string;
  collapsedEarly: boolean;
  finalScore: number;
}

export interface GameStateSnapshot {
  screen: ScreenMode;
  round: number;
  totalRounds: number;
  year: number;
  score: number;
  lives: number;
  meters: Meters;
  harmonyStreak: number;
  delegations: Record<DelegationId, DelegationState>;
  focusedSeal: SealId | null;
  strikeActive: boolean;
  foreignPresent: boolean;
  foreignTermsExposed: boolean;
  awaitingNextRound: boolean;
  lastOutcome: RoundOutcome | null;
  signedAccords: SignedAccord[];
  legacy: LegacyOutcome | null;
  muted: boolean;
  player: {
    role: string;
    harmonyStreak: number;
    accordsSigned: number;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  selectClause(clauseId: string): void;
  inspectForeignTerms(): void;
  advanceRound(): void;
  focusSeal(sealId: SealId | null): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

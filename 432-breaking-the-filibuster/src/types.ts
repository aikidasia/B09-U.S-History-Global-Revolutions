export type SenateBlocId =
  | 'northern'
  | 'northeast'
  | 'midwest'
  | 'western'
  | 'border'
  | 'filibuster';

export type SeatStatus = 'coalition' | 'undecided' | 'filibuster';

export type GameScreen = 'title' | 'playing' | 'gameover';

export interface SenateSeat {
  id: number;
  blocId: SenateBlocId;
  status: SeatStatus;
  row: number;
  indexInRow: number;
}

export interface SenateBloc {
  id: SenateBlocId;
  name: string;
  shortName: string;
  description: string;
  bargainTitle: string;
  bargainNote: string;
  baseWhipPower: number;
  baseBargainCost: number; // Enforcement % cost
  seatIds: number[];
}

export type FloorEventType = 'positive' | 'amendment' | 'scandal' | 'filibuster';

export interface FloorEvent {
  id: string;
  day: number;
  type: FloorEventType;
  tag: string;
  headline: string;
  description: string;
  effectSummary: string;
  countered: boolean;
  /** Applied if left uncountered when advancing the session */
  penaltyEnforcement?: number;
  penaltyOpinion?: number;
  penaltyVotes?: number;
  /** Applied immediately when event triggers */
  immediateOpinion?: number;
  immediateVotes?: number;
}

export interface Milestone {
  id: string;
  label: string;
  done: boolean;
  active: boolean;
}

export interface LogEntry {
  day: number;
  text: string;
  tone: 'neutral' | 'good' | 'warn';
}

export interface OpinionPoint {
  day: number;
  value: number;
}

export interface ActionResult {
  ok: boolean;
  message: string;
  flippedSeats: number[];
  deltaOpinion?: number;
  deltaEnforcement?: number;
  counteredEvent?: boolean;
}

export interface GameSnapshot {
  screen: GameScreen;
  victory: boolean;
  lossReason: 'none' | 'timeout' | 'gutted';
  day: number;
  maxDays: number;
  actionPoints: number;
  maxActionPoints: number;
  coalitionVotes: number;
  undecidedVotes: number;
  filibusterVotes: number;
  clotureTarget: number;
  enforcement: number;
  minEnforcement: number;
  publicOpinion: number;
  selectedBlocId: SenateBlocId;
  activeEvent: FloorEvent | null;
  selmaOccurred: boolean;
  milestones: Milestone[];
  opinionHistory: OpinionPoint[];
  logs: LogEntry[];
  score: number;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    day: number;
    coalitionVotes: number;
    enforcement: number;
    publicOpinion: number;
    actionPoints: number;
    victory: boolean;
    player: { selectedBlocId: SenateBlocId };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  selectBloc(blocId: SenateBlocId): void;
  performAction(action: 'whip' | 'bargain' | 'press' | 'reinforce' | 'next' | 'cloture'): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

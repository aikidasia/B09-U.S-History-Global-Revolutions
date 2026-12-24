export type GameScreen = 'title' | 'playing' | 'gameover';

export type TaskKind = 'food' | 'forestry' | 'civic';

export interface FoodCase {
  id: string;
  productName: string;
  producer: string;
  labelClaim: string;
  labResult: string;
  correctAction: 'approve' | 'condemn';
  explanation: string;
}

export interface ForestryCase {
  id: string;
  parcelName: string;
  terrain: string;
  hydrology: string;
  correctAction: 'watershed' | 'timber';
  explanation: string;
}

export interface CivicCase {
  id: string;
  charterName: string;
  scenario: string;
  correctAction: 'initiative' | 'referendum' | 'recall';
  explanation: string;
}

export type PolicyCase = FoodCase | ForestryCase | CivicCase;

export interface ActiveTask {
  uid: string;
  kind: TaskKind;
  x: number;
  y: number;
  caseData: PolicyCase;
  timeRemaining: number;
  maxTime: number;
  resolved: boolean;
}

export interface PillarMetrics {
  health: number;
  forestry: number;
  civic: number;
  trust: number;
}

export interface GameSnapshot {
  screen: GameScreen;
  score: number;
  reformsCompleted: number;
  reformsTarget: number;
  correctDecisions: number;
  mistakes: number;
  victory: boolean;
  endReason: string;
  metrics: PillarMetrics;
  activeTaskCount: number;
  modalOpen: boolean;
  lives: number;
  player: { x: number; y: number; stunned: boolean };
}

export interface GameHandle {
  state: GameSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startNewRun(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

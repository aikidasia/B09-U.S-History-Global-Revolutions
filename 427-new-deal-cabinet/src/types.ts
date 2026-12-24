export type ProgramId = 'ccc' | 'wpa' | 'tva' | 'fdic' | 'ssa';

export type ThreeR = 'RELIEF' | 'RECOVERY' | 'REFORM';

export type GameScreen = 'title' | 'playing' | 'gameover';

export interface Allocations {
  ccc: number;
  wpa: number;
  tva: number;
  fdic: number;
  ssa: number;
}

export interface EconomyMetrics {
  /** 0..100 (%). 0 = total banking collapse (lose). >= 65 green zone. */
  bankStability: number;
  /** 0..35 (%). Starts at 25.0%. <= 12 green zone. */
  unemployment: number;
  /** 0..100 (%). Starts at 10%. >= 60 green zone. */
  ruralPower: number;
  /** 0..100 (% of federal ceiling). 100 = fiscal default (lose). <= 60 green zone. */
  publicDebt: number;
  /** 0..100 (%). Supreme Court & Congressional standing. 0 = impeachment/gridlock (lose). */
  politicalCapital: number;
}

export interface MetricDeltas {
  bankStability: number;
  unemployment: number;
  ruralPower: number;
  publicDebt: number;
  politicalCapital: number;
}

export type BankRunRisk = 'SAFE' | 'ELEVATED' | 'CRITICAL';

export interface Projection {
  deltas: MetricDeltas;
  next: EconomyMetrics;
  spentBudget: number;
  bankRunRisk: BankRunRisk;
}

export interface ProgramConfig {
  id: ProgramId;
  acronym: string;
  fullName: string;
  category: ThreeR;
  shortRole: string;
  historicalNote: string;
  mechanicalNote: string;
  maxLevel: number;
}

export interface DispatchChoice {
  label: string;
  description: string;
  effects: Partial<EconomyMetrics>;
  structuralBonus?: number;
  newsline: string;
}

export type DispatchTone = 'court' | 'crisis' | 'dust' | 'opportunity';

export interface DispatchEvent {
  id: string;
  seal: string;
  tone: DispatchTone;
  title: string;
  body: string;
  choices: DispatchChoice[];
}

export interface GameState {
  screen: GameScreen;
  /** 1..12 (Q1 1933 .. Q4 1936) */
  turn: number;
  maxTurns: number;
  year: number;
  quarter: number;
  budgetCap: number;
  allocations: Allocations;
  metrics: EconomyMetrics;
  /** Lasting structural employment recovery built by TVA dams & bridges */
  tvaMomentum: number;
  /** Consecutive quarters FDIC was underfunded */
  fdicNeglectStreak: number;
  /** Active visual flags for the Phaser regional map */
  dustBowlActive: boolean;
  bankRunAlert: boolean;
  courtPressure: boolean;
  /** Currently open telegraph dispatch modal, if any */
  activeEvent: DispatchEvent | null;
  /** IDs of already-seen scripted events */
  seenEvents: string[];
  /** Latest newsreel ticker line */
  ticker: string;
  tickerTone: 'neutral' | 'good' | 'alert';
  /** Score & end-state info */
  score: number;
  lives: number;
  victory: boolean;
  endTitle: string;
  endReason: string;
  grade: 'S' | 'A' | 'B' | 'C' | 'F';
  bestScore: number;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    turn: number;
    year: number;
    quarter: number;
    metrics: EconomyMetrics;
    allocations: Allocations;
    activeEventId: string | null;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startNewTerm(): void;
  setAllocation(id: ProgramId, level: number): void;
  enactQuarter(): void;
  resolveEvent(choiceIndex: number): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

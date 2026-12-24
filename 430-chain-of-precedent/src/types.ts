export type ScreenState = 'title' | 'playing' | 'gameover';

export type CaseId = 'plessy' | 'gaines' | 'sweatt' | 'mclaurin' | 'brown';

export interface ArgumentOption {
  id: string;
  tag: string;
  title: string;
  description: string;
  isDecisive: boolean;
  objectionNote: string;
}

export interface LegalCaseDef {
  id: CaseId;
  stepLabel: string;
  shortName: string;
  fullName: string;
  year: number;
  hurdleLabel: string;
  context: string;
  precedentRule: string;
  justiceWeight: number;
  requiredSelections: number;
  isFinale?: boolean;
  isHurdleOnly?: boolean;
  arguments: ArgumentOption[];
  victorySummary: string;
  historicalImpact: string;
}

export interface CampaignSave {
  schemaVersion: number;
  wonPrecedents: CaseId[];
  score: number;
  attempts: number;
  bestUnanimity: number;
  bestScore: number;
}

export interface GamePublicState {
  screen: ScreenState;
  score: number;
  lives: number;
  player: {
    wonPrecedents: CaseId[];
    projectedUnanimity: number;
    activeCaseId: CaseId | null;
    focusedCaseId: CaseId;
    outcome: 'none' | 'unanimous' | 'fractured';
  };
}

export interface GameHandle {
  state: GamePublicState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  openCase(caseId: CaseId): void;
  startCampaign(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

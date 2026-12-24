export type StateId =
  | 'NH' | 'MA' | 'RI' | 'CT' | 'NY' | 'NJ'
  | 'PA' | 'DE' | 'MD' | 'VA' | 'NC' | 'SC' | 'GA';

export type CurrencyType = 'specie' | 'paper' | 'mixed';
export type ContributionStatus = 'none' | 'specie' | 'paper' | 'refused';
export type VoteChoice = 'none' | 'aye' | 'nay';
export type RegionName = 'New England' | 'Mid-Atlantic' | 'Southern';

export interface StateData {
  id: StateId;
  name: string;
  region: RegionName;
  sealColor: string;
  currencyName: string;
  currencyType: CurrencyType;
  compliance: number; // 0 to 100
  lastContribution: ContributionStatus;
  lastVote: VoteChoice;
  tariffRival: StateId | null;
  shamed: boolean;
  /** Voting bias per bill ID (-25 to +25) */
  billBias: Record<BillId, number>;
}

export type BillId = 'impost' | 'debt_plan' | 'militia_act' | 'currency_act';

export interface NationalBill {
  id: BillId;
  title: string;
  shortTitle: string;
  summary: string;
}

export type TacticalActionId =
  | 'moral_appeal'
  | 'public_shaming'
  | 'compromise_summit'
  | 'debt_moratorium'
  | 'emergency_militia'
  | 'stall_adjourn';

export type WeaknessType =
  | 'ZERO_TAXING_POWER'
  | 'SUPERMAJORITY_GRIDLOCK'
  | 'INTERSTATE_TARIFFS'
  | 'RIVAL_CURRENCIES'
  | 'NO_STANDING_ARMY';

export interface DossierEntry {
  id: string;
  quarterLabel: string;
  weaknessType: WeaknessType;
  title: string;
  detail: string;
  philadelphiaLink: string;
}

export interface QuarterEvent {
  quarterIndex: number;
  title: string;
  description: string;
  effectSummary: string;
}

export interface GameState {
  screen: 'title' | 'playing' | 'gameover';
  quarterIndex: number; // 0 = 1785 Q1 ... 9 = 1787 Q2
  year: number;
  quarter: number;
  quarterLabel: string;
  warDebt: number; // in millions ($M), starts 42.0
  treasury: number; // in millions ($M), starts 3.0
  frontierUnrest: number; // 0..100 (100 = Shays' Rebellion collapse)
  gridlock: number; // 0..100 (100 = Constitutional collapse)
  actionsLeft: number;
  maxActions: number;
  bonusNextQuarterActions: number;
  requisitionSentThisQuarter: boolean;
  billVotedThisQuarter: boolean;
  debtMoratoriumActive: boolean;
  selectedStateId: StateId;
  activeEvent: QuarterEvent;
  lastOutcomeBanner: string;
  states: StateData[];
  dossier: DossierEntry[];
  billsPassed: number;
  billsFailed: number;
  requisitionsIgnored: number;
  tariffsResolved: number;
  endingReason: string;
  score: number;
  lives: number;
  player: {
    quarter: number;
    actionsLeft: number;
    selectedState: StateId;
  };
}

export interface GameHandle {
  state: GameState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  sendRequisition(): void;
  proposeBill(billId: BillId): void;
  performAction(actionId: TacticalActionId): void;
  payWarDebt(): void;
  advanceQuarter(): void;
  toggleDossier(open?: boolean): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

export type ConcernId =
  | 'standing_armies'
  | 'federal_supremacy'
  | 'press_freedom'
  | 'executive_power'
  | 'trial_by_jury'
  | 'taxation_commerce';

export type BroadsideType = 'federalist' | 'antifederalist';

export type GameScreen = 'title' | 'playing' | 'gameover';

export type StateStatus = 'pending' | 'active' | 'ratified' | 'deadlocked';

export interface ConcernDef {
  id: ConcernId;
  label: string;
  shortLabel: string;
  delegateQuote: string;
  hint: string;
}

export interface BroadsideCard {
  id: string;
  uid: string;
  type: BroadsideType;
  editionTag: string;
  title: string;
  concernId: ConcernId;
  secondaryConcernId?: ConcernId;
  summary: string;
  baseSwing: number;
  libertyRelief: number;
  subBonus: number;
}

export interface StateConventionConfig {
  id: string;
  name: string;
  abbr: string;
  date: string;
  startSupport: number;
  rounds: number;
  libertyObjections: number; // 0 = Low, 1 = Moderate, 2 = High (Stall risk), 3 = Critical (Requires BoR/Critique)
  concerns: ConcernId[];
  flavor: string;
}

export interface StateProgress {
  id: string;
  name: string;
  abbr: string;
  date: string;
  status: StateStatus;
  support: number;
  roundsLeft: number;
  maxRounds: number;
  libertyObjections: number;
  concerns: ConcernId[];
  activeConcernIndex: number;
  flavor: string;
  subDriveUsed: boolean;
}

export interface PublishResult {
  outcome: 'triumph' | 'solid' | 'stall' | 'backlash';
  headline: string;
  detail: string;
  supportDelta: number;
  subsDelta: number;
  libertyDelta: number;
  stateChanged?: 'ratified' | 'deadlocked';
  shortageTriggered?: 'ink' | 'type' | null;
  usedBillOfRights: boolean;
}

export interface EngineState {
  screen: GameScreen;
  victory: boolean;
  lossReason: string | null;
  score: number;
  bestScore: number;
  ratifiedCount: number;
  deadlockedCount: number;
  ratificationTarget: number;
  subscriptions: number;
  maxSubscriptions: number;
  ink: number;
  maxInk: number;
  typeMetal: number;
  maxTypeMetal: number;
  shortage: 'ink' | 'type' | null;
  activeStateIndex: number;
  states: StateProgress[];
  hand: BroadsideCard[];
  placedCardUid: string | null;
  billOfRightsAttached: boolean;
  lastResult: PublishResult | null;
  turnCount: number;
  editionsPublished: number;
  protestsActive: boolean;
  paused: boolean;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    ratifiedCount: number;
    deadlockedCount: number;
    subscriptions: number;
    ink: number;
    typeMetal: number;
    activeState: string | null;
    victory: boolean;
    player: {
      subscriptions: number;
      ink: number;
      typeMetal: number;
      ratifiedCount: number;
    };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  reset(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

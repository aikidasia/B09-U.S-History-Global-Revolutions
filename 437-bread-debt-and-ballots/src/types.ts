export type ScreenState = 'title' | 'playing' | 'gameover';

export type EstateId = 'clergy' | 'nobility' | 'commons';

export type VotingRule = 'order' | 'head';

export type ActionId =
  | 'debt_service'
  | 'bread_subsidy'
  | 'moderate_truce'
  | 'lobby_reform';

export type ProposalId =
  | 'vote_by_head'
  | 'universal_land_tax'
  | 'bread_price_cap'
  | 'crown_lockout';

export type EndingType = 'none' | 'compromise' | 'bankruptcy' | 'bastille';

export interface EstateState {
  id: EstateId;
  name: string;
  title: string;
  deputies: number;
  populationShare: string;
  /** 0-100: willingness to cooperate with constitutional/fiscal reform */
  reformSupport: number;
  /** 0-100: loyalty to Crown / fiscal order */
  crownLoyalty: number;
  /** 0-100: frustration / radicalization */
  frustration: number;
  /** Number of deputies who have broken away to the Revolutionary Commune */
  communeDeputies: number;
}

export interface ActionDef {
  id: ActionId;
  name: string;
  shortLabel: string;
  description: string;
  effectsSummary: string;
  treasuryDelta: number;
  breadDelta: number;
  unrestDelta: number;
}

export interface ProposalDef {
  id: ProposalId;
  name: string;
  shortLabel: string;
  category: 'Constitutional' | 'Fiscal' | 'Subsistence' | 'Reactionary';
  description: string;
  isMajorReform: boolean;
  /** Base inclination (-100 to +100) for each estate before dynamic support modifiers */
  baseSupport: Record<EstateId, number>;
  passSummary: string;
  failSummary: string;
}

export interface VoteTally {
  rule: VotingRule;
  estateVotes: Record<EstateId, { forDeputies: number; againstDeputies: number; estateAye: boolean }>;
  ordersFor: number;
  ordersAgainst: number;
  headsFor: number;
  headsAgainst: number;
  passed: boolean;
}

export interface ChronicleEntry {
  session: number;
  monthLabel: string;
  headline: string;
  detail: string;
  tone: 'neutral' | 'reform' | 'crisis' | 'truce';
}

export interface SessionInfo {
  session: number;
  monthLabel: string;
  dateLabel: string;
  historicalBrief: string;
}

export interface ReformFlashEvent {
  title: string;
  subtitle: string;
  detail: string;
  isCrisis?: boolean;
}

export interface GameSnapshot {
  screen: ScreenState;
  session: number;
  maxSessions: number;
  monthLabel: string;
  dateLabel: string;
  historicalBrief: string;
  votingRule: VotingRule;
  /** 0-100: Royal Treasury solvency (0 = Bankruptcy) */
  treasury: number;
  /** Sous per 4-lb loaf (normal ~8, crisis 14-24) */
  breadPrice: number;
  /** History of bread prices per session for the stark 18th-century chart */
  breadHistory: number[];
  /** 0-100: Paris Public Unrest (100 = Bastille Uprising) */
  unrest: number;
  /** Remaining political actions this session */
  actionsLeft: number;
  maxActions: number;
  /** Passed major reforms */
  passedProposals: ProposalId[];
  /** Whether the Third Estate was locked out / swore the Tennis Court Oath */
  tennisCourtOath: boolean;
  /** Whether a Revolutionary Commune has formed outside the hall */
  communeActive: boolean;
  /** Truce progress from moderate delegates (0-100) */
  truceMomentum: number;
  /** Currently selected estate for inspection in the hall */
  selectedEstate: EstateId | 'crown' | null;
  estates: Record<EstateId, EstateState>;
  chronicle: ChronicleEntry[];
  ending: EndingType;
  endingTitle: string;
  endingSummary: string;
  score: number;
  lives: number;
  elapsedSimSeconds: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    player: {
      treasury: number;
      breadPrice: number;
      unrest: number;
      session: number;
      votingRule: VotingRule;
      actionsLeft: number;
      tennisCourtOath: boolean;
      communeActive: boolean;
      ending: EndingType;
    };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startNewGame(): void;
  performAction(id: ActionId): boolean;
  callVote(id: ProposalId): VoteTally | null;
  getSnapshot(): GameSnapshot;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

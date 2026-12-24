export type GameScreen = 'title' | 'playing' | 'gameover' | 'victory';

export type TransportMode = 'canoe' | 'horse';

export type Season = 'Spring' | 'Summer' | 'Autumn' | 'Winter';

export type StageEventType =
  | 'departure'
  | 'fork'
  | 'diplomacy'
  | 'flood'
  | 'insects'
  | 'sketch_rodent'
  | 'flora'
  | 'celestial'
  | 'mountain_pass'
  | 'pacific';

export interface ForkBranch {
  id: string;
  name: string;
  isMainstem: boolean;
  clues: {
    current: string;
    sediment: string;
    temperature: string;
    angle: string;
    ecology: string;
  };
  guideHint: string;
  wrongPenaltyDays: number;
  wrongPenaltyRations: number;
  outcomeText: string;
}

export interface TradeOffer {
  id: string;
  title: string;
  description: string;
  costType: 'iron' | 'beads';
  costAmount: number;
  rewardType: 'horses' | 'guide' | 'rations';
  rewardAmount: number;
  minTrust?: number;
}

export interface StageDefinition {
  id: string;
  index: number;
  name: string;
  subtitle: string;
  x: number;
  y: number;
  travelDays: number;
  transport: TransportMode;
  eventType: StageEventType;
  journalEntry: string;
  forkBranches?: ForkBranch[];
  floraId?: string;
  wildlifeId?: string;
  tradeOffers?: TradeOffer[];
  campfireStory?: string;
  celestialTargetDeg?: number;
  celestialStarName?: string;
}

export interface BotanicalEntry {
  id: string;
  commonName: string;
  latinName: string;
  location: string;
  spritePath: string;
  notes: string;
  collected: boolean;
}

export interface WildlifeEntry {
  id: string;
  commonName: string;
  latinName: string;
  location: string;
  spritePath: string;
  notes: string;
  sketched: boolean;
}

export interface CelestialReading {
  stageName: string;
  starName: string;
  latitude: string;
  accuracyBonus: number;
}

export interface ActiveMinigame {
  type: 'flood' | 'insects' | 'sketch_rodent' | 'celestial';
  title: string;
  instruction: string;
  progress: number;
  target: number;
  timeRemaining: number;
  maxTime: number;
}

export interface ExpeditionState {
  screen: GameScreen;
  stageIndex: number;
  day: number; // Starts at Day 1 (May 14, 1804). Winter snow closes Bitterroot Pass on Day 135.
  snowDeadlineDay: number;
  rations: number;
  morale: number; // 0..100
  trust: number; // 0..100
  ironTools: number;
  tradeBeads: number;
  canoes: number;
  horses: number;
  hasLocalGuide: boolean;
  transport: TransportMode;
  journalAccuracy: number; // 0..100
  score: number;
  lives: number; // Maps to canoes/horses remaining for playtest contract
  player: { x: number; y: number };
  traveling: boolean;
  stageCompleted: boolean;
  journalOpen: boolean;
  journalTab: 'watershed' | 'botanical' | 'wildlife' | 'celestial';
  unreadJournalCount: number;
  chartedStages: string[];
  botanicals: BotanicalEntry[];
  wildlife: WildlifeEntry[];
  celestialReadings: CelestialReading[];
  activeMinigame: ActiveMinigame | null;
  statusBanner: string;
  failureReason: string;
  campfireSharedAtStage: Record<string, boolean>;
  tradesCompleted: Record<string, boolean>;
  forkResolvedAtStage: Record<string, boolean>;
  muted: boolean;
}

export interface GameHandle {
  state: ExpeditionState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startExpedition(): void;
  restartExpedition(): void;
  openJournal(tab?: ExpeditionState['journalTab']): void;
  closeJournal(): void;
  advanceToNextStage(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

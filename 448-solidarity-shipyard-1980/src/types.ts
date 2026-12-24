export type ScreenMode = 'title' | 'playing' | 'gameover';

export type StationId = 'board' | 'press' | 'dock' | 'gate' | 'canteen' | 'roundtable';

export type EraId = 'strike_1980' | 'martial_law' | 'underground' | 'round_table';

export type DemandCategory = 'unions' | 'press' | 'economy' | 'justice';

export interface DemandDef {
  id: number;
  title: string;
  description: string;
  category: DemandCategory;
  leafletCost: number;
  fundCost: number;
  solidarityReward: number;
  chipValue: number;
}

export interface EraDef {
  id: EraId;
  name: string;
  yearsLabel: string;
  startMonth: number; // 0..106 (Aug 1980 to Jun 1989)
  endMonth: number;
  solidarityDriftPerSec: number;
  provocationDriftPerSec: number;
  smuggleRiskBonus: number;
  informantChance: number;
  bannerText: string;
}

export interface SmuggleRouteDef {
  id: string;
  name: string;
  subtitle: string;
  fundCost: number;
  inkMin: number;
  inkMax: number;
  baseRiskPct: number;
  provocationOnFail: number;
  provocationOnSuccess: number;
  svgPath: string;
  color: string;
}

export interface VisitorDossier {
  id: string;
  name: string;
  claimedRole: string;
  summary: string;
  clues: [string, string, string];
  isInformant: boolean;
  rewardFunds: number;
  rewardSolidarity: number;
  revealedExtraClue: boolean;
}

export interface HistoricalEventChoice {
  label: string;
  detail: string;
  solidarityDelta: number;
  fundsDelta: number;
  inkDelta: number;
  leafletsDelta: number;
  provocationDelta: number;
  resultText: string;
}

export interface HistoricalEventDef {
  id: string;
  era: EraId;
  headline: string;
  body: string;
  choices: [HistoricalEventChoice, HistoricalEventChoice];
}

export interface RoundTableRoundDef {
  id: number;
  topic: string;
  description: string;
  requiredDemands: number;
  requiredSolidarity: number;
  chipCost: number;
  provocationRisk: number;
}

export interface GameStateSnapshot {
  screen: ScreenMode;
  score: number;
  lives: number;
  monthIndex: number; // 0 = Aug 1980 ... 106 = Jun 1989
  dateLabel: string;
  era: EraId;
  eraName: string;
  solidarity: number;   // 0..100
  provocation: number;  // 0..100
  funds: number;
  ink: number;
  leaflets: number;
  ratifiedDemandIds: number[];
  bargainingChips: number;
  activeVisitor: VisitorDossier | null;
  pendingEvent: HistoricalEventDef | null;
  roundTableStage: number; // 0, 1, 2, 3 (3 = won)
  roundTableUnlocked: boolean;
  ending: null | {
    victory: boolean;
    reason: string;
    title: string;
    summary: string;
  };
  stats: {
    leafletsPrinted: number;
    smuggleSuccesses: number;
    smuggleCaught: number;
    alliesTrusted: number;
    informantsRejected: number;
    informantsMissed: number;
    concertsHosted: number;
    forumsHosted: number;
  };
  player: { x: number; y: number };
  paused: boolean;
  activeModal: StationId | 'event' | 'help' | null;
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  openStation(station: StationId): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

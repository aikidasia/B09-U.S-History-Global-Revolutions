export type GameScreen = 'title' | 'playing' | 'dilemma' | 'victory' | 'gameover';

export type RegionId =
  | 'western_cape'
  | 'northern_karoo'
  | 'eastern_cape'
  | 'witwatersrand'
  | 'kwazulu_natal'
  | 'northern_frontier';

export type FlashpointKind =
  | 'rumor_panic'
  | 'economic_strike'
  | 'disruptor_rally'
  | 'regional_clash';

export type ActionType =
  | 'committee'
  | 'broadcast'
  | 'elder'
  | 'observer';

export type PillarId =
  | 'bill_of_rights'
  | 'proportional_rep'
  | 'constitutional_court'
  | 'labor_accord'
  | 'truth_reconciliation';

export interface RegionConfig {
  id: RegionId;
  name: string;
  subtitle: string;
  /** Normalized coordinates on the South Africa editorial map (0..1) */
  nx: number;
  ny: number;
  neighbors: RegionId[];
}

export interface Flashpoint {
  id: string;
  regionId: RegionId;
  kind: FlashpointKind;
  title: string;
  severity: number; // 0..100
  maxSeverity: number;
  spreadTimer: number;
  age: number;
}

export interface SafeZone {
  regionId: RegionId;
  remainingSeconds: number;
  kind: 'committee' | 'observer';
}

export interface ActionConfig {
  id: ActionType;
  name: string;
  shortLabel: string;
  iconPath: string;
  textureKey: string;
  cost: number;
  cooldownSec: number;
  description: string;
  hotkey: string;
}

export interface DilemmaEffects {
  unity?: number;
  trust?: number;
  stability?: number;
  readiness?: number;
  tokens?: number;
  pillar?: PillarId;
  spawnStrike?: RegionId;
  coolAllFlashpoints?: number;
}

export interface DilemmaChoice {
  id: string;
  title: string;
  description: string;
  effects: DilemmaEffects;
  outcomeHeadline: string;
}

export interface Dilemma {
  id: string;
  triggerMonth: number;
  dateLabel: string;
  phaseLabel: string;
  title: string;
  speaker: string;
  quote: string;
  context: string;
  choices: DilemmaChoice[];
}

export interface PhaseInfo {
  index: number;
  startMonth: number;
  endMonth: number;
  label: string;
}

export interface GameMetrics {
  unity: number;      // 0..100
  trust: number;      // 0..100
  stability: number;  // 0..100
  readiness: number;  // 0..100
}

export interface SimStateSnapshot {
  screen: GameScreen;
  month: number; // 0 (Feb 1990) .. 50 (Apr 1994)
  dateText: string;
  phase: PhaseInfo;
  metrics: GameMetrics;
  tokens: number;
  maxTokens: number;
  tokenProgress: number; // 0..1
  cooldowns: Record<ActionType, number>;
  flashpoints: Flashpoint[];
  safeZones: SafeZone[];
  securedPillars: PillarId[];
  activeDilemma: Dilemma | null;
  score: number;
  resolvedFlashpoints: number;
  dilemmasResolved: number;
  paused: boolean;
  speed: 1 | 2;
  defeatReason: string | null;
  lastBanner: { text: string; isAlert: boolean; id: number } | null;
}

export interface GameHandle {
  state: {
    screen: string;
    score: number;
    lives: number;
    month: number;
    metrics: GameMetrics;
    tokens: number;
    activeFlashpoints: number;
    securedPillars: PillarId[];
    player: {
      selectedAction: ActionType | null;
      focusedRegion: RegionId | null;
    };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  deploy(action: ActionType, regionId: RegionId): boolean;
  resolveDilemma(choiceIndex: number): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

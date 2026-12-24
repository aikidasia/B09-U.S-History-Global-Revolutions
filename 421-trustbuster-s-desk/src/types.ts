export type IntegrationKind = 'parent' | 'vertical' | 'horizontal' | 'safety' | 'decoy';

export interface EvidenceNode {
  id: string;
  name: string;
  shortLabel: string;
  role: string;
  kind: IntegrationKind;
  linkBadge: string;
  spriteKey: 'evidence_steel' | 'evidence_oil' | 'evidence_textile' | 'evidence_ledger';
  /** Normalized coordinates (0..1) inside the playable corkboard area */
  nx: number;
  ny: number;
  tiltDeg: number;
  shareContribution: number;
  ledgerExcerpt: string;
  ownershipClue: string;
}

export interface PriceAuditOption {
  id: string;
  label: string;
  correct: boolean;
  feedback: string;
}

export interface PriceAuditConfig {
  goodName: string;
  competitivePriceLabel: string;
  monopolyPriceLabel: string;
  competitiveBarPct: number;
  monopolyBarPct: number;
  question: string;
  options: PriceAuditOption[];
}

export interface LibelChallenge {
  title: string;
  claim: string;
  timeLimitSec: number;
  choices: {
    id: string;
    label: string;
    correct: boolean;
  }[];
}

export interface CaseDefinition {
  id: string;
  index: number;
  shortTitle: string;
  trustName: string;
  categoryLabel: string;
  baseSharePct: number;
  monopolyThresholdPct: number;
  nodes: EvidenceNode[];
  priceAudit: PriceAuditConfig;
  libel: LibelChallenge;
  pressSabotageTimeSec: number;
  unlockedAct: string;
  headline: string;
  newspaperSummary: string;
}

export type GameScreen = 'title' | 'playing' | 'victory' | 'gameover';

export interface GameStateSnapshot {
  screen: GameScreen;
  score: number;
  lives: number;
  caseIndex: number;
  caseTitle: string;
  marketSharePct: number;
  linkedIds: string[];
  requiredLinkCount: number;
  priceAuditCertified: boolean;
  canPublish: boolean;
  activeObstacle: 'none' | 'libel' | 'press';
  player: {
    selectedNodeId: string | null;
    casesSolved: number;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  connectNodes(fromId: string, toId: string): boolean;
  certifyPriceAudit(optionId?: string): boolean;
  publishExpose(): boolean;
  resolveObstacleForTest(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

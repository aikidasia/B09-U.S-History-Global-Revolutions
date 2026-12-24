export type ScreenState = 'title' | 'playing' | 'gameover';

export type RoomId = 'english' | 'nursery' | 'baths' | 'trades';

export type RoomMode = 'idle' | 'active' | 'recovery';

export interface RoomConfig {
  id: RoomId;
  name: string;
  shortDesc: string;
  upgradeCost: number;
  staffCost: number;
}

export interface RoomState {
  id: RoomId;
  name: string;
  shortDesc: string;
  level: number; // 1 or 2
  mode: RoomMode;
  upgradeCost: number;
  staffCost: number;
}

export interface WardConfig {
  id: string;
  name: string;
  subtitle: string;
  spriteKey: 'tenement_a' | 'tenement_b' | 'tenement_c';
  mapX: number; // normalized 0..1 of 2048x1024 bg
  mapY: number;
  scale: number;
  initialSanitation: number;
  initialOvercrowding: number;
  initialIntegration: number;
}

export interface WardState {
  id: string;
  name: string;
  subtitle: string;
  spriteKey: 'tenement_a' | 'tenement_b' | 'tenement_c';
  mapX: number;
  mapY: number;
  scale: number;
  sanitation: number; // 0..100 (higher is better)
  overcrowding: number; // 0..100 (lower is better)
  outbreakRisk: number; // 0..100
  integration: number; // 0..100
  hasOutbreak: boolean;
  outbreakSeverity: number; // 0..100 when active
  sanitationCooldown: number; // seconds
}

export interface CivicChoice {
  id: string;
  label: string;
  effectHint: string;
  influenceCost: number;
  fundsCost: number;
  onChoose: (ctx: CivicOutcomeContext) => string;
}

export interface CivicOutcomeContext {
  addFunds: (delta: number) => void;
  addInfluence: (delta: number) => void;
  addSupplies: (delta: number) => void;
  addHealth: (delta: number) => void;
  addScore: (delta: number) => void;
  adjustAllWards: (sanDelta: number, crowdDelta: number, integDelta: number) => void;
  awardBadge: (badgeId: string, label: string) => void;
}

export interface CivicEvent {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  choices: CivicChoice[];
}

export interface EarnedBadge {
  id: string;
  label: string;
}

export interface FloatingFeedback {
  targetId: string; // ward id or 'house'
  text: string;
  color: string;
}

export interface GameSnapshot {
  screen: ScreenState;
  week: number;
  maxWeeks: number;
  endless: boolean;
  weekProgress: number; // 0..1
  season: string;
  paused: boolean;
  speed: 1 | 2;
  funds: number;
  staffTotal: number;
  staffAvailable: number;
  supplies: number;
  influence: number;
  neighborhoodHealth: number;
  score: number;
  lives: number;
  selectedWardId: string;
  rooms: RoomState[];
  wards: WardState[];
  activeOutbreaks: number;
  recoveryWardsCount: number;
  badges: EarnedBadge[];
  pendingEvent: CivicEvent | null;
  pennyCooldown: number;
  galaCooldown: number;
  grantCooldown: number;
  victory: boolean;
  gameOverReason: string;
  player: {
    director: string;
    selectedWardId: string;
    activeRooms: number;
  };
}

export interface GameHandle {
  state: GameSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  restartGame(): void;
  selectWard(wardId: string): void;
  toggleRoom(roomId: RoomId): void;
  convertRoom(roomId: RoomId): void;
  upgradeRoom(roomId: RoomId): void;
  dispatchSanitation(wardId?: string): boolean;
  dispatchHousingRelief(wardId?: string): boolean;
  dispatchTriage(wardId?: string): boolean;
  triggerOutbreak(wardId?: string): void;
  buySupplies(): boolean;
  runFunding(kind: 'penny' | 'gala' | 'grant'): boolean;
  resolveEvent(choiceIndex: number): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

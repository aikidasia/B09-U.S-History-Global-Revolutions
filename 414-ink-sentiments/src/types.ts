export type MovementId = 'abolition' | 'suffrage' | 'schooling';
export type ResourceType = 'press' | 'lecture' | 'petition';
export type TownId = 'rochester' | 'seneca_falls' | 'syracuse' | 'albany' | 'nyc';
export type ScreenState = 'title' | 'playing' | 'gameover';

export interface MovementMeta {
  id: MovementId;
  name: string;
  shortName: string;
  newspaper: string;
  billTitle: string;
  colorHex: string;
  colorInt: number;
  speakerName: string;
  speakerTitle: string;
  speakerBonusDesc: string;
}

export interface Assignment {
  id: string;
  resource: ResourceType;
  movement: MovementId;
}

export interface TownState {
  id: TownId;
  name: string;
  subtitle: string;
  specialty: MovementId;
  specialtyLabel: string;
  xNorm: number;
  yNorm: number;
  opposition: number; // 0..100
  safehouseActive: boolean;
  editorialPublished: boolean;
  rivalPamphletActive: boolean;
  assignments: Assignment[];
  lastWeekGain: number;
  localAllianceActive: boolean;
}

export interface RouteState {
  id: string;
  from: TownId;
  to: TownId;
  label: string;
  weatherDelayed: boolean;
  weatherTurnsLeft: number;
  codedCourier: boolean;
  allianceFlowActive: boolean;
}

export interface BillState {
  movement: MovementId;
  signatures: number;
  target: number;
  passed: boolean;
  debatePending: boolean;
  speakerUnlocked: boolean;
}

export interface EventChoice {
  id: string;
  label: string;
  effectHint: string;
  apply: (ctx: EventEffectContext) => string;
}

export interface EventEffectContext {
  addSignatures: (mov: MovementId, amount: number) => void;
  addAllSignatures: (amount: number) => void;
  changeReputation: (delta: number) => void;
  changeUnity: (delta: number) => void;
  changeOpposition: (townId: TownId | 'all', delta: number) => void;
  setSafehouse: (townId: TownId, active: boolean) => void;
  passBill: (mov: MovementId) => void;
  grantBonusResource: (res: ResourceType) => void;
}

export interface GazetteEvent {
  id: string;
  kind: 'debate' | 'pamphlet' | 'weather' | 'split' | 'speaker' | 'floor_debate';
  kicker: string;
  title: string;
  body: string;
  townId?: TownId;
  movement?: MovementId;
  choices: EventChoice[];
}

export interface WeekResolutionPopup {
  townId: TownId;
  text: string;
  color: string;
}

export interface CampaignSnapshot {
  screen: ScreenState;
  week: number;
  maxWeeks: number;
  reputation: number;
  unity: number;
  score: number;
  victory: boolean;
  endReason: string;
  selectedTownId: TownId | null;
  selectedMovement: MovementId;
  resourcesMax: Record<ResourceType, number>;
  resourcesLeft: Record<ResourceType, number>;
  codedCouriersMax: number;
  codedCouriersUsed: number;
  towns: Record<TownId, TownState>;
  routes: RouteState[];
  bills: Record<MovementId, BillState>;
  activeEvent: GazetteEvent | null;
  tickerMessage: string;
  alliancesThisWeek: number;
  totalSignatures: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    week: number;
    reputation: number;
    unity: number;
    billsPassed: number;
    totalSignatures: number;
    player: { x: number; y: number; selectedTown: TownId | null };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  selectTown(townId: TownId): void;
  allocate(townId: TownId, resource: ResourceType, movement: MovementId): boolean;
  advanceWeek(): void;
  resolveEventChoice(choiceIndex: number): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

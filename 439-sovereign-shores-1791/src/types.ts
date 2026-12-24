export type FactionId = 'liberation' | 'france' | 'spain' | 'britain';

export type TerrainType = 'mountain' | 'valley' | 'port';

export type DiplomaticStatus = 'allied' | 'neutral' | 'hostile' | 'betrayed';

export type GameScreen = 'title' | 'playing' | 'gameover';

export interface RegionConfig {
  id: string;
  name: string;
  terrain: TerrainType;
  /** Normalized map coordinates [0..1] on saint_domingue_map.png */
  nx: number;
  ny: number;
  neighbors: string[];
  initialOwner: FactionId;
  initialGarrison: number;
  baseFood: number;
  initialCropLevel: number;
  description: string;
}

export interface RegionState extends RegionConfig {
  owner: FactionId;
  garrison: number;
  cropLevel: number; // 0, 1, 2
  fortified: boolean;
  blockaded: boolean;
}

export interface EmpireState {
  id: Exclude<FactionId, 'liberation'>;
  name: string;
  status: DiplomaticStatus;
  attitude: number; // 0..100
  pactTurnsLeft: number;
  rivalryCooldown: number;
  colorHex: string;
}

export interface EventChoice {
  id: string;
  label: string;
  effectText: string;
  apply: (ctx: EventContext) => string;
}

export interface EventContext {
  addFood: (delta: number) => void;
  addMorale: (delta: number) => void;
  addLeverage: (delta: number) => void;
  shiftEmpire: (id: Exclude<FactionId, 'liberation'>, attitudeDelta: number, forceStatus?: DiplomaticStatus) => void;
  spawnExpedition: (empire: Exclude<FactionId, 'liberation'>, regiments: number) => string;
  reinforceLiberation: (regiments: number) => void;
}

export interface DiplomaticEvent {
  id: string;
  year: number;
  kicker: string;
  title: string;
  description: string;
  choices: EventChoice[];
}

export interface BattleResult {
  fromId: string;
  toId: string;
  attacker: FactionId;
  defender: FactionId;
  attackerWon: boolean;
  attackerLosses: number;
  defenderLosses: number;
  ambushTriggered: boolean;
  summary: string;
}

export interface CampaignState {
  screen: GameScreen;
  victory: boolean;
  endReason: string;
  year: number;
  turn: number;
  ap: number;
  maxAp: number;
  food: number;
  netFoodPerYear: number;
  morale: number;
  leverage: number;
  score: number;
  selectedRegionId: string | null;
  marchSourceId: string | null;
  regions: Record<string, RegionState>;
  empires: Record<Exclude<FactionId, 'liberation'>, EmpireState>;
  activeEvent: DiplomaticEvent | null;
  lastChronicle: string;
  battlesWon: number;
  pactsSigned: number;
  rivalriesSown: number;
  canProclaimIndependence: boolean;
  independenceHint: string;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    year: number;
    ap: number;
    food: number;
    morale: number;
    leverage: number;
    controlledRegions: number;
    diversifiedRegions: number;
    canProclaim: boolean;
    player: { x: number; y: number };
    [key: string]: unknown;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startCampaign(): void;
  endTurn(): void;
  selectRegion(id: string): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

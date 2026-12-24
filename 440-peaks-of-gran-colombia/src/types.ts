export type RegionId = 'venezuela' | 'new_granada' | 'quito' | 'peru';

export type CityId =
  | 'caracas'
  | 'angostura'
  | 'cartagena'
  | 'tunja'
  | 'bogota'
  | 'popayan'
  | 'quito'
  | 'guayaquil'
  | 'lima';

export type OwnerType = 'republic' | 'royalist' | 'rebel';

export type RouteTerrain = 'valley' | 'high_pass' | 'river' | 'cliff_shortcut';

export type HazardType = 'blizzard' | 'flood' | 'cliff';

export type CoalitionType = 'creole' | 'mestizo' | 'indigenous';

export type ScreenMode = 'title' | 'playing' | 'gameover';

export interface CityDef {
  id: CityId;
  name: string;
  region: RegionId;
  nx: number; // normalized X on 2048x1024 map
  ny: number; // normalized Y on 2048x1024 map
  isCapital?: boolean;
  initialOwner: OwnerType;
  initialGarrison: number;
  supplyYield: number;
}

export interface CityState extends CityDef {
  owner: OwnerType;
  garrison: number;
  skirmishTimer: number;
  inkPulse: number; // 0..1 visual feedback
}

export interface RegionState {
  id: RegionId;
  name: string;
  unrest: number; // 0..100
  mountainIsolation: number; // higher = harder to centralize
  coalitions: Record<CoalitionType, boolean>;
  envoyCooldown: number;
}

export interface RouteDef {
  id: string;
  from: CityId;
  to: CityId;
  name: string;
  terrain: RouteTerrain;
  travelTime: number; // seconds at 1x speed
  supplyCost: number;
  hazardRisk: HazardType;
}

export interface ActiveHazard {
  id: string;
  routeId: string;
  type: HazardType;
  remaining: number;
  duration: number;
}

export interface ColumnUnit {
  id: string;
  faction: 'republic' | 'royalist' | 'envoy';
  from: CityId;
  to: CityId;
  routeId: string;
  progress: number; // 0..1
  duration: number;
  strength: number;
  supply: number;
  maxSupply: number;
  hazardHit: HazardType | null;
  braced: boolean;
}

export interface DecreeOption {
  title: string;
  description: string;
  effectsSummary: string;
  cohesionDelta: number;
  unrestDelta: number;
  supplyDelta: number;
  supplyRateBonus: number;
  combatBonus: number;
  federalShift: number; // +1 federal, -1 centralized
}

export interface ConstitutionalDecree {
  id: string;
  year: number;
  title: string;
  prompt: string;
  federal: DecreeOption;
  centralized: DecreeOption;
}

export interface GameSnapshot {
  screen: ScreenMode;
  year: number;
  supply: number;
  cohesion: number;
  score: number;
  lives: number;
  liberatedCount: number;
  totalCities: number;
  paused: boolean;
  speed: 1 | 2;
  victory: boolean;
  endReason: string;
  federalBalance: number;
  selectedCityId: CityId;
  pendingDecree: ConstitutionalDecree | null;
  activeHazardCount: number;
  columnCount: number;
  player: {
    x: number;
    y: number;
    city: CityId;
  };
}

export interface GameHandle {
  state: GameSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startCampaign(): void;
  restartCampaign(): void;
  selectCity(id: CityId): void;
  dispatchColumn(from: CityId, to: CityId): boolean;
  rallyCoalition(region: RegionId, type: CoalitionType): boolean;
  sendEnvoy(region: RegionId): boolean;
  braceHazard(): boolean;
  chooseDecree(choice: 'federal' | 'centralized'): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

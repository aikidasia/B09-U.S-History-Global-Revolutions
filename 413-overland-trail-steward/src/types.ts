export type GameScreen = 'title' | 'outfitting' | 'playing' | 'gameover';

export type PaceMode = 'steady' | 'grueling' | 'halt';
export type RationMode = 'filling' | 'meager' | 'bare';
export type DepartureWindowId = 'early_spring' | 'mid_spring' | 'late_spring';

export type SeasonBand = 'spring' | 'summer' | 'autumn' | 'october_snow';
export type WeatherType =
  | 'Spring Rain'
  | 'Clear Prairie'
  | 'Summer Heat'
  | 'Dust Squall'
  | 'Autumn Chill'
  | 'October Snow';

export type RegionId =
  | 'prairie'
  | 'river_valleys'
  | 'high_plains'
  | 'mountain_passes'
  | 'oregon_valley';

export interface CargoManifest {
  flour: number;      // lbs (1 lb per unit)
  water: number;      // gallons (8 lbs per unit)
  axles: number;      // spare axles (45 lbs each)
  tradeGoods: number; // crates (25 lbs each)
  herbs: number;      // bundles (4 lbs each)
}

export interface CargoItemDef {
  key: keyof CargoManifest;
  label: string;
  unit: string;
  weightPerUnit: number;
  costPerUnit: number;
  step: number;
  min: number;
  max: number;
  hint: string;
}

export interface DepartureOption {
  id: DepartureWindowId;
  label: string;
  startDayOfYear: number; // Day of year (e.g. 91 = Apr 1)
  dateLabel: string;
  description: string;
  riverRiskBonus: number;
}

export interface RegionDef {
  id: RegionId;
  name: string;
  startMile: number;
  endMile: number;
  baseElevation: number;
  peakElevation: number;
  tintHex: number;
}

export interface TerritoryZone {
  id: string;
  name: string;
  nations: string;
  startMile: number;
  endMile: number;
  treatyNote: string;
  bisonDensity: number; // 0..1
  color: string;
}

export type EncounterCategory = 'river' | 'diplomacy' | 'hazard' | 'survival' | 'ecology';

export interface EventChoice {
  id: string;
  label: string;
  description: string;
  costBadge?: string;
  disabled?: boolean;
  disabledReason?: string;
}

export interface ActiveEncounter {
  id: string;
  category: EncounterCategory;
  title: string;
  body: string;
  choices: EventChoice[];
  riverWaterDepth?: number;
  territoryId?: string;
}

export interface ImpactMetrics {
  treatyRespect: number;     // 0..100 (higher = better)
  bisonDisruption: number;   // 0..100 (lower = better)
  grazingFootprint: number;  // 0..100 (lower = better)
  loggedTerritories: string[];
  diplomaticAlliances: number;
}

export interface FinalReport {
  won: boolean;
  headline: string;
  reason: string;
  arrivalDate: string;
  milesTraveled: number;
  daysElapsed: number;
  survivalScore: number;
  stewardshipScore: number;
  totalScore: number;
  grade: string;
  reflection: string;
}

export interface TrailState {
  screen: GameScreen;
  score: number;
  lives: number;
  player: {
    miles: number;
    elevation: number;
    health: number;
    morale: number;
    wagonCondition: number;
  };
  dayOfYear: number;
  daysElapsed: number;
  dateLabel: string;
  season: SeasonBand;
  weather: WeatherType;
  region: RegionDef;
  territory: TerritoryZone;
  departureWindow: DepartureWindowId;
  pace: PaceMode;
  rations: RationMode;
  cargo: CargoManifest;
  payloadWeight: number;
  maxCapacity: number;
  budgetRemaining: number;
  overlayEnabled: boolean;
  cargoDrawerOpen: boolean;
  paused: boolean;
  fragilePatch: boolean;
  riverApproaching: boolean;
  bisonNearby: boolean;
  settlementNearby: boolean;
  landmarkNearby: boolean;
  impact: ImpactMetrics;
  activeEncounter: ActiveEncounter | null;
  report: FinalReport | null;
  lastToast: string;
}

export interface SavedLedger {
  schemaVersion: number;
  bestScore: number;
  expeditionsCompleted: number;
  bestGrade: string;
}

export interface GameHandle {
  state: TrailState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  setOverlay(enabled: boolean): void;
  startQuickJourney(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

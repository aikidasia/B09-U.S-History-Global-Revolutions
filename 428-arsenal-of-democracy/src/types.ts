export type ScreenMode = 'title' | 'playing' | 'gameover';

export type ProductType = 'car' | 'truck' | 'bomber' | 'ship' | 'depot';

export type RationLevel = 'light' | 'standard' | 'strict';

export interface MaterialCost {
  steel: number;
  aluminum: number;
  rubber: number;
}

export interface ProductSpec {
  id: ProductType;
  label: string;
  shortLabel: string;
  spriteKey: string;
  retoolCost: MaterialCost;
  unitCost: MaterialCost;
  retoolSeconds: number;
  buildSeconds: number;
  workersNeeded: number;
  warUnit: boolean;
  scoreValue: number;
  description: string;
}

export interface BayConfig {
  id: number;
  name: string;
  shortName: string;
  x: number;
  y: number;
  width: number;
  height: number;
  initialProduct: ProductType;
  allowedProducts: ProductType[];
}

export interface BayState {
  id: number;
  name: string;
  shortName: string;
  product: ProductType;
  retoolingTo: ProductType | null;
  retoolProgress: number; // 0..1
  buildProgress: number; // 0..1
  unitsBuilt: number;
  assignedWorkers: number;
  workersNeeded: number;
  efficiency: number; // 0..1.5+
  stalledReason: string | null;
}

export interface ConvoyOrder {
  id: number;
  title: string;
  dueMonth: number; // 0..59 (Jan 1939 = 0, Dec 1943 = 59)
  requiredTrucks: number;
  requiredBombers: number;
  requiredShips: number;
  deliveredTrucks: number;
  deliveredBombers: number;
  deliveredShips: number;
  completed: boolean;
  missed: boolean;
}

export interface MilestoneEvent {
  month: number;
  title: string;
  body: string;
  unlocksFepc?: boolean;
  haltsCivilianCars?: boolean;
}

export interface InspectionZone {
  id: number;
  label: string;
  reading: string;
  isFlawed: boolean;
}

export interface InspectionChallenge {
  unitNumber: number;
  unitLabel: string;
  bayId: number;
  zones: InspectionZone[];
}

export interface PersistedRecord {
  bestScore: number;
  bestGrade: string;
  campaignsWon: number;
}

export interface SimulationState {
  screen: ScreenMode;
  paused: boolean;
  speed: 1 | 2;
  elapsedSeconds: number;
  monthFloat: number; // 0..60
  currentMonth: number; // 0..59
  year: number;
  monthIndex: number; // 0..11
  timeOfDay: number; // 0..1 (0.0-0.55 day, 0.55-1.0 night)
  isNight: boolean;
  nightShiftsActive: boolean;

  steel: number;
  aluminum: number;
  rubber: number;
  morale: number; // 0..100
  readiness: number; // 0..100
  score: number;

  trainedWorkers: number;
  maxWorkers: number;
  fepcUnlocked: boolean;
  fepcLevel: number; // 0..2
  civilianAutoHalted: boolean;
  rationLevel: RationLevel;

  scrapDriveCooldown: number; // seconds remaining
  trainWorkerCooldown: number; // seconds remaining

  shipsLaunched: number;
  bombersBuilt: number;
  trucksBuilt: number;
  carsBuilt: number;
  totalWarUnits: number;
  inspectionsPassed: number;
  inspectionsTotal: number;
  convoysDelivered: number;
  convoysTotal: number;

  selectedBayId: number | null;
  bays: BayState[];
  activeConvoy: ConvoyOrder | null;
  activeDispatch: MilestoneEvent | null;
  dispatchTimer: number;
  pendingInspection: InspectionChallenge | null;

  outcome: 'none' | 'victory' | 'defeat';
  grade: string;
  outcomeSummary: string;
}

export interface GameHandle {
  state: {
    screen: ScreenMode;
    score: number;
    lives: number;
    player: { x: number; y: number };
    year: number;
    month: number;
    steel: number;
    aluminum: number;
    rubber: number;
    morale: number;
    readiness: number;
    shipsLaunched: number;
    bombersBuilt: number;
    trucksBuilt: number;
    convoysDelivered: number;
    nightShiftsActive: boolean;
    pendingInspection: boolean;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  selectBay(bayId: number): void;
  retoolBay(bayId: number, product: ProductType): boolean;
  triggerScrapDrive(): boolean;
  trainWelders(): boolean;
  enactFepc(): boolean;
  toggleNightShifts(): void;
  setRationLevel(level: RationLevel): void;
  resolveInspection(zoneId: number): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

export type RegionId = 'new_england' | 'middle' | 'southern';

export type CommodityId =
  | 'timber'
  | 'fish'
  | 'wheat'
  | 'iron'
  | 'tobacco'
  | 'rice'
  | 'indigo';

export type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter';

export type ShippingMode = 'legal' | 'smuggle';

export type VesselClass = 'sloop' | 'brigantine';

export interface CommodityDef {
  id: CommodityId;
  name: string;
  spriteKey: string;
  imgPath: string;
  baseValue: number;
  enumerated: boolean; // Subject to Navigation Acts / Crown customs
  warmCrop: boolean;   // Fails immediately in rocky northern soil
  viableRegions: RegionId[];
  colorHex: string;
}

export interface PortDef {
  id: string;
  name: string;
  region: RegionId;
  isCustomsHub: boolean;
  nx: number; // Normalized X on 2048x1024 Atlantic chart
  ny: number; // Normalized Y on 2048x1024 Atlantic chart
  dockOffsetX: number; // Seaward offset in chart pixels for ships
  dockOffsetY: number;
  geography: string;
  viableCommodities: CommodityId[];
  startingIndustries: CommodityId[];
}

export interface PortState {
  def: PortDef;
  industries: CommodityId[];
  warehouseLevel: number; // 1..3
  stockpile: Record<CommodityId, number>;
  productionAccum: Record<CommodityId, number>;
}

export interface VesselState {
  id: string;
  name: string;
  vesselClass: VesselClass;
  originPortId: string;
  destPortId: string;
  commodity: CommodityId | 'auto';
  mode: ShippingMode;
  // Runtime movement along route
  leg: 'to_dest' | 'to_origin';
  progress: number; // 0..1
  x: number;
  y: number;
  angle: number;
  carrying: { commodity: CommodityId; amount: number } | null;
  statusText: string;
  interceptCooldown: number;
}

export interface PatrolState {
  id: string;
  name: string;
  waypoints: Array<{ nx: number; ny: number }>;
  segmentIndex: number;
  t: number;
  x: number;
  y: number;
  detectRadius: number;
}

export interface ContractItem {
  commodity: CommodityId;
  required: number;
  delivered: number;
}

export interface CrownContract {
  id: string;
  title: string;
  destPortId: string;
  items: ContractItem[];
  rewardGold: number;
  deadlineYear: number;
  deadlineSeasonIndex: number; // 0..3
  completed: boolean;
}

export interface GameSnapshot {
  screen: 'title' | 'playing' | 'gameover';
  score: number;
  gold: number;
  reputation: number;
  maxReputation: number;
  contractsCompleted: number;
  contractsTarget: number;
  year: number;
  season: SeasonId;
  seasonProgress: number;
  speedMultiplier: 1 | 2;
  paused: boolean;
  portsCount: number;
  vesselsCount: number;
  selectedPortId: string | null;
  selectedVesselId: string | null;
  lastFailureReason: string | null;
}

export interface GameHandle {
  state: GameSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  selectPort(portId: string | null): void;
  assignIndustry(portId: string, commodity: CommodityId): { ok: boolean; message: string };
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

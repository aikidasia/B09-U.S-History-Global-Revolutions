export type HubId =
  | 'st_louis'
  | 'cincinnati'
  | 'washington'
  | 'cairo'
  | 'nashville'
  | 'chattanooga'
  | 'richmond'
  | 'vicksburg'
  | 'atlanta'
  | 'new_orleans'
  | 'savannah'
  | 'charleston';

export type Faction = 'union' | 'confederate';

export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

export type DispatchType = 'boost_readiness' | 'priority_coal' | 'coordinate_offensive';

export interface HubDefinition {
  id: HubId;
  name: string;
  nx: number; // Normalized X (0..1) on 2048x1024 map image
  ny: number; // Normalized Y (0..1) on 2048x1024 map image
  initialFaction: Faction;
  isDepot: boolean; // Northern industrial supply/coal producer
  isTurningPoint: boolean; // Vicksburg & Atlanta
  isCapital?: boolean; // Washington & Richmond
  isPort: boolean; // New Orleans, Savannah, Charleston
  portShipOffset?: { dx: number; dy: number }; // Offshore ironclad offset in normalized coords
  roleLabel: string;
  initialSupply: number; // 0..100 (Union readiness or CSA garrison strength)
}

export interface HubState extends HubDefinition {
  faction: Faction;
  supply: number; // 0..100
  blockaded: boolean; // For coastal ports
  raidWarningTimer: number;
  highlightTimer: number;
}

export interface RailEdgeDefinition {
  id: string;
  from: HubId;
  to: HubId;
  isNorthern: boolean; // Affected by winter snows
  riverCrossing?: 'Mississippi' | 'Ohio' | 'Tennessee' | 'Potomac'; // Affected by spring floods
}

export interface RailEdgeState extends RailEdgeDefinition {
  sabotaged: boolean;
  floodedTimer: number; // > 0 means spring flood temporarily blocks/slows bridge
  repairProgress: number; // 0..1 while repair crew is working
  beingRepaired: boolean;
}

export interface TrainUnit {
  id: number;
  path: HubId[];
  segmentIndex: number;
  progress: number; // 0..1 along current segment
  cargo: 'supply' | 'munitions' | 'coal';
  haltedByCoal: boolean;
  targetHub: HubId;
  originHub: HubId;
}

export interface RepairCrewUnit {
  id: number;
  edgeId: string;
  progress: number; // 0..1
}

export interface HistoricalEvent {
  monthIndex: number; // 0 = Apr 1861, 48 = Apr 1865
  title: string;
  text: string;
}

export interface GameStateSnapshot {
  screen: 'title' | 'playing' | 'gameover';
  outcome: 'none' | 'victory' | 'defeat';
  outcomeReason: string;
  score: number;
  lives: number; // Union morale/integrity 0..100
  monthIndex: number;
  dateLabel: string;
  season: Season;
  speed: 0 | 1 | 2;
  coal: number;
  coalShortage: boolean;
  priorityRailTimer: number;
  maxSquadrons: number;
  activeBlockades: number;
  blockadePercent: number;
  unionRailMiles: number;
  csaRailMiles: number;
  csaReinforceRate: number; // 1.0 = 100%, drops by 50% on Vicksburg & Atlanta
  vicksburgCaptured: boolean;
  atlantaCaptured: boolean;
  richmondCaptured: boolean;
  unionHubsCount: number;
  totalHubsCount: number;
  trainsDelivered: number;
  railsRepaired: number;
  activeTrains: number;
  sabotagedEdges: number;
  selectedHub: HubId | null;
  player: {
    selectedHub: HubId | null;
    coal: number;
    trainsDelivered: number;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  restart(): void;
  selectHub(id: HubId | null): void;
  dispatchTrain(from: HubId, to: HubId): boolean;
  sendTelegraph(type: DispatchType): boolean;
  toggleBlockade(portId: HubId): boolean;
  repairEdge(edgeId: string): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

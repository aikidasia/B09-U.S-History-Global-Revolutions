import { CrisisSite, MapNodeConfig } from '../types';

export const MAP_WIDTH = 2048;
export const MAP_HEIGHT = 1024;

export const TOTAL_QUARTERS = 24; // Q1 1970 -> Q4 1975
export const QUARTER_DURATION_SEC = 8.0;

export const TARGET_AIR = 80;
export const TARGET_WATER = 80;
export const EMPLOYMENT_FLOOR = 40;

export const COSTS = {
  catalytic: 160,
  wastewater: 200,
  ddt: 140,
  retrofit: 220,
  fineRevenue: 140,
  containCrisis: 120,
};

export const INITIAL_NODES: MapNodeConfig[] = [
  // 3 Polluting Industrial Factories placed on the concrete riverside pads
  {
    id: 'fac_north',
    name: 'North Bend Steelworks',
    type: 'factory',
    nx: 0.34,
    ny: 0.17,
    description: 'Heavy blast furnaces emitting sulfur smog and slag runoff.',
    airImpact: 17,
    waterImpact: 14,
    jobsWeight: 22,
  },
  {
    id: 'fac_refinery',
    name: 'Valley Petro-Refinery',
    type: 'factory',
    nx: 0.24,
    ny: 0.33,
    description: 'Crude oil cracker releasing thick haze and chemical effluent.',
    airImpact: 18,
    waterImpact: 16,
    jobsWeight: 24,
  },
  {
    id: 'fac_chem',
    name: 'Riverfront Chemical Mill',
    type: 'factory',
    nx: 0.17,
    ny: 0.62,
    description: 'Solvent plant discharging untreated dyes into the main channel.',
    airImpact: 14,
    waterImpact: 17,
    jobsWeight: 20,
  },

  // 2 Highway Traffic Corridors (Catalytic Converters / Unleaded Gas)
  {
    id: 'hwy_interchange',
    name: 'Central Cloverleaf Hwy',
    type: 'highway',
    nx: 0.61,
    ny: 0.42,
    description: 'Dense commuter interchange choking the valley with leaded exhaust.',
    airImpact: 18,
    waterImpact: 0,
    jobsWeight: 0,
  },
  {
    id: 'hwy_bridge',
    name: 'South Bridge Corridor',
    type: 'highway',
    nx: 0.49,
    ny: 0.70,
    description: 'Freight highway crossing the river with heavy leaded gasoline fumes.',
    airImpact: 15,
    waterImpact: 0,
    jobsWeight: 0,
  },

  // 2 Farmland Zones (DDT / Pesticide Ban)
  {
    id: 'farm_north',
    name: 'East Ridge Orchards',
    type: 'farmland',
    nx: 0.77,
    ny: 0.24,
    description: 'Crop dusters spraying DDT that washes into valley tributaries.',
    airImpact: 0,
    waterImpact: 16,
    jobsWeight: 8,
  },
  {
    id: 'farm_south',
    name: 'Estuary Terrace Farms',
    type: 'farmland',
    nx: 0.84,
    ny: 0.50,
    description: 'Intensive fields leaking persistent pesticides into the bay.',
    airImpact: 0,
    waterImpact: 16,
    jobsWeight: 8,
  },

  // 2 Riverside Wastewater Treatment Pads
  {
    id: 'pad_south',
    name: 'Lower Bend Treatment Pad',
    type: 'treatment_pad',
    nx: 0.31,
    ny: 0.79,
    description: 'Open municipal riverside pad ready for a Wastewater Treatment Plant.',
    airImpact: 0,
    waterImpact: 0,
    jobsWeight: 0,
  },
  {
    id: 'pad_mid',
    name: 'Upper Basin Treatment Pad',
    type: 'treatment_pad',
    nx: 0.48,
    ny: 0.28,
    description: 'Mid-river municipal pad ideal for filtering upstream discharge.',
    airImpact: 0,
    waterImpact: 0,
    jobsWeight: 0,
  },

  // 2 Town Districts (Visual anchors showing community vitality)
  {
    id: 'town_central',
    name: 'Clearview Downtown',
    type: 'town',
    nx: 0.46,
    ny: 0.47,
    description: 'Metropolitan civic center monitoring smog levels and factory jobs.',
    airImpact: 0,
    waterImpact: 0,
    jobsWeight: 0,
  },
  {
    id: 'town_harbor',
    name: 'Estuary Harbor District',
    type: 'town',
    nx: 0.56,
    ny: 0.80,
    description: 'Waterfront community hoping for clean water and returning trout.',
    airImpact: 0,
    waterImpact: 0,
    jobsWeight: 0,
  },
];

export const CRISIS_SITES: CrisisSite[] = [
  { id: 'pipe_upper', name: 'Upper Bend Trunk Pipeline', nx: 0.36, ny: 0.34 },
  { id: 'pipe_mid', name: 'Mid-River Crossing Pipe', nx: 0.30, ny: 0.54 },
  { id: 'pipe_estuary', name: 'Estuary Outfall Pipeline', nx: 0.67, ny: 0.67 },
];

/** River centerline waypoints (normalized 0..1) for murky overlay & leaping trout */
export const RIVER_WAYPOINTS: Array<{ nx: number; ny: number; width: number }> = [
  { nx: 0.20, ny: 0.09, width: 42 },
  { nx: 0.25, ny: 0.17, width: 48 },
  { nx: 0.36, ny: 0.24, width: 58 },
  { nx: 0.35, ny: 0.33, width: 62 },
  { nx: 0.27, ny: 0.42, width: 64 },
  { nx: 0.27, ny: 0.51, width: 70 },
  { nx: 0.36, ny: 0.57, width: 74 },
  { nx: 0.49, ny: 0.59, width: 76 },
  { nx: 0.62, ny: 0.63, width: 82 },
  { nx: 0.72, ny: 0.72, width: 96 },
  { nx: 0.85, ny: 0.77, width: 120 },
  { nx: 0.76, ny: 0.89, width: 115 },
];

export function formatQuarter(quarterIndex: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_QUARTERS - 1, quarterIndex));
  const year = 1970 + Math.floor(clamped / 4);
  const q = (clamped % 4) + 1;
  return `Q${q} ${year}`;
}

import type { HubCity, Season, ToolId } from './types';

export const GRID_COLS = 16;
export const GRID_ROWS = 9;

export const PALETTE = {
  parchment: 0xf4ecd8,
  parchmentDark: 0xe6d8b8,
  ink: 0x2b2118,
  inkMuted: 0x5c4b3b,
  water: 0x4a6b82,
  waterDeep: 0x3b586d,
  canalWater: 0x587f99,
  ice: 0xcbe0ec,
  sage3: 0x778966, // 570ft Great Lakes plateau
  sage2: 0x8ea07a, // 420ft Genesee terrace
  sage1: 0xaab48d, // 220ft Mohawk step
  sage0: 0xc8c7a0, // 0ft Hudson valley
  brass: 0xc88a36,
  brassDark: 0x9b651d,
  wood: 0x7c502b,
  crimson: 0x9e3329,
  turnpike: 0xba9f74,
};

export const ELEVATION_FEET: Record<0 | 1 | 2 | 3, number> = {
  3: 570,
  2: 420,
  1: 220,
  0: 0,
};

export const ELEVATION_LABELS: Record<0 | 1 | 2 | 3, string> = {
  3: 'Lake Erie Plateau (570 ft)',
  2: 'Genesee Terrace (420 ft)',
  1: 'Mohawk Step (220 ft)',
  0: 'Hudson Tidewater (0 ft)',
};

export const SEASONS: Season[] = ['Spring', 'Summer', 'Fall', 'Winter'];
export const SEASON_DURATION_SEC = 18;

export const TOOL_COSTS: Record<ToolId, number> = {
  canal: 120,
  lock: 260,
  steamboat: 350,
  warehouse: 200,
  telegraph: 150,
  rail: 450,
  inspect: 0,
};

export const REPAIR_COST_BASE = 60;

export const TOOL_HINTS: Record<ToolId, string> = {
  canal: 'Dig flat canal segments across land ($120). Build Canal Locks on dashed elevation steps.',
  lock: 'Construct a wooden stepped Canal Lock ($260) on dashed elevation steps (cols 6, 10, 13).',
  steamboat: 'Deploy a paddle Steamboat fleet ($350) on Lake Erie or the Hudson River for fast $8/t transit.',
  warehouse: 'Build a stone Grain Warehouse ($200) at or next to a hub to stockpile grain for Winter freezes.',
  telegraph: 'Click an inland hub ($150) to string Morse telegraph lines east (+15% market price & early warnings).',
  rail: 'Lay all-weather iron Railroad tracks ($450) — $12/t, 2-day transit, runs right through Winter!',
  inspect: 'Click any tile to inspect elevation & route, or click a sabotaged lock to dispatch repairs ($60).',
};

export const VICTORY_TARGETS = {
  maxFreightRate: 15,
  minBoomedHubs: 3,
  minGrainDelivered: 500,
};

export const STARTING_TREASURY = 2200;

export function getColumnElevation(col: number): 0 | 1 | 2 | 3 {
  if (col <= 5) return 3;
  if (col <= 9) return 2;
  if (col <= 12) return 1;
  return 0;
}

export function isEscarpmentCol(col: number): boolean {
  return col === 6 || col === 10 || col === 13;
}

export function createInitialHubs(): HubCity[] {
  return [
    {
      id: 'chicago',
      name: 'Chicago',
      col: 1,
      row: 4,
      elevation: 3,
      role: 'grain',
      tier: 1,
      population: 1200,
      grainDelivered: 0,
      warehouses: 0,
      telegraphEast: false,
      bestCostToNY: 100,
      bestDaysToNY: 14,
    },
    {
      id: 'detroit',
      name: 'Detroit',
      col: 3,
      row: 2,
      elevation: 3,
      role: 'grain',
      tier: 1,
      population: 1800,
      grainDelivered: 0,
      warehouses: 0,
      telegraphEast: false,
      bestCostToNY: 92,
      bestDaysToNY: 13,
    },
    {
      id: 'buffalo',
      name: 'Buffalo',
      col: 5,
      row: 4,
      elevation: 3,
      role: 'inland',
      tier: 1,
      population: 2400,
      grainDelivered: 0,
      warehouses: 1,
      telegraphEast: false,
      bestCostToNY: 76,
      bestDaysToNY: 11,
    },
    {
      id: 'syracuse',
      name: 'Syracuse',
      col: 9,
      row: 4,
      elevation: 2,
      role: 'inland',
      tier: 1,
      population: 1900,
      grainDelivered: 0,
      warehouses: 0,
      telegraphEast: false,
      bestCostToNY: 48,
      bestDaysToNY: 7,
    },
    {
      id: 'albany',
      name: 'Albany',
      col: 12,
      row: 4,
      elevation: 1,
      role: 'inland',
      tier: 1,
      population: 3800,
      grainDelivered: 0,
      warehouses: 1,
      telegraphEast: false,
      bestCostToNY: 26,
      bestDaysToNY: 4,
    },
    {
      id: 'newyork',
      name: 'New York',
      col: 14,
      row: 7,
      elevation: 0,
      role: 'atlantic',
      tier: 3,
      population: 166000,
      grainDelivered: 0,
      warehouses: 2,
      telegraphEast: false,
      bestCostToNY: 0,
      bestDaysToNY: 0,
    },
  ];
}

// Telegraph eastbound chain order
export const TELEGRAPH_NEXT: Record<string, string | null> = {
  chicago: 'detroit',
  detroit: 'buffalo',
  buffalo: 'syracuse',
  syracuse: 'albany',
  albany: 'newyork',
  newyork: null,
};

// Natural water tiles: Lake Michigan/Erie (west) and Hudson River (east)
export function getTerrainType(col: number, row: number): 'land' | 'lake' | 'river' {
  // Lake Michigan inlet west of Chicago
  if (col === 0 && row >= 2 && row <= 6) return 'lake';
  // Lake Erie water corridor connecting Chicago(1,4), Detroit(3,2), Buffalo(5,4)
  if (row === 3 && col >= 1 && col <= 4) return 'lake';
  if (row === 2 && col === 4) return 'lake';
  if (row === 4 && col >= 2 && col <= 4) return 'lake';
  if (row === 5 && col >= 2 && col <= 4) return 'lake';
  if (row === 3 && col === 5) return 'lake';
  // Hudson River running south from col 14, row 1..8 down past Albany approach to New York
  if (col === 14 && row >= 1 && row <= 8) return 'river';
  if (col === 15 && row >= 7 && row <= 8) return 'river'; // NY Harbor / Atlantic
  return 'land';
}

// Pre-built initial Wagon Turnpike tiles connecting all hubs
export function isInitialTurnpike(col: number, row: number): boolean {
  // Main east-west turnpike along row 4 from Chicago(1,4) via land/ferry to Albany(12,4)
  // Actually around Lake Erie south shore (row 6) so Chicago connects by land turnpike!
  if (col === 1 && (row === 4 || row === 5 || row === 6)) return true;
  if (row === 6 && col >= 1 && col <= 5) return true;
  if (col === 5 && (row === 4 || row === 5 || row === 6)) return true;
  // Branch north to Detroit (3,2) along row 1..2
  if (col === 1 && (row === 2 || row === 3)) return true;
  if (row === 1 && col >= 1 && col <= 5) return true;
  if (col === 3 && (row === 1 || row === 2)) return true;
  if (col === 5 && (row === 1 || row === 2)) return true;
  // Buffalo(5,4) -> Syracuse(9,4) -> Albany(12,4) -> col 13 -> south to NY(14,7)
  if (row === 4 && col >= 5 && col <= 13) return true;
  if (col === 13 && row >= 4 && row <= 7) return true;
  if (col === 14 && row === 7) return true;
  return false;
}

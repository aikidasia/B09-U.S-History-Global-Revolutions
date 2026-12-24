import type {
  CargoItemDef,
  CargoManifest,
  DepartureOption,
  RegionDef,
  SeasonBand,
  TerritoryZone,
} from '../types';

export const TOTAL_TRAIL_MILES = 2000;
export const MAX_WAGON_CAPACITY_LB = 2000;
export const STARTING_BUDGET = 420;
export const OCTOBER_SNOW_DAY = 274; // October 1 (day 274)
export const HARD_WINTER_DAY = 298;  // October 25 (blizzard trap in mountain passes)

export const CARGO_ITEMS: CargoItemDef[] = [
  {
    key: 'flour',
    label: 'Flour & Provisions',
    unit: 'lb',
    weightPerUnit: 1,
    costPerUnit: 0.25,
    step: 50,
    min: 100,
    max: 1100,
    hint: 'Feeds the party daily; heavy in large amounts.',
  },
  {
    key: 'water',
    label: 'Water Barrels',
    unit: 'gal',
    weightPerUnit: 8,
    costPerUnit: 0.6,
    step: 10,
    min: 20,
    max: 120,
    hint: '8 lb/gal. Essential on the arid High Plains.',
  },
  {
    key: 'axles',
    label: 'Spare Axles & Timber',
    unit: 'sets',
    weightPerUnit: 45,
    costPerUnit: 22,
    step: 1,
    min: 0,
    max: 8,
    hint: '45 lb each. Enables thorough repairs on rough terrain.',
  },
  {
    key: 'tradeGoods',
    label: 'Trade Goods',
    unit: 'crates',
    weightPerUnit: 25,
    costPerUnit: 18,
    step: 1,
    min: 0,
    max: 12,
    hint: '25 lb each. Used for respectful treaty barter & ferries.',
  },
  {
    key: 'herbs',
    label: 'Medicinal Herbs',
    unit: 'bundles',
    weightPerUnit: 4,
    costPerUnit: 8,
    step: 1,
    min: 0,
    max: 10,
    hint: '4 lb each. Brew natural remedies to restore health.',
  },
];

export const DEFAULT_CARGO: CargoManifest = {
  flour: 550,
  water: 60,
  axles: 3,
  tradeGoods: 5,
  herbs: 4,
};

export const DEPARTURE_OPTIONS: DepartureOption[] = [
  {
    id: 'early_spring',
    label: 'Early Spring (April 1)',
    startDayOfYear: 91,
    dateLabel: 'Apr 1',
    description: 'Generous margin before October snows, but swollen rivers and spring mud raise fording risk.',
    riverRiskBonus: 0.16,
  },
  {
    id: 'mid_spring',
    label: 'Mid Spring (April 22)',
    startDayOfYear: 112,
    dateLabel: 'Apr 22',
    description: 'Balanced window: firm trails and green forage, with steady pacing needed before autumn.',
    riverRiskBonus: 0.04,
  },
  {
    id: 'late_spring',
    label: 'Late Spring (May 14)',
    startDayOfYear: 134,
    dateLabel: 'May 14',
    description: 'Low, safer rivers at first, but a tight race to cross the Mountain Passes before October snows.',
    riverRiskBonus: -0.08,
  },
];

export const REGIONS: RegionDef[] = [
  {
    id: 'prairie',
    name: 'Prairie',
    startMile: 0,
    endMile: 400,
    baseElevation: 820,
    peakElevation: 1500,
    tintHex: 0xd9e8d0,
  },
  {
    id: 'river_valleys',
    name: 'River Valleys',
    startMile: 400,
    endMile: 850,
    baseElevation: 1500,
    peakElevation: 3400,
    tintHex: 0xe6dec2,
  },
  {
    id: 'high_plains',
    name: 'High Plains',
    startMile: 850,
    endMile: 1350,
    baseElevation: 3400,
    peakElevation: 6900,
    tintHex: 0xebd4b2,
  },
  {
    id: 'mountain_passes',
    name: 'Mountain Passes',
    startMile: 1350,
    endMile: 1750,
    baseElevation: 6900,
    peakElevation: 8250,
    tintHex: 0xc8d9e6,
  },
  {
    id: 'oregon_valley',
    name: 'Oregon Valley',
    startMile: 1750,
    endMile: 2000,
    baseElevation: 5200,
    peakElevation: 420,
    tintHex: 0xcfe3cf,
  },
];

export const TERRITORIES: TerritoryZone[] = [
  {
    id: 'kaw_osage',
    name: 'Kaw & Osage Riverlands',
    nations: 'Kaw & Osage Nations',
    startMile: 0,
    endMile: 260,
    treatyNote: 'Tallgrass watershed and river crossings bordered by 1825 treaty lines.',
    bisonDensity: 0.25,
    color: '#5c8f6c',
  },
  {
    id: 'pawnee_plains',
    name: 'Pawnee Confederacy Homelands',
    nations: 'Pawnee Nation',
    startMile: 260,
    endMile: 560,
    treatyNote: 'Platte River earthlodge valleys; heavy wagon traffic strains riverside timber & grass.',
    bisonDensity: 0.65,
    color: '#889948',
  },
  {
    id: 'lakota_cheyenne',
    name: 'Lakota & Cheyenne Bison Corridor',
    nations: 'Lakota, Dakota & Cheyenne Nations',
    startMile: 560,
    endMile: 1080,
    treatyNote: 'Primary seasonal bison migration corridor; wagon ruts and overgrazing disrupt herds.',
    bisonDensity: 0.95,
    color: '#c47b34',
  },
  {
    id: 'shoshone_arapaho',
    name: 'Shoshone & Arapaho Mountain Passes',
    nations: 'Eastern Shoshone & Arapaho Nations',
    startMile: 1080,
    endMile: 1560,
    treatyNote: 'High-altitude South Pass watershed and summer hunting grounds.',
    bisonDensity: 0.45,
    color: '#4e7c96',
  },
  {
    id: 'columbia_nations',
    name: 'Cayuse, Nez Perce & Columbia Lands',
    nations: 'Cayuse, Umatilla & Nez Perce Nations',
    startMile: 1560,
    endMile: 2000,
    treatyNote: 'Blue Mountain ridges and salmon-rich Columbia tributaries.',
    bisonDensity: 0.15,
    color: '#6b5c8a',
  },
];

export interface MilestoneTrigger {
  id: string;
  mile: number;
  type: 'river' | 'diplomacy' | 'landmark';
  name: string;
  description: string;
  riverDepth?: number; // feet
  territoryId?: string;
}

export const TRAIL_MILESTONES: MilestoneTrigger[] = [
  {
    id: 'river_kansas',
    mile: 145,
    type: 'river',
    name: 'Kansas River Crossing',
    description: 'Spring runoff rushes between muddy banks. Heavy wagons risk bogging down or losing barrels in the current.',
    riverDepth: 4.1,
  },
  {
    id: 'dip_pawnee',
    mile: 330,
    type: 'diplomacy',
    name: 'Pawnee Riverlands Council',
    description: 'Pawnee scouts meet your train near the Platte meadows. Heavy wagon herds have already trampled riverside grazing plots.',
    territoryId: 'pawnee_plains',
  },
  {
    id: 'landmark_chimney',
    mile: 585,
    type: 'landmark',
    name: 'Chimney Rock & Bison Migration',
    description: 'A vast dark ribbon of Plains bison crosses the valley beneath Chimney Rock. Pushing straight through will scatter the herd.',
    territoryId: 'lakota_cheyenne',
  },
  {
    id: 'river_north_platte',
    mile: 770,
    type: 'river',
    name: 'North Platte River Ford',
    description: 'Broad, braided currents carve across sandy shoals. Local ferrymen and traders have set up rope crossings along the bend.',
    riverDepth: 4.8,
  },
  {
    id: 'dip_lakota',
    mile: 980,
    type: 'diplomacy',
    name: 'Lakota & Cheyenne Treaty Boundary',
    description: 'Painted lodgepoles mark an active summer hunting territory. Emigrant caravans have strained forage and timber along this corridor.',
    territoryId: 'lakota_cheyenne',
  },
  {
    id: 'dip_shoshone',
    mile: 1320,
    type: 'diplomacy',
    name: 'South Pass Divide & Shoshone Camp',
    description: 'At 7,500 feet across the Continental Divide, Shoshone guides know the dry cutoffs and early snow pockets ahead.',
    territoryId: 'shoshone_arapaho',
  },
  {
    id: 'river_snake',
    mile: 1550,
    type: 'river',
    name: 'Snake River Canyon Crossing',
    description: 'Cold snowmelt surges through basalt banks. A heavy payload could swamp the wagon bed in the deep channel.',
    riverDepth: 5.4,
  },
  {
    id: 'dip_columbia',
    mile: 1810,
    type: 'diplomacy',
    name: 'Blue Mountains & Cayuse Valley',
    description: 'Steep pine descents open toward the Columbia Basin. Cayuse elders offer trail knowledge and river-rafting passage.',
    territoryId: 'columbia_nations',
  },
];

// Elevation profile curve sampled across 0..2000 miles
const ELEVATION_KNOTS: Array<[number, number]> = [
  [0, 820],
  [200, 1100],
  [400, 1520],
  [600, 2650],
  [850, 3950],
  [1050, 5600],
  [1250, 6950],
  [1360, 7550], // South Pass
  [1520, 6200],
  [1680, 8150], // Blue Mountains / High Pass
  [1820, 4400],
  [1920, 1600],
  [2000, 420],  // Oregon Valley
];

export function getElevationAtMile(mile: number): number {
  const m = Math.max(0, Math.min(TOTAL_TRAIL_MILES, mile));
  for (let i = 0; i < ELEVATION_KNOTS.length - 1; i++) {
    const [m0, e0] = ELEVATION_KNOTS[i];
    const [m1, e1] = ELEVATION_KNOTS[i + 1];
    if (m >= m0 && m <= m1) {
      const t = (m - m0) / (m1 - m0);
      return Math.round(e0 + (e1 - e0) * t);
    }
  }
  return 420;
}

export function getRegionAtMile(mile: number): RegionDef {
  for (const r of REGIONS) {
    if (mile >= r.startMile && mile <= r.endMile) return r;
  }
  return REGIONS[REGIONS.length - 1];
}

export function getTerritoryAtMile(mile: number): TerritoryZone {
  for (const t of TERRITORIES) {
    if (mile >= t.startMile && mile <= t.endMile) return t;
  }
  return TERRITORIES[TERRITORIES.length - 1];
}

export function getSeasonBand(dayOfYear: number): SeasonBand {
  if (dayOfYear < 152) return 'spring';       // Before Jun 1
  if (dayOfYear < 244) return 'summer';       // Jun 1 - Aug 31
  if (dayOfYear < OCTOBER_SNOW_DAY) return 'autumn'; // Sep 1 - Sep 30
  return 'october_snow';                      // Oct 1+
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export function formatDayOfYear(dayOfYear: number): string {
  let d = Math.max(1, Math.min(365, Math.floor(dayOfYear)));
  for (let m = 0; m < 12; m++) {
    if (d <= MONTH_DAYS[m]) {
      return `${MONTH_NAMES[m]} ${d}`;
    }
    d -= MONTH_DAYS[m];
  }
  return 'Dec 31';
}

export function calculatePayloadWeight(cargo: CargoManifest): number {
  let total = 0;
  for (const item of CARGO_ITEMS) {
    total += cargo[item.key] * item.weightPerUnit;
  }
  return Math.round(total);
}

export function calculateManifestCost(cargo: CargoManifest): number {
  let total = 0;
  for (const item of CARGO_ITEMS) {
    total += cargo[item.key] * item.costPerUnit;
  }
  return Math.round(total);
}

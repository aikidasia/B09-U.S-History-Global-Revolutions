import { BayConfig, ConvoyOrder, MilestoneEvent, ProductSpec, ProductType } from './types';

export const WORLD_WIDTH = 2048;
export const WORLD_HEIGHT = 1024;

export const MONTHS = [
  'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC',
] as const;

export const TOTAL_MONTHS = 60; // Jan 1939 (0) to Dec 1943 (59)
export const SECONDS_PER_MONTH = 3.2; // ~192s at 1x, ~96s at 2x
export const DAY_NIGHT_CYCLE_SECONDS = 18; // Full day/night cycle every 18s

export const PRODUCTS: Record<ProductType, ProductSpec> = {
  car: {
    id: 'car',
    label: 'Civilian Coupe',
    shortLabel: 'Cars',
    spriteKey: 'unit_car',
    retoolCost: { steel: 10, aluminum: 0, rubber: 5 },
    unitCost: { steel: 8, aluminum: 2, rubber: 4 },
    retoolSeconds: 4,
    buildSeconds: 4.5,
    workersNeeded: 3,
    warUnit: false,
    scoreValue: 15,
    description: 'Boosts Home-Front Morale (+2 per rollout). Halted in 1942.',
  },
  truck: {
    id: 'truck',
    label: 'Supply Truck',
    shortLabel: 'Trucks',
    spriteKey: 'unit_truck',
    retoolCost: { steel: 28, aluminum: 8, rubber: 14 },
    unitCost: { steel: 14, aluminum: 4, rubber: 10 },
    retoolSeconds: 5.5,
    buildSeconds: 5.2,
    workersNeeded: 4,
    warUnit: true,
    scoreValue: 50,
    description: 'Fast Lend-Lease cargo carrier. Uses Steel & Rubber.',
  },
  bomber: {
    id: 'bomber',
    label: 'Heavy Bomber',
    shortLabel: 'Bombers',
    spriteKey: 'unit_bomber',
    retoolCost: { steel: 36, aluminum: 34, rubber: 16 },
    unitCost: { steel: 18, aluminum: 22, rubber: 10 },
    retoolSeconds: 7.5,
    buildSeconds: 7.4,
    workersNeeded: 6,
    warUnit: true,
    scoreValue: 120,
    description: 'Four-engine airframe. High Aluminum & skilled welder demand.',
  },
  ship: {
    id: 'ship',
    label: 'Liberty Ship',
    shortLabel: 'Ships',
    spriteKey: 'unit_liberty_ship',
    retoolCost: { steel: 55, aluminum: 14, rubber: 10 },
    unitCost: { steel: 36, aluminum: 8, rubber: 6 },
    retoolSeconds: 8.5,
    buildSeconds: 9.0,
    workersNeeded: 7,
    warUnit: true,
    scoreValue: 180,
    description: 'Massive welded merchant hull. Heavy Steel & riveter demand.',
  },
  depot: {
    id: 'depot',
    label: 'Scrap & Reclamation',
    shortLabel: 'Depot',
    spriteKey: 'unit_truck',
    retoolCost: { steel: 15, aluminum: 5, rubber: 5 },
    unitCost: { steel: 0, aluminum: 0, rubber: 0 },
    retoolSeconds: 4.5,
    buildSeconds: 6.0,
    workersNeeded: 3,
    warUnit: false,
    scoreValue: 20,
    description: 'Processes iron pots & tires into steady Steel, Alum & Rubber.',
  },
};

// Exact coordinates matching assets/backgrounds/factory_floor.png (2048 x 1024)
export const BAY_CONFIGS: BayConfig[] = [
  {
    id: 0,
    name: 'Bay 1: Auto-to-Aircraft Plant',
    shortName: 'AUTO / AIRCRAFT',
    x: 490,
    y: 245,
    width: 780,
    height: 310,
    initialProduct: 'car',
    allowedProducts: ['car', 'truck', 'bomber'],
  },
  {
    id: 1,
    name: 'Bay 2: Liberty Shipyard',
    shortName: 'LIBERTY SHIPYARD',
    x: 1555,
    y: 245,
    width: 780,
    height: 310,
    initialProduct: 'truck',
    allowedProducts: ['truck', 'ship'],
  },
  {
    id: 2,
    name: 'Bay 3: Heavy Foundry & Motor Works',
    shortName: 'HEAVY FOUNDRY',
    x: 490,
    y: 780,
    width: 780,
    height: 310,
    initialProduct: 'car',
    allowedProducts: ['car', 'truck', 'bomber'],
  },
  {
    id: 3,
    name: 'Bay 4: Rubber & Scrap Depot',
    shortName: 'SCRAP DEPOT',
    x: 1555,
    y: 780,
    width: 780,
    height: 310,
    initialProduct: 'depot',
    allowedProducts: ['depot', 'truck', 'ship'],
  },
];

export const MILESTONES: MilestoneEvent[] = [
  {
    month: 0,
    title: 'JAN 1939 — NEUTRALITY ACTS',
    body: 'Cash-and-Carry rules govern exports. Retool civilian bays early and stockpile Steel, Aluminum, and Rubber.',
  },
  {
    month: 8,
    title: 'SEP 1939 — CASH-AND-CARRY EXPANDED',
    body: 'First Allied supply convoy scheduled! Convert an auto plant to Supply Trucks or Heavy Bombers.',
  },
  {
    month: 26,
    title: 'MAR 1941 — LEND-LEASE ACT SIGNED',
    body: 'America becomes the Arsenal of Democracy. Liberty Ships and Bombers are urgently needed for Atlantic convoys.',
  },
  {
    month: 29,
    title: 'JUN 1941 — EXECUTIVE ORDER 8802 (FEPC)',
    body: 'Fair Employment Practice Committee established! Enact FEPC workforce access to eliminate labor bottlenecks.',
    unlocksFepc: true,
  },
  {
    month: 36,
    title: 'JAN 1942 — WAR PRODUCTION BOARD',
    body: 'Civilian auto production halted! Remaining car lines convert to Supply Trucks. Activate 24H Night Shifts!',
    haltsCivilianCars: true,
  },
  {
    month: 48,
    title: 'JAN 1943 — VICTORY PRODUCTION SURGE',
    body: 'Final year of mobilization! Deliver peak Liberty Ship and Bomber quotas to secure Allied victory.',
  },
];

export function buildConvoySchedule(): ConvoyOrder[] {
  return [
    {
      id: 1,
      title: 'CONVOY #1 (CASH & CARRY)',
      dueMonth: 11, // Dec 1939
      requiredTrucks: 3,
      requiredBombers: 0,
      requiredShips: 0,
      deliveredTrucks: 0,
      deliveredBombers: 0,
      deliveredShips: 0,
      completed: false,
      missed: false,
    },
    {
      id: 2,
      title: 'CONVOY #2 (ATLANTIC BRIDGE)',
      dueMonth: 23, // Dec 1940
      requiredTrucks: 4,
      requiredBombers: 1,
      requiredShips: 0,
      deliveredTrucks: 0,
      deliveredBombers: 0,
      deliveredShips: 0,
      completed: false,
      missed: false,
    },
    {
      id: 3,
      title: 'CONVOY #3 (LEND-LEASE ACT)',
      dueMonth: 35, // Dec 1941
      requiredTrucks: 4,
      requiredBombers: 2,
      requiredShips: 1,
      deliveredTrucks: 0,
      deliveredBombers: 0,
      deliveredShips: 0,
      completed: false,
      missed: false,
    },
    {
      id: 4,
      title: 'CONVOY #4 (WPB MOBILIZATION)',
      dueMonth: 47, // Dec 1942
      requiredTrucks: 5,
      requiredBombers: 3,
      requiredShips: 2,
      deliveredTrucks: 0,
      deliveredBombers: 0,
      deliveredShips: 0,
      completed: false,
      missed: false,
    },
    {
      id: 5,
      title: 'CONVOY #5 (1943 SURGE)',
      dueMonth: 59, // Dec 1943
      requiredTrucks: 6,
      requiredBombers: 4,
      requiredShips: 3,
      deliveredTrucks: 0,
      deliveredBombers: 0,
      deliveredShips: 0,
      completed: false,
      missed: false,
    },
  ];
}

import { TimeZoneDial, Vec2 } from './types';

export const WORLD_WIDTH = 1280;
export const WORLD_HEIGHT = 720;

export const PROMONTORY_POS: Vec2 = { x: 640, y: 356 };

// Central Pacific route: Sacramento (West) -> Sierra Nevada -> Promontory Summit
export const CP_WAYPOINTS: Vec2[] = [
  { x: 112, y: 392 }, // 0: Sacramento Depot
  { x: 170, y: 378 }, // 1: Auburn
  { x: 228, y: 354 }, // 2: Colfax
  { x: 286, y: 332 }, // 3: Blue Canyon (Sierra)
  { x: 344, y: 318 }, // 4: Donner Pass (Sierra)
  { x: 400, y: 336 }, // 5: Truckee (Sierra)
  { x: 454, y: 364 }, // 6: Reno
  { x: 506, y: 374 }, // 7: Winnemucca
  { x: 556, y: 368 }, // 8: Elko
  { x: 600, y: 360 }, // 9: Kelton
  { x: 640, y: 356 }, // 10: Promontory Summit
];

// Union Pacific route: Omaha (East) -> Great Plains -> Promontory Summit
export const UP_WAYPOINTS: Vec2[] = [
  { x: 1168, y: 396 }, // 0: Omaha Depot
  { x: 1112, y: 382 }, // 1: Fremont
  { x: 1054, y: 370 }, // 2: Kearney
  { x: 996, y: 362 },  // 3: North Platte
  { x: 938, y: 354 },  // 4: Julesburg
  { x: 882, y: 346 },  // 5: Cheyenne
  { x: 826, y: 356 },  // 6: Laramie
  { x: 774, y: 366 },  // 7: Rawlins
  { x: 724, y: 364 },  // 8: Green River
  { x: 680, y: 360 },  // 9: Ogden
  { x: 640, y: 356 },  // 10: Promontory Summit
];

export const CP_STATIONS: Record<number, string> = {
  1: 'Auburn',
  3: 'Donner Pass',
  5: 'Truckee',
  7: 'Winnemucca',
};

export const UP_STATIONS: Record<number, string> = {
  2: 'Kearney',
  4: 'Cheyenne',
  6: 'Laramie',
  8: 'Ogden',
};

// Segments on Central Pacific that sit in Sierra Nevada avalanche/granite territory
export const CP_MOUNTAIN_SEGMENTS = new Set<number>([1, 2, 3, 4, 5]);
export const CP_INITIAL_GRANITE = new Set<number>([2, 4, 5]);

// Mid-line siding switch segment index
export const CP_SWITCH_SEGMENT = 3;
export const UP_SWITCH_SEGMENT = 4;

export const BONUS_EVENT_TEMPLATES = [
  { title: 'Pioneer Harvest Fair!', bonusMorale: 10, bonusScore: 150 },
  { title: 'Immigrant Heritage Day!', bonusMorale: 12, bonusScore: 175 },
  { title: 'Presidential Inspection Train!', bonusMorale: 15, bonusScore: 220 },
];

export function createInitialDials(): TimeZoneDial[] {
  return [
    {
      id: 'pacific',
      label: 'Pacific (PT)',
      city: 'Sacramento',
      currentMinutes: 8 * 60 + 43, // 8:43 chaotic local sun-time
      targetMinutes: 9 * 60,       // 9:00
      locked: false,
    },
    {
      id: 'mountain',
      label: 'Mountain (MT)',
      city: 'Promontory',
      currentMinutes: 9 * 60 + 52, // 9:52
      targetMinutes: 10 * 60,      // 10:00
      locked: false,
    },
    {
      id: 'central',
      label: 'Central (CT)',
      city: 'Omaha',
      currentMinutes: 11 * 60 + 19, // 11:19
      targetMinutes: 11 * 60,       // 11:00
      locked: false,
    },
    {
      id: 'eastern',
      label: 'Eastern (ET)',
      city: 'New York',
      currentMinutes: 12 * 60 + 14, // 12:14
      targetMinutes: 12 * 60,       // 12:00
      locked: false,
    },
  ];
}

export const GAME_BALANCE = {
  initialMorale: 100,
  initialSupply: 68,
  initialDynamite: 5,
  initialTimber: 6,
  snowshedTimberCost: 2,
  dynamiteCost: 1,
  supplyTrainCooldownSec: 5.5,
  crewBuildRatePerSec: 0.14,      // ~7s per segment when supplied
  crewSupplyDrainPerSec: 4.2,
  trainSpeedSegPerSec: 1.55,
  unifiedSpeedMultiplier: 1.25,
  blastingDurationSec: 1.1,
  shovelingDurationSec: 0.7,
  avalancheIntervalSec: 16.5,
  gaugeIssueIntervalSec: 20.0,
  bonusEventIntervalSec: 24.0,
  timetableWarningIntervalSec: 22.0,
};

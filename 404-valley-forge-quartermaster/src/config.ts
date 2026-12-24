import type { DepotConfig, PatrolConfig, Vec2 } from './types';

export const WORLD_WIDTH = 1280;
export const WORLD_HEIGHT = 640;

export const VALLEY_FORGE_POS: Vec2 = { x: 470, y: 295 };
export const BRITISH_PORT_POS: Vec2 = { x: 850, y: 385 };
export const ENVOY_START_POS: Vec2 = { x: 965, y: 255 };
export const ENVOY_END_POS: Vec2 = { x: 1205, y: 195 };

export const WINTER_START_DATE = new Date(1777, 11, 19); // Dec 19, 1777
export const WINTER_TOTAL_DAYS = 182; // Through June 19, 1778
export const SECONDS_PER_DAY = 1.45; // ~4.4 min full winter

export const DEPOTS: DepotConfig[] = [
  {
    id: 'lancaster',
    name: 'Lancaster Grain Depot',
    shortName: 'Lancaster',
    cargoLabel: 'Rations',
    pos: { x: 175, y: 245 },
    directWaypoints: [
      { x: 315, y: 270 },
      { x: 470, y: 295 },
    ],
    detourWaypoints: [
      { x: 225, y: 155 },
      { x: 380, y: 155 },
      { x: 470, y: 295 },
    ],
    togglePos: { x: 275, y: 205 },
    cooldownSec: 7.5,
    rewards: {
      rations: 24,
      morale: 5,
      sanitation: 0,
      drill: 0,
    },
  },
  {
    id: 'reading',
    name: 'Reading Timber & Wool',
    shortName: 'Reading',
    cargoLabel: 'Wood & Wool',
    pos: { x: 645, y: 120 },
    directWaypoints: [
      { x: 615, y: 225 },
      { x: 470, y: 295 },
    ],
    detourWaypoints: [
      { x: 485, y: 125 },
      { x: 445, y: 215 },
      { x: 470, y: 295 },
    ],
    togglePos: { x: 545, y: 185 },
    cooldownSec: 8.5,
    rewards: {
      rations: 14,
      morale: 4,
      sanitation: 20,
      drill: 0,
    },
  },
  {
    id: 'york',
    name: 'York Munitions Forge',
    shortName: 'York',
    cargoLabel: 'Powder & Gear',
    pos: { x: 255, y: 475 },
    directWaypoints: [
      { x: 495, y: 415 },
      { x: 470, y: 295 },
    ],
    detourWaypoints: [
      { x: 225, y: 370 },
      { x: 350, y: 335 },
      { x: 470, y: 295 },
    ],
    togglePos: { x: 365, y: 410 },
    cooldownSec: 9.0,
    rewards: {
      rations: 12,
      morale: 3,
      sanitation: 0,
      drill: 15,
    },
  },
];

export const PATROLS: PatrolConfig[] = [
  {
    id: 'schuylkill',
    name: 'Schuylkill Dragoons',
    waypoints: [
      { x: 765, y: 380 },
      { x: 615, y: 355 },
      { x: 525, y: 425 },
      { x: 695, y: 465 },
    ],
    speed: 62,
    detectRadius: 68,
  },
  {
    id: 'north_raiders',
    name: 'Northern Raiders',
    waypoints: [
      { x: 825, y: 245 },
      { x: 645, y: 230 },
      { x: 585, y: 270 },
      { x: 750, y: 300 },
    ],
    speed: 58,
    detectRadius: 64,
  },
];

export const WAGON_BASE_SPEED = 86;
export const SANITATION_COST = 10;
export const SANITATION_COOLDOWN = 8.0;
export const ENVOY_COST = 12;
export const ENVOY_COOLDOWN = 14.0;
export const ENVOY_TRAVEL_TIME = 7.5;

export function formatWinterDate(dayOffset: number): string {
  const d = new Date(WINTER_START_DATE.getTime());
  d.setDate(d.getDate() + Math.floor(dayOffset));
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

import type { SeasonDef, ToolDef, TradeOffer, WindDir } from './types';

export const GRID_COLS = 10;
export const GRID_ROWS = 8;
export const TOTAL_TILES = GRID_COLS * GRID_ROWS;

export const TARGET_FERTILITY = 65; // % average topsoil needed after Season 5
export const MAX_HARDPAN_TILES = 24; // 30% of 80 plots = Dust Bowl loss
export const MULCH_DURATION = 26; // seconds of storm anchoring

export const WIND_VECTORS: Record<WindDir, { dx: number; dy: number; deg: number }> = {
  W: { dx: 1, dy: 0, deg: 0 }, // blows West -> East
  NW: { dx: 1, dy: 1, deg: 45 }, // blows NW -> SE
  SW: { dx: 1, dy: -1, deg: -45 }, // blows SW -> NE
  N: { dx: 0, dy: 1, deg: 90 }, // blows North -> South
  E: { dx: -1, dy: 0, deg: 180 }, // blows East -> West
};

export const TOOLS: ToolDef[] = [
  {
    id: 'contour',
    key: '1',
    name: 'Contour Plow',
    shortDesc: '-60% wind • traps flood water',
    cost: { hours: 1, tractor: 1 },
  },
  {
    id: 'strip',
    key: '2',
    name: 'Strip Crop',
    shortDesc: 'Yields stalks & seeds • +fertility',
    cost: { hours: 2, seeds: 2 },
  },
  {
    id: 'grass',
    key: '3',
    name: 'Cover Grass',
    shortDesc: 'Heals topsoil • reclaims hardpan',
    cost: { hours: 1, seeds: 2 },
  },
  {
    id: 'trees',
    key: '4',
    name: 'Shelterbelt',
    shortDesc: 'Blocks wind 3 tiles downwind',
    cost: { hours: 3, seeds: 3 },
  },
  {
    id: 'mulch',
    key: '5',
    name: 'Stubble Mulch',
    shortDesc: 'Instant -90% storm erosion',
    cost: { stalks: 1 },
  },
];

export const TRADES: TradeOffer[] = [
  {
    id: 'repair_for_hours',
    title: 'Pool Neighbors’ Labor',
    detail: 'Trade 2 Tractor Repairs → +6 Volunteer Hours',
    give: { tractor: 2 },
    receive: { hours: 6 },
  },
  {
    id: 'repair_for_seeds',
    title: 'Seed Co-op Overhaul',
    detail: 'Trade 2 Tractor Repairs → +6 Seeds & Saplings',
    give: { tractor: 2 },
    receive: { seeds: 6 },
  },
  {
    id: 'hours_for_stalks',
    title: 'Salvage & Bale Sorghum',
    detail: 'Trade 2 Volunteer Hours → +5 Crop Stalks',
    give: { hours: 2 },
    receive: { stalks: 5 },
  },
  {
    id: 'hours_for_scs_grant',
    title: 'SCS Demonstration Plot',
    detail: 'Trade 3 Volunteer Hours → +3 Tractor Repairs & +3 Seeds',
    give: { hours: 3 },
    receive: { tractor: 3, seeds: 3 },
  },
  {
    id: 'stalks_for_seeds',
    title: 'County Fodder Barter',
    detail: 'Trade 3 Crop Stalks → +4 Seeds & Saplings',
    give: { stalks: 3 },
    receive: { seeds: 4 },
  },
];

export const SEASONS: SeasonDef[] = [
  {
    index: 1,
    name: 'Spring 1935',
    subtitle: 'Dry Westerlies',
    duration: 38,
    windDir: 'W',
    baseWindMph: 20,
    droughtFactor: 1.0,
    allotment: { hours: 20, tractor: 10, seeds: 20, stalks: 10 },
    hazards: [
      {
        type: 'blizzard',
        startAt: 16,
        duration: 11,
        headline: 'DUST SQUALL FROM THE WEST!',
        detail: 'Bare soil is blowing away! Anchor loose plots with Stubble Mulch or plant upwind Shelterbelts.',
      },
    ],
  },
  {
    index: 2,
    name: 'Summer 1935',
    subtitle: 'Black Sunday Drought',
    duration: 40,
    windDir: 'NW',
    baseWindMph: 26,
    droughtFactor: 1.35,
    allotment: { hours: 10, tractor: 5, seeds: 10, stalks: 4 },
    hazards: [
      {
        type: 'blizzard',
        startAt: 12,
        duration: 15,
        headline: 'BLACK BLIZZARD WARNING!',
        detail: 'Northwest gales exceed 55 MPH! Deploy Stubble Mulch on exposed bare earth.',
      },
    ],
  },
  {
    index: 3,
    name: 'Autumn 1935',
    subtitle: 'Locust Skies',
    duration: 40,
    windDir: 'SW',
    baseWindMph: 22,
    droughtFactor: 1.1,
    allotment: { hours: 10, tractor: 5, seeds: 10, stalks: 4 },
    hazards: [
      {
        type: 'locust',
        startAt: 10,
        duration: 14,
        headline: 'LOCUST SWARM DESCENDING!',
        detail: 'Swarms are chewing unprotected Strip Crops & Cover Grass. Shelterbelts and Mulch help buffer damage.',
      },
      {
        type: 'blizzard',
        startAt: 28,
        duration: 8,
        headline: 'AUTUMN DUST FRONT!',
        detail: 'Southwest gusts sweep across newly chewed fields.',
      },
    ],
  },
  {
    index: 4,
    name: 'Spring 1936',
    subtitle: 'Cloudburst & Gale',
    duration: 40,
    windDir: 'N',
    baseWindMph: 21,
    droughtFactor: 0.9,
    allotment: { hours: 11, tractor: 6, seeds: 11, stalks: 5 },
    hazards: [
      {
        type: 'flood',
        startAt: 11,
        duration: 13,
        headline: 'FLASH FLOOD TORRENT!',
        detail: 'Heavy rains gouge bare soil—but Contour Plows and Strip Crops trap the water and surge in fertility!',
      },
      {
        type: 'blizzard',
        startAt: 29,
        duration: 8,
        headline: 'NORTHERN DRY GALE!',
        detail: 'Fast northern winds test your shelterbelt rows.',
      },
    ],
  },
  {
    index: 5,
    name: 'Summer 1936',
    subtitle: 'The Final Reckoning',
    duration: 42,
    windDir: 'W',
    baseWindMph: 28,
    droughtFactor: 1.3,
    allotment: { hours: 12, tractor: 6, seeds: 12, stalks: 6 },
    hazards: [
      {
        type: 'blizzard',
        startAt: 8,
        duration: 13,
        headline: 'GREAT BLACK BLIZZARD!',
        detail: 'Hold the topsoil! Reach 65%+ average fertility by season end to save the farm.',
      },
      {
        type: 'locust',
        startAt: 25,
        duration: 7,
        headline: 'LATE SUMMER LOCUSTS!',
        detail: 'A final swarm tests your restored cover grass and crops.',
      },
      {
        type: 'flood',
        startAt: 34,
        duration: 6,
        headline: 'HARVEST CLOUDBURST!',
        detail: 'Final heavy rain rewards terraced contour fields!',
      },
    ],
  },
];

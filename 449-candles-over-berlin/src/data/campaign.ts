import { CheckpointConfig, CityConfig, NodeId } from '../types';

export const WORLD_WIDTH = 1280;
export const WORLD_HEIGHT = 720;

// Berlin Wall vertical barrier corridor (styled inset on northwest side of Central Europe map)
export const WALL_X = 270;

export const CITY_CONFIGS: CityConfig[] = [
  {
    id: 'warsaw',
    name: 'Warsaw',
    subtitle: 'Solidarity & Round Table Reforms',
    x: 925,
    y: 195,
    targets: ['leipzig', 'bornholmer'],
    initialPressure: 36,
    hotkey: '4',
  },
  {
    id: 'budapest',
    name: 'Budapest',
    subtitle: 'Iron Curtain Border Opening',
    x: 845,
    y: 495,
    targets: ['prague', 'leipzig'],
    initialPressure: 42,
    hotkey: '5',
  },
  {
    id: 'prague',
    name: 'Prague',
    subtitle: 'Civic Forum Candlelight Vigils',
    x: 640,
    y: 415,
    targets: ['leipzig', 'oberbaum'],
    initialPressure: 28,
    hotkey: '6',
  },
  {
    id: 'leipzig',
    name: 'Leipzig',
    subtitle: 'Monday Peaceful Demonstrations',
    x: 525,
    y: 255,
    targets: ['bornholmer', 'charlie', 'oberbaum'],
    initialPressure: 48,
    hotkey: '7',
  },
];

export const CHECKPOINT_CONFIGS: CheckpointConfig[] = [
  {
    id: 'bornholmer',
    name: 'Bornholmer Str.',
    shortName: 'Bornholmer',
    subtitle: 'Northern Berlin Crossing',
    x: WALL_X,
    y: 212,
    openThreshold: 100,
    hotkey: '1',
  },
  {
    id: 'charlie',
    name: 'Checkpoint Charlie',
    shortName: 'Charlie',
    subtitle: 'Central Allied Crossing',
    x: WALL_X,
    y: 362,
    openThreshold: 100,
    hotkey: '2',
  },
  {
    id: 'oberbaum',
    name: 'Oberbaum Bridge',
    shortName: 'Oberbaum',
    subtitle: 'Spree River Crossing',
    x: WALL_X,
    y: 512,
    openThreshold: 100,
    hotkey: '3',
  },
];

export interface RouteEdge {
  from: NodeId;
  to: NodeId;
}

export const DOMINO_ROUTES: RouteEdge[] = [
  { from: 'warsaw', to: 'leipzig' },
  { from: 'warsaw', to: 'bornholmer' },
  { from: 'budapest', to: 'prague' },
  { from: 'budapest', to: 'leipzig' },
  { from: 'prague', to: 'leipzig' },
  { from: 'prague', to: 'oberbaum' },
  { from: 'leipzig', to: 'bornholmer' },
  { from: 'leipzig', to: 'charlie' },
  { from: 'leipzig', to: 'oberbaum' },
];

export const HISTORICAL_PHASES = [
  { minMomentum: 0, label: 'GLASNOST & BORDER SIGNALS' },
  { minMomentum: 22, label: 'HUNGARY OPENS THE BORDER' },
  { minMomentum: 45, label: 'LEIPZIG MONDAY VIGILS' },
  { minMomentum: 70, label: 'CROWDS CONVERGE ON BERLIN' },
  { minMomentum: 90, label: 'NOV 9 · NIGHT OF THE FALL' },
];

export const HISTORICAL_DISPATCHES: { threshold: number; tag: string; text: string }[] = [
  {
    threshold: 8,
    tag: 'MOSCOW',
    text: 'Glasnost & Perestroika signals confirm non-intervention across Eastern capitals.',
  },
  {
    threshold: 22,
    tag: 'BUDAPEST',
    text: 'Hungary opens its western frontier—thousands of East Germans cross peacefully.',
  },
  {
    threshold: 38,
    tag: 'WARSAW',
    text: 'Solidarity civic leaders broadcast support for peaceful reforms across the bloc.',
  },
  {
    threshold: 52,
    tag: 'LEIPZIG',
    text: '70,000 candlelit demonstrators march around St. Nicholas Church without violence.',
  },
  {
    threshold: 68,
    tag: 'PRAGUE',
    text: 'Civic vigils illuminate Wenceslas Square as border reform momentum accelerates.',
  },
  {
    threshold: 84,
    tag: 'BERLIN',
    text: 'Evening press briefing announces immediate travel freedoms—crowds gather at every gate!',
  },
];

export const ACTION_COSTS = {
  coordinate_march: 20,
  spark_breakthrough: 35,
  reroute_marchers: 15,
  diplomatic_gesture: 25,
} as const;

export function formatHistoricalDate(dayProgress: number): string {
  // Maps 0..60 days from SEP 10, 1989 to NOV 9, 1989
  const clamped = Math.max(0, Math.min(60, Math.floor(dayProgress)));
  if (clamped <= 20) {
    return `SEP ${10 + clamped}, 1989`;
  }
  if (clamped <= 51) {
    return `OCT ${clamped - 20}, 1989`;
  }
  return `NOV ${clamped - 51}, 1989`;
}

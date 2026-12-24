import type {
  CrossingId,
  CustomsConfig,
  JunctionConfig,
  StationConfig,
  StationId,
  Vec2,
} from '../types';

export const WORLD_WIDTH = 1280;
export const WORLD_HEIGHT = 720;

export const HEADWORKS_POS: Vec2 = { x: 638, y: 176 };

// Gently meandering 1947 administrative boundary line from north to south
export const BORDER_LINE: Vec2[] = [
  { x: 646, y: 80 },
  { x: 642, y: 135 },
  { x: 638, y: 176 },
  { x: 648, y: 245 },
  { x: 642, y: 318 },
  { x: 632, y: 405 },
  { x: 638, y: 492 },
  { x: 648, y: 565 },
  { x: 640, y: 632 },
];

// Verana River feeding down from northern highlands to the Headworks
export const MAIN_RIVER_POINTS: Vec2[] = [
  { x: 604, y: 78 },
  { x: 616, y: 112 },
  { x: 630, y: 146 },
  { x: 638, y: 176 },
];

// West Dominion Irrigation Canal branching west from Headworks
export const WEST_CANAL_POINTS: Vec2[] = [
  { x: 638, y: 176 },
  { x: 560, y: 192 },
  { x: 472, y: 214 },
  { x: 376, y: 246 },
  { x: 278, y: 280 },
  { x: 162, y: 304 },
  { x: 68, y: 318 },
];

// East Republic Irrigation Canal branching east from Headworks
export const EAST_CANAL_POINTS: Vec2[] = [
  { x: 638, y: 176 },
  { x: 718, y: 190 },
  { x: 808, y: 212 },
  { x: 904, y: 244 },
  { x: 1002, y: 278 },
  { x: 1118, y: 302 },
  { x: 1212, y: 316 },
];

// Short southern tailwater channel below headworks
export const TAILWATER_POINTS: Vec2[] = [
  { x: 638, y: 176 },
  { x: 636, y: 222 },
  { x: 626, y: 262 },
];

export const STATIONS: StationConfig[] = [
  { id: 'westgate', name: 'Westgate', side: 'west', x: 178, y: 222, targetStationId: 'valenford' },
  { id: 'bracken', name: 'Bracken', side: 'west', x: 148, y: 404, targetStationId: 'kestrel' },
  { id: 'oakhaven', name: 'Oakhaven', side: 'west', x: 192, y: 556, targetStationId: 'marlow' },
  { id: 'valenford', name: 'Valenford', side: 'east', x: 1102, y: 222, targetStationId: 'westgate' },
  { id: 'kestrel', name: 'Kestrel', side: 'east', x: 1132, y: 404, targetStationId: 'bracken' },
  { id: 'marlow', name: 'Marlow', side: 'east', x: 1088, y: 556, targetStationId: 'oakhaven' },
];

export const JUNCTIONS: JunctionConfig[] = [
  { id: 'west_jct', name: 'West Junction', side: 'west', x: 422, y: 404 },
  { id: 'east_jct', name: 'East Junction', side: 'east', x: 858, y: 404 },
];

export const CUSTOMS_POSTS: CustomsConfig[] = [
  { id: 'north_customs', name: 'North Crossing', x: 642, y: 318 },
  { id: 'south_customs', name: 'South Crossing', x: 638, y: 492 },
];

export function getStationConfig(id: StationId): StationConfig {
  const found = STATIONS.find((s) => s.id === id);
  if (!found) throw new Error(`Unknown station: ${id}`);
  return found;
}

// Rail track segments for drawing the crisp railway network
export interface RailSegment {
  id: string;
  points: Vec2[];
  crossingId?: CrossingId;
  side?: 'west' | 'east';
}

export const RAIL_SEGMENTS: RailSegment[] = [
  // West stations -> West Junction
  {
    id: 'w_north',
    points: [
      { x: 178, y: 222 },
      { x: 292, y: 244 },
      { x: 368, y: 314 },
      { x: 422, y: 404 },
    ],
  },
  {
    id: 'w_central',
    points: [
      { x: 148, y: 404 },
      { x: 280, y: 404 },
      { x: 422, y: 404 },
    ],
  },
  {
    id: 'w_south',
    points: [
      { x: 192, y: 556 },
      { x: 302, y: 536 },
      { x: 372, y: 474 },
      { x: 422, y: 404 },
    ],
  },
  // Cross-border North Corridor (West Jct -> North Customs -> East Jct)
  {
    id: 'cross_north_w',
    crossingId: 'north_customs',
    side: 'west',
    points: [
      { x: 422, y: 404 },
      { x: 492, y: 342 },
      { x: 564, y: 320 },
      { x: 642, y: 318 },
    ],
  },
  {
    id: 'cross_north_e',
    crossingId: 'north_customs',
    side: 'east',
    points: [
      { x: 642, y: 318 },
      { x: 720, y: 320 },
      { x: 788, y: 342 },
      { x: 858, y: 404 },
    ],
  },
  // Cross-border South Corridor (West Jct -> South Customs -> East Jct)
  {
    id: 'cross_south_w',
    crossingId: 'south_customs',
    side: 'west',
    points: [
      { x: 422, y: 404 },
      { x: 492, y: 468 },
      { x: 564, y: 490 },
      { x: 638, y: 492 },
    ],
  },
  {
    id: 'cross_south_e',
    crossingId: 'south_customs',
    side: 'east',
    points: [
      { x: 638, y: 492 },
      { x: 716, y: 490 },
      { x: 788, y: 468 },
      { x: 858, y: 404 },
    ],
  },
  // East Junction -> East stations
  {
    id: 'e_north',
    points: [
      { x: 858, y: 404 },
      { x: 912, y: 314 },
      { x: 988, y: 244 },
      { x: 1102, y: 222 },
    ],
  },
  {
    id: 'e_central',
    points: [
      { x: 858, y: 404 },
      { x: 1000, y: 404 },
      { x: 1132, y: 404 },
    ],
  },
  {
    id: 'e_south',
    points: [
      { x: 858, y: 404 },
      { x: 908, y: 474 },
      { x: 978, y: 536 },
      { x: 1088, y: 556 },
    ],
  },
];

function sampleCatmullRom(points: Vec2[], samplesPerSeg = 14): Vec2[] {
  if (points.length < 2) return points.slice();
  const out: Vec2[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    for (let s = 0; s < samplesPerSeg; s++) {
      const t = s / samplesPerSeg;
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
      const y =
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
      out.push({ x, y });
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

export function buildSmoothPolyline(points: Vec2[], samplesPerSeg = 12): Vec2[] {
  return sampleCatmullRom(points, samplesPerSeg);
}

export function buildTrainRoute(
  originId: StationId,
  destId: StationId,
  crossingId: CrossingId
): { waypoints: Vec2[]; crossingIndex: number } {
  const origin = getStationConfig(originId);
  const segById = (id: string) => {
    const s = RAIL_SEGMENTS.find((r) => r.id === id);
    if (!s) throw new Error(`Missing rail segment: ${id}`);
    return s.points;
  };

  const stationToJct: Record<StationId, Vec2[]> = {
    westgate: segById('w_north'),
    bracken: segById('w_central'),
    oakhaven: segById('w_south'),
    valenford: segById('e_north').slice().reverse(),
    kestrel: segById('e_central').slice().reverse(),
    marlow: segById('e_south').slice().reverse(),
  };

  const jctToStation: Record<StationId, Vec2[]> = {
    westgate: segById('w_north').slice().reverse(),
    bracken: segById('w_central').slice().reverse(),
    oakhaven: segById('w_south').slice().reverse(),
    valenford: segById('e_north'),
    kestrel: segById('e_central'),
    marlow: segById('e_south'),
  };

  const leg1 = buildSmoothPolyline(stationToJct[originId], 10);

  let cross1: Vec2[];
  let cross2: Vec2[];
  if (origin.side === 'west') {
    if (crossingId === 'north_customs') {
      cross1 = buildSmoothPolyline(segById('cross_north_w'), 10);
      cross2 = buildSmoothPolyline(segById('cross_north_e'), 10);
    } else {
      cross1 = buildSmoothPolyline(segById('cross_south_w'), 10);
      cross2 = buildSmoothPolyline(segById('cross_south_e'), 10);
    }
  } else {
    if (crossingId === 'north_customs') {
      cross1 = buildSmoothPolyline(segById('cross_north_e').slice().reverse(), 10);
      cross2 = buildSmoothPolyline(segById('cross_north_w').slice().reverse(), 10);
    } else {
      cross1 = buildSmoothPolyline(segById('cross_south_e').slice().reverse(), 10);
      cross2 = buildSmoothPolyline(segById('cross_south_w').slice().reverse(), 10);
    }
  }

  const leg3 = buildSmoothPolyline(jctToStation[destId], 10);

  const combined: Vec2[] = [
    ...leg1,
    ...cross1.slice(1),
  ];
  const crossingIndex = combined.length - 1;
  combined.push(...cross2.slice(1), ...leg3.slice(1));

  return { waypoints: combined, crossingIndex };
}

import { MapNode, RoadEdge } from './types';

export const WORLD_WIDTH = 1600;
export const WORLD_HEIGHT = 900;

export const GARAGE_POS = { x: 785, y: 475 };

export const MAP_NODES: MapNode[] = [
  // 6 Glowing Church Pickup Hubs
  { id: 'holt', name: 'Holt St. Baptist', shortName: 'Holt St.', kind: 'church', x: 350, y: 545 },
  { id: 'first_baptist', name: 'First Baptist', shortName: 'First Bapt.', kind: 'church', x: 645, y: 260 },
  { id: 'dexter', name: 'Dexter Ave. Hub', shortName: 'Dexter Ave.', kind: 'church', x: 960, y: 390 },
  { id: 'mt_zion', name: 'Mt. Zion A.M.E.', shortName: 'Mt. Zion', kind: 'church', x: 1185, y: 265 },
  { id: 'st_jude', name: 'St. Jude Parish', shortName: 'St. Jude', kind: 'church', x: 465, y: 745 },
  { id: 'oak_park', name: 'Oak Park Chapel', shortName: 'Oak Park', kind: 'church', x: 1215, y: 705 },

  // 4 Workplace / Downtown Drop-Off Destinations
  { id: 'downtown', name: 'Court Square', shortName: 'Court Sq.', kind: 'workplace', x: 775, y: 435 },
  { id: 'mill_district', name: 'Riverfront Mills', shortName: 'River Mills', kind: 'workplace', x: 390, y: 330 },
  { id: 'cloverdale', name: 'Cloverdale Homes', shortName: 'Cloverdale', kind: 'workplace', x: 840, y: 735 },
  { id: 'capitol_hill', name: 'Capitol Heights', shortName: 'Capitol Hts.', kind: 'workplace', x: 1365, y: 475 },

  // 8 Neighborhood Street Junctions (creating main avenues + backroad detours)
  { id: 'j_nw', name: 'West River Rd', shortName: '', kind: 'junction', x: 525, y: 385 },
  { id: 'j_nc', name: 'Monroe Ave', shortName: '', kind: 'junction', x: 825, y: 255 },
  { id: 'j_wc', name: 'Day St. Alley', shortName: '', kind: 'junction', x: 575, y: 530 },
  { id: 'j_sw', name: 'Southside Lane', shortName: '', kind: 'junction', x: 655, y: 690 },
  { id: 'j_ec', name: 'Highland Ave', shortName: '', kind: 'junction', x: 1135, y: 490 },
  { id: 'j_se', name: 'Carter Hill Rd', shortName: '', kind: 'junction', x: 1030, y: 665 },
  { id: 'j_ne', name: 'Madison Backway', shortName: '', kind: 'junction', x: 1295, y: 355 },
  { id: 'j_far_w', name: 'Mobile Rd Side', shortName: '', kind: 'junction', x: 260, y: 435 },
];

export const NODE_BY_ID: Record<string, MapNode> = Object.fromEntries(
  MAP_NODES.map((n) => [n.id, n]),
);

function makeEdge(id: string, from: string, to: string, kind: 'main' | 'backroad'): RoadEdge {
  const a = NODE_BY_ID[from];
  const b = NODE_BY_ID[to];
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  return { id, from, to, kind, length };
}

export const ROAD_EDGES: RoadEdge[] = [
  // Main Avenues (fast, direct, vulnerable to Patrol Checkpoints)
  makeEdge('e_holt_jwc', 'holt', 'j_wc', 'main'),
  makeEdge('e_jwc_down', 'j_wc', 'downtown', 'main'),
  makeEdge('e_first_down', 'first_baptist', 'downtown', 'main'),
  makeEdge('e_down_dex', 'downtown', 'dexter', 'main'),
  makeEdge('e_dex_cap', 'dexter', 'capitol_hill', 'main'),
  makeEdge('e_down_clov', 'downtown', 'cloverdale', 'main'),
  makeEdge('e_mill_jnw', 'mill_district', 'j_nw', 'main'),
  makeEdge('e_jnw_down', 'j_nw', 'downtown', 'main'),
  makeEdge('e_mtz_dex', 'mt_zion', 'dexter', 'main'),
  makeEdge('e_stj_jsw', 'st_jude', 'j_sw', 'main'),
  makeEdge('e_jsw_clov', 'j_sw', 'cloverdale', 'main'),
  makeEdge('e_oak_jse', 'oak_park', 'j_se', 'main'),
  makeEdge('e_jse_clov', 'j_se', 'cloverdale', 'main'),
  makeEdge('e_jec_cap', 'j_ec', 'capitol_hill', 'main'),

  // Neighborhood Backroads (safe detours around checkpoints)
  makeEdge('b_holt_farw', 'holt', 'j_far_w', 'backroad'),
  makeEdge('b_farw_mill', 'j_far_w', 'mill_district', 'backroad'),
  makeEdge('b_mill_first', 'mill_district', 'first_baptist', 'backroad'),
  makeEdge('b_first_jnc', 'first_baptist', 'j_nc', 'backroad'),
  makeEdge('b_jnc_mtz', 'j_nc', 'mt_zion', 'backroad'),
  makeEdge('b_jnc_dex', 'j_nc', 'dexter', 'backroad'),
  makeEdge('b_mtz_jne', 'mt_zion', 'j_ne', 'backroad'),
  makeEdge('b_jne_cap', 'j_ne', 'capitol_hill', 'backroad'),
  makeEdge('b_holt_stj', 'holt', 'st_jude', 'backroad'),
  makeEdge('b_jwc_jsw', 'j_wc', 'j_sw', 'backroad'),
  makeEdge('b_jwc_jnw', 'j_wc', 'j_nw', 'backroad'),
  makeEdge('b_jnw_first', 'j_nw', 'first_baptist', 'backroad'),
  makeEdge('b_dex_jec', 'dexter', 'j_ec', 'backroad'),
  makeEdge('b_jec_jse', 'j_ec', 'j_se', 'backroad'),
  makeEdge('b_jec_down', 'j_ec', 'downtown', 'backroad'),
  makeEdge('b_oak_cap', 'oak_park', 'capitol_hill', 'backroad'),
  makeEdge('b_jsw_down', 'j_sw', 'downtown', 'backroad'),
  makeEdge('b_jse_dex', 'j_se', 'dexter', 'backroad'),
];

export const EDGE_BY_ID: Record<string, RoadEdge> = Object.fromEntries(
  ROAD_EDGES.map((e) => [e.id, e]),
);

export function findEdgeBetween(a: string, b: string): RoadEdge | undefined {
  return ROAD_EDGES.find(
    (e) => (e.from === a && e.to === b) || (e.from === b && e.to === a),
  );
}

/**
 * Dijkstra pathfinder supporting Main Avenue preference vs. Backroad Detour mode.
 * When `useBackroads` is true, main roads (especially those with active checkpoints)
 * are heavily penalized so wagons scramble smoothly along neighborhood side streets.
 */
export function computeRoutePath(
  startId: string,
  goalId: string,
  useBackroads: boolean,
  blockedEdgeIds: Set<string>,
): string[] {
  const dist: Record<string, number> = {};
  const prev: Record<string, string | null> = {};
  const unvisited = new Set<string>(MAP_NODES.map((n) => n.id));

  for (const n of MAP_NODES) {
    dist[n.id] = Infinity;
    prev[n.id] = null;
  }
  dist[startId] = 0;

  while (unvisited.size > 0) {
    let best: string | null = null;
    let bestD = Infinity;
    for (const id of unvisited) {
      if (dist[id] < bestD) {
        bestD = dist[id];
        best = id;
      }
    }
    if (!best || best === goalId) break;
    unvisited.delete(best);

    for (const edge of ROAD_EDGES) {
      const next = edge.from === best ? edge.to : edge.to === best ? edge.from : null;
      if (!next || !unvisited.has(next)) continue;

      let weight = edge.length;
      if (useBackroads) {
        if (blockedEdgeIds.has(edge.id)) {
          weight *= 14;
        } else if (edge.kind === 'main') {
          weight *= 2.8;
        } else {
          weight *= 0.85;
        }
      } else {
        // Main avenue mode prefers main avenues
        weight *= edge.kind === 'main' ? 0.9 : 1.35;
      }

      const alt = dist[best] + weight;
      if (alt < dist[next]) {
        dist[next] = alt;
        prev[next] = best;
      }
    }
  }

  const path: string[] = [];
  let curr: string | null = goalId;
  while (curr) {
    path.unshift(curr);
    curr = prev[curr];
  }
  if (path[0] !== startId) return [startId, goalId];
  return path;
}

export interface HistoricalMilestone {
  day: number;
  id: string;
  title: string;
  description: string;
  duration: number;
  demandMultiplier: number;
  costMultiplier: number;
  breakdownMultiplier: number;
  isAlert: boolean;
}

export const HISTORICAL_MILESTONES: HistoricalMilestone[] = [
  {
    day: 32,
    id: 'taxi_revoked',
    title: 'City Revokes Minimum-Fare Taxi Permits!',
    description: 'Officials ban 10¢ solidarity cabs. Rider demand surges at church hubs — pin more carpool routes!',
    duration: 24,
    demandMultiplier: 1.28,
    costMultiplier: 1.0,
    breakdownMultiplier: 1.0,
    isAlert: true,
  },
  {
    day: 88,
    id: 'patrol_crackdown',
    title: 'Patrol Checkpoints on Main Avenues!',
    description: 'Patrols are delaying volunteer cars on main streets. Click checkpoints to scramble routes onto backroads.',
    duration: 22,
    demandMultiplier: 1.1,
    costMultiplier: 1.0,
    breakdownMultiplier: 1.05,
    isAlert: true,
  },
  {
    day: 155,
    id: 'insurance_canceled',
    title: 'Auto Insurance Policies Canceled!',
    description: 'Local insurers drop volunteer drivers. Operating costs rise — host a Sunday Rally to fund the MIA pooled policy!',
    duration: 26,
    demandMultiplier: 1.12,
    costMultiplier: 1.45,
    breakdownMultiplier: 1.0,
    isAlert: true,
  },
  {
    day: 230,
    id: 'summer_wear',
    title: 'Alabama Summer Heat & Heavy Tire Wear',
    description: '300+ volunteer vehicles are racking up miles. Run Midnight Supply Runs and keep the Mechanic Van ready!',
    duration: 24,
    demandMultiplier: 1.18,
    costMultiplier: 1.1,
    breakdownMultiplier: 1.4,
    isAlert: true,
  },
  {
    day: 315,
    id: 'final_stretch',
    title: 'Supreme Court Review Ahead — Hold Above 90%!',
    description: 'City bus revenues are collapsing. Keep every church hub moving through Day 381!',
    duration: 26,
    demandMultiplier: 1.25,
    costMultiplier: 1.15,
    breakdownMultiplier: 1.15,
    isAlert: false,
  },
];

export const ROUTE_COLORS = [
  0x1d3557, // deep navy
  0xb83b2d, // terracotta crimson
  0x2e6f56, // forest sage
  0xb9771f, // warm ochre
  0x6b3f73, // plum ink
  0x2b6e84, // river teal
];

export function formatBoycottDate(day: number): string {
  // Day 1 = Dec 5, 1955; Day 381 = Dec 20, 1956
  const start = new Date(Date.UTC(1955, 11, 5));
  start.setUTCDate(start.getUTCDate() + Math.max(0, Math.floor(day) - 1));
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  return `${months[start.getUTCMonth()]} ${start.getUTCDate()}, ${start.getUTCFullYear()}`;
}

import { GRID_COLS, GRID_ROWS } from './config';
import type { GridTile, RouteStep, TransportMode } from './types';

export interface RouteResult {
  found: boolean;
  path: RouteStep[];
  costPerTon: number;
  transitDays: number;
  dominantMode: TransportMode;
}

const DIRS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const;

// Per-tile freight cost ($/ton) and transit days calibrated so a full ~15-tile Chicago -> NY route equals:
// Wagon: ~$100/t (14d), Canal Barge: ~$10/t (5d), Steamboat: ~$8/t (3d), Rail: ~$12/t (2d)
const MODE_EDGE_COST: Record<TransportMode, number> = {
  wagon: 6.7,
  canal: 0.7,
  steamboat: 0.55,
  rail: 0.8,
};

const MODE_EDGE_DAYS: Record<TransportMode, number> = {
  wagon: 0.94,
  canal: 0.34,
  steamboat: 0.21,
  rail: 0.14,
};

function canUseWater(tile: GridTile): boolean {
  return tile.terrain === 'lake' || tile.terrain === 'river';
}

function canUseCanal(tile: GridTile): boolean {
  if (tile.hubId !== null) return true; // Hubs have canal basins / docks
  return tile.hasCanal || tile.hasLock;
}

function getAvailableModes(
  from: GridTile,
  to: GridTile,
  lakeSteamboats: number,
  riverSteamboats: number,
  isWinter: boolean
): TransportMode[] {
  const modes: TransportMode[] = [];

  // 1. Railroad (all-weather, ignores elevation locks)
  if ((from.hasRail || from.hubId !== null) && (to.hasRail || to.hubId !== null)) {
    if (from.hasRail || to.hasRail) {
      modes.push('rail');
    }
  }

  // 2. Steamboat on Lakes / Hudson River (frozen in Winter)
  if (!isWinter) {
    const bothWaterOrHub =
      (canUseWater(from) || from.hubId !== null) &&
      (canUseWater(to) || to.hubId !== null) &&
      (canUseWater(from) || canUseWater(to));
    if (bothWaterOrHub && from.elevation === to.elevation) {
      const isRiverEdge = from.terrain === 'river' || to.terrain === 'river';
      const hasFleet = isRiverEdge ? riverSteamboats > 0 : lakeSteamboats > 0;
      if (hasFleet) {
        modes.push('steamboat');
      }
    }
  }

  // 3. Canal Barge (frozen in Winter; requires undamaged Lock to cross elevation change!)
  if (!isWinter) {
    const fromWaterway = canUseCanal(from) || canUseWater(from);
    const toWaterway = canUseCanal(to) || canUseWater(to);
    const usesCanal = canUseCanal(from) || canUseCanal(to);
    if (fromWaterway && toWaterway && usesCanal) {
      if (from.elevation === to.elevation) {
        // Check neither tile is a damaged lock blocking passage
        if (!(from.hasLock && from.lockDamaged) && !(to.hasLock && to.lockDamaged)) {
          // Also disallow crossing if a tile is an escarpment step without a lock when entering from west/east?
          // Same elevation means no elevation step between from & to.
          modes.push('canal');
        }
      } else {
        // Elevation change! One of the two tiles MUST have an undamaged wooden canal lock!
        const hasWorkingLock =
          (from.hasLock && !from.lockDamaged) || (to.hasLock && !to.lockDamaged);
        if (hasWorkingLock) {
          modes.push('canal');
        }
      }
    }
  }

  // 4. Wagon Turnpike (always available on turnpike tiles, even in Winter)
  if ((from.hasTurnpike || from.hubId !== null) && (to.hasTurnpike || to.hubId !== null)) {
    if (from.hasTurnpike || to.hasTurnpike) {
      modes.push('wagon');
    }
  }

  return modes;
}

export function findBestFreightRoute(
  grid: GridTile[][],
  startCol: number,
  startRow: number,
  endCol: number,
  endRow: number,
  lakeSteamboats: number,
  riverSteamboats: number,
  isWinter: boolean
): RouteResult {
  const total = GRID_COLS * GRID_ROWS;
  const dist = new Float64Array(total).fill(Infinity);
  const days = new Float64Array(total).fill(Infinity);
  const prevIdx = new Int32Array(total).fill(-1);
  const prevMode: (TransportMode | null)[] = new Array(total).fill(null);
  const visited = new Uint8Array(total);

  const startId = startRow * GRID_COLS + startCol;
  const endId = endRow * GRID_COLS + endCol;
  dist[startId] = 0;
  days[startId] = 0;

  for (let iter = 0; iter < total; iter++) {
    let u = -1;
    let bestD = Infinity;
    for (let i = 0; i < total; i++) {
      if (!visited[i] && dist[i] < bestD) {
        bestD = dist[i];
        u = i;
      }
    }
    if (u === -1 || u === endId) break;
    visited[u] = 1;

    const uCol = u % GRID_COLS;
    const uRow = Math.floor(u / GRID_COLS);
    const fromTile = grid[uRow][uCol];

    for (const [dc, dr] of DIRS) {
      const nCol = uCol + dc;
      const nRow = uRow + dr;
      if (nCol < 0 || nCol >= GRID_COLS || nRow < 0 || nRow >= GRID_ROWS) continue;
      const v = nRow * GRID_COLS + nCol;
      if (visited[v]) continue;

      const toTile = grid[nRow][nCol];
      const modes = getAvailableModes(fromTile, toTile, lakeSteamboats, riverSteamboats, isWinter);
      if (modes.length === 0) continue;

      // Choose cheapest mode for this edge
      let bestEdgeMode: TransportMode = modes[0];
      let bestEdgeCost = MODE_EDGE_COST[bestEdgeMode];
      for (let m = 1; m < modes.length; m++) {
        const c = MODE_EDGE_COST[modes[m]];
        if (c < bestEdgeCost) {
          bestEdgeCost = c;
          bestEdgeMode = modes[m];
        }
      }

      // Small transshipment cost if switching modes (except at hubs)
      const switchPenalty =
        prevMode[u] && prevMode[u] !== bestEdgeMode && fromTile.hubId === null ? 0.45 : 0;

      const altCost = dist[u] + bestEdgeCost + switchPenalty;
      if (altCost < dist[v]) {
        dist[v] = altCost;
        days[v] = days[u] + MODE_EDGE_DAYS[bestEdgeMode];
        prevIdx[v] = u;
        prevMode[v] = bestEdgeMode;
      }
    }
  }

  if (!Number.isFinite(dist[endId])) {
    return {
      found: false,
      path: [],
      costPerTon: 100,
      transitDays: 14,
      dominantMode: 'wagon',
    };
  }

  // Reconstruct path
  const revPath: RouteStep[] = [];
  const modeCounts: Record<TransportMode, number> = {
    wagon: 0,
    canal: 0,
    steamboat: 0,
    rail: 0,
  };

  let cur = endId;
  while (cur !== -1) {
    const col = cur % GRID_COLS;
    const row = Math.floor(cur / GRID_COLS);
    const m = prevMode[cur] ?? 'wagon';
    revPath.push({ col, row, mode: m });
    if (prevIdx[cur] !== -1) {
      modeCounts[m]++;
    }
    cur = prevIdx[cur];
  }
  revPath.reverse();
  if (revPath.length > 1) {
    revPath[0].mode = revPath[1].mode;
  }

  // Determine dominant mode
  let dominantMode: TransportMode = 'wagon';
  let maxCount = -1;
  for (const m of ['canal', 'steamboat', 'rail', 'wagon'] as TransportMode[]) {
    if (modeCounts[m] > maxCount) {
      maxCount = modeCounts[m];
      dominantMode = m;
    }
  }

  // Clamp and round freight rate cleanly to realistic $8..$100/ton range
  const costPerTon = Math.max(8, Math.min(100, Math.round(dist[endId])));
  const transitDays = Math.max(2, Math.min(14, Math.round(days[endId])));

  return {
    found: true,
    path: revPath,
    costPerTon,
    transitDays,
    dominantMode,
  };
}

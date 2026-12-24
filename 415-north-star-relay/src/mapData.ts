import { NightScenario, RouteEdge, WaystationDef } from './types';

export const MAX_NIGHTS = 5;
export const TOTAL_TRAVELERS = 10;

export const WAYSTATIONS: WaystationDef[] = [
  // Tier 4 — Northern & Canadian Sanctuaries (top, beneath Polaris)
  {
    id: 'sanctuary_west',
    name: 'Lakeview Sanctuary',
    type: 'sanctuary',
    nx: 0.25,
    ny: 0.20,
    capacity: 12,
    lore: 'Northern lakeshore beacon welcoming travelers across the border.'
  },
  {
    id: 'sanctuary_east',
    name: 'St. Clair Harbor',
    type: 'sanctuary',
    nx: 0.56,
    ny: 0.20,
    capacity: 12,
    lore: 'Canadian border harbor where warm bells signal safe passage.'
  },

  // Tier 3 — Northern Woods
  {
    id: 'church_north',
    name: 'Birchwood Chapel',
    type: 'church',
    nx: 0.16,
    ny: 0.37,
    capacity: 3,
    hasBookDrop: true,
    hasBackupShelter: true,
    lore: 'Quiet woodland chapel with a hidden book-drop cache and cellar shelter.'
  },
  {
    id: 'harbor_inn',
    name: 'Starlight Waystation',
    type: 'safehouse',
    nx: 0.41,
    ny: 0.37,
    capacity: 4,
    hasLaundry: true,
    lore: 'Hilltop farmhouse whose washlines carry coded quilt signals north.'
  },
  {
    id: 'pine_bluff',
    name: 'Cedar Bluff Lodge',
    type: 'safehouse',
    nx: 0.64,
    ny: 0.37,
    capacity: 3,
    hasBackupShelter: true,
    lore: 'Timber lodge with a discreet root-cellar backup shelter.'
  },

  // Tier 2 — River Crossings (midground winding river)
  {
    id: 'ferry_west',
    name: 'Willow Bend Ferry',
    type: 'ferry',
    nx: 0.27,
    ny: 0.55,
    capacity: 3,
    defaultFerryWindow: 'early',
    lore: 'Shallow-draft wooden ferry crossing; sensitive to sudden river rises.'
  },
  {
    id: 'ferry_east',
    name: 'Stoneford Ferry',
    type: 'ferry',
    nx: 0.54,
    ny: 0.55,
    capacity: 3,
    defaultFerryWindow: 'late',
    lore: 'Stone-pier crossing with steady dusk and midnight timetables.'
  },

  // Tier 1 — Southern Midlands
  {
    id: 'church_oak',
    name: 'Old Oak Chapel',
    type: 'church',
    nx: 0.16,
    ny: 0.71,
    capacity: 3,
    hasBookDrop: true,
    lore: 'Rural meetinghouse with a hidden book drop stocked with blankets and rations.'
  },
  {
    id: 'mill_house',
    name: 'Bramble Mill',
    type: 'safehouse',
    nx: 0.41,
    ny: 0.71,
    capacity: 4,
    hasLaundry: true,
    hasBackupShelter: true,
    lore: 'Old gristmill with coded washlines and an emergency grain-loft shelter.'
  },
  {
    id: 'ridge_farm',
    name: 'Lantern Ridge',
    type: 'safehouse',
    nx: 0.64,
    ny: 0.71,
    capacity: 3,
    hasLaundry: true,
    lore: 'Ridge farmstead overlooking the eastern river road.'
  },

  // Tier 0 — Southern Staging
  {
    id: 'south_creek',
    name: 'Cedar Creek',
    type: 'safehouse',
    nx: 0.27,
    ny: 0.86,
    capacity: 4,
    lore: 'Southern borderland waystation where twilight departures begin.'
  },
  {
    id: 'south_hollow',
    name: 'Pine Hollow',
    type: 'safehouse',
    nx: 0.54,
    ny: 0.86,
    capacity: 4,
    lore: 'Hidden valley barn sheltering newly arrived travelers.'
  }
];

export const ROUTE_EDGES: RouteEdge[] = [
  // Tier 0 -> Tier 1
  { id: 'e_sc_co', from: 'south_creek', to: 'church_oak' },
  { id: 'e_sc_mh', from: 'south_creek', to: 'mill_house' },
  { id: 'e_sh_mh', from: 'south_hollow', to: 'mill_house' },
  { id: 'e_sh_rf', from: 'south_hollow', to: 'ridge_farm' },

  // Tier 1 -> Tier 2 (River Docks)
  { id: 'e_co_fw', from: 'church_oak', to: 'ferry_west' },
  { id: 'e_mh_fw', from: 'mill_house', to: 'ferry_west' },
  { id: 'e_mh_fe', from: 'mill_house', to: 'ferry_east' },
  { id: 'e_rf_fe', from: 'ridge_farm', to: 'ferry_east' },

  // Riverbank Lateral Detour (bidirectional)
  { id: 'e_fw_fe', from: 'ferry_west', to: 'ferry_east', bidirectional: true },

  // Tier 2 -> Tier 3 (River Crossings)
  { id: 'e_fw_cn', from: 'ferry_west', to: 'church_north', isRiverCrossing: true },
  { id: 'e_fw_hi', from: 'ferry_west', to: 'harbor_inn', isRiverCrossing: true },
  { id: 'e_fe_hi', from: 'ferry_east', to: 'harbor_inn', isRiverCrossing: true },
  { id: 'e_fe_pb', from: 'ferry_east', to: 'pine_bluff', isRiverCrossing: true },

  // Tier 3 -> Tier 4 (Sanctuaries)
  { id: 'e_cn_sw', from: 'church_north', to: 'sanctuary_west' },
  { id: 'e_hi_sw', from: 'harbor_inn', to: 'sanctuary_west' },
  { id: 'e_hi_se', from: 'harbor_inn', to: 'sanctuary_east' },
  { id: 'e_pb_se', from: 'pine_bluff', to: 'sanctuary_east' }
];

export const NIGHT_SCENARIOS: NightScenario[] = [
  {
    night: 1,
    title: 'Clear Dusk Over the Valley',
    forecast:
      'Thick fog settles along Old Oak Chapel road, concealing travelers. A patrol sweeps the road between Pine Hollow and Bramble Mill.',
    decoysGranted: 2,
    patrols: [
      { id: 'p1_1', edgeId: 'e_sh_mh', window: 'all', label: 'South Road Patrol' }
    ],
    fogEdgeIds: ['e_sc_co', 'e_fw_cn'],
    floodedStationIds: [],
    arrivals: [
      { id: 'g1', name: 'River Quartet', size: 2, stationId: 'south_creek', stamina: 3 },
      { id: 'g2', name: 'Meadowbrook Pair', size: 2, stationId: 'south_hollow', stamina: 3 }
    ]
  },
  {
    night: 2,
    title: 'Riverbank Patrols & Mist',
    forecast:
      'Patrols watch Willow Bend Ferry during Early Dusk — switch its ferry timetable to Late Night or deploy a Decoy! Two more groups arrive at dusk.',
    decoysGranted: 2,
    patrols: [
      { id: 'p2_1', edgeId: 'e_fw_hi', window: 'early', label: 'Early River Patrol' },
      { id: 'p2_2', edgeId: 'e_rf_fe', window: 'all', label: 'Ridge Road Patrol' }
    ],
    fogEdgeIds: ['e_mh_fe', 'e_fe_hi'],
    floodedStationIds: [],
    arrivals: [
      { id: 'g3', name: 'Cedar Guides', size: 2, stationId: 'south_creek', stamina: 3 },
      { id: 'g4', name: 'Lone Wayfarer', size: 1, stationId: 'south_hollow', stamina: 3 }
    ]
  },
  {
    night: 3,
    title: 'Sudden River Rise',
    forecast:
      'Heavy upstream rain floods Willow Bend Ferry! Reroute travelers across Stoneford Ferry or along the riverbank trail. Final groups enter the network.',
    decoysGranted: 2,
    patrols: [
      { id: 'p3_1', edgeId: 'e_mh_fe', window: 'all', label: 'Millford Patrol' },
      { id: 'p3_2', edgeId: 'e_fe_pb', window: 'late', label: 'Late Bluff Patrol' }
    ],
    fogEdgeIds: ['e_fe_hi', 'e_cn_sw'],
    floodedStationIds: ['ferry_west'],
    arrivals: [
      { id: 'g5', name: 'Oak Grove Kin', size: 2, stationId: 'south_hollow', stamina: 3 },
      { id: 'g6', name: 'Lantern Runner', size: 1, stationId: 'south_creek', stamina: 3 }
    ]
  },
  {
    night: 4,
    title: 'Northern Ridge Watch',
    forecast:
      'River waters recede and Willow Bend Ferry reopens. Patrols tighten around the northern border roads — use fog, decoys, and coded washlines.',
    decoysGranted: 2,
    patrols: [
      { id: 'p4_1', edgeId: 'e_hi_sw', window: 'all', label: 'Lakeview Patrol' },
      { id: 'p4_2', edgeId: 'e_pb_se', window: 'all', label: 'Harbor Road Patrol' }
    ],
    fogEdgeIds: ['e_cn_sw', 'e_fw_hi', 'e_mh_fw'],
    floodedStationIds: [],
    arrivals: []
  },
  {
    night: 5,
    title: 'Final Night Before Dawn',
    forecast:
      'Last watch before the spring thaw! Bring all remaining travelers across the border to Lakeview Sanctuary or St. Clair Harbor.',
    decoysGranted: 2,
    patrols: [
      { id: 'p5_1', edgeId: 'e_hi_se', window: 'all', label: 'Border Crossing Patrol' },
      { id: 'p5_2', edgeId: 'e_fe_hi', window: 'early', label: 'Early Stoneford Patrol' }
    ],
    fogEdgeIds: ['e_cn_sw', 'e_hi_sw', 'e_pb_se'],
    floodedStationIds: [],
    arrivals: []
  }
];

export function getStationDef(id: string): WaystationDef {
  const found = WAYSTATIONS.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Unknown waystation: ${id}`);
  }
  return found;
}

export function getOutgoingEdges(stationId: string): Array<{ edge: RouteEdge; targetId: string }> {
  const results: Array<{ edge: RouteEdge; targetId: string }> = [];
  for (const edge of ROUTE_EDGES) {
    if (edge.from === stationId) {
      results.push({ edge, targetId: edge.to });
    } else if (edge.bidirectional && edge.to === stationId) {
      results.push({ edge, targetId: edge.from });
    }
  }
  return results;
}

export function findEdgeBetween(fromId: string, toId: string): RouteEdge | null {
  for (const edge of ROUTE_EDGES) {
    if (edge.from === fromId && edge.to === toId) return edge;
    if (edge.bidirectional && edge.from === toId && edge.to === fromId) return edge;
  }
  return null;
}

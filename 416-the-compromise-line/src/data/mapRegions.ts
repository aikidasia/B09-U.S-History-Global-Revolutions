import type { MapRegionDef } from '../types';

/**
 * Stylized 2D historical-atlas regions of the continental U.S. (1820–1860).
 * Coordinates are normalized to [0..1, 0..1] inside the map viewport box,
 * arranged so the 36°30' N Missouri Compromise line sits cleanly at y = 0.56.
 */
export const COMPROMISE_LINE_Y = 0.56;
export const COMPROMISE_LINE_X_START = 0.14;
export const COMPROMISE_LINE_X_END = 0.67;

export const MAP_REGIONS: MapRegionDef[] = [
  // --- PACIFIC & FAR WEST ---
  {
    id: 'oregon',
    name: 'Oregon Country',
    shortLabel: 'OREGON',
    points: [
      [0.06, 0.08],
      [0.24, 0.08],
      [0.26, 0.30],
      [0.05, 0.30],
    ],
    labelPos: [0.155, 0.19],
    initialStatus: 'unorganized',
    defaultNote: 'Jointly occupied until 1846; admitted as a free state in 1859.',
  },
  {
    id: 'california',
    name: 'California',
    shortLabel: 'CALIFORNIA',
    points: [
      [0.05, 0.30],
      [0.16, 0.30],
      [0.20, 0.56],
      [0.18, 0.68],
      [0.09, 0.65],
      [0.04, 0.46],
    ],
    labelPos: [0.115, 0.48],
    initialStatus: 'foreign',
    defaultNote: 'Mexican territory until 1848; Gold Rush sparked 1850 free-state petition.',
  },
  {
    id: 'utah',
    name: 'Utah Territory',
    shortLabel: 'UTAH TERR.',
    points: [
      [0.16, 0.30],
      [0.34, 0.30],
      [0.34, 0.54],
      [0.20, 0.56],
    ],
    labelPos: [0.255, 0.43],
    initialStatus: 'foreign',
    defaultNote: 'Acquired in 1848 Mexican Cession; organized under Popular Sovereignty in 1850.',
  },
  {
    id: 'new_mexico',
    name: 'New Mexico Territory',
    shortLabel: 'NEW MEXICO',
    points: [
      [0.20, 0.56],
      [0.38, 0.54],
      [0.39, 0.74],
      [0.18, 0.68],
    ],
    labelPos: [0.295, 0.64],
    initialStatus: 'foreign',
    defaultNote: 'Acquired in 1848; opened to Popular Sovereignty in the Compromise of 1850.',
  },

  // --- GREAT PLAINS / LOUISIANA PURCHASE ---
  {
    id: 'nebraska',
    name: 'Nebraska Territory',
    shortLabel: 'NEBRASKA TERR.',
    points: [
      [0.24, 0.08],
      [0.54, 0.08],
      [0.56, 0.38],
      [0.34, 0.38],
      [0.34, 0.30],
      [0.26, 0.30],
    ],
    labelPos: [0.43, 0.23],
    initialStatus: 'unorganized',
    defaultNote: 'Northern Louisiana Purchase; closed to slavery by 36°30\' until 1854.',
  },
  {
    id: 'kansas',
    name: 'Kansas Territory',
    shortLabel: 'KANSAS',
    points: [
      [0.34, 0.38],
      [0.56, 0.38],
      [0.57, 0.56],
      [0.38, 0.54],
      [0.34, 0.54],
    ],
    labelPos: [0.46, 0.47],
    initialStatus: 'unorganized',
    defaultNote: 'North of 36°30\'; opening it to Popular Sovereignty in 1854 triggered Bleeding Kansas.',
  },
  {
    id: 'indian_terr',
    name: 'Arkansas / Indian Terr.',
    shortLabel: 'ARK. / TERR.',
    points: [
      [0.38, 0.54],
      [0.57, 0.56],
      [0.57, 0.68],
      [0.44, 0.68],
      [0.39, 0.64],
    ],
    labelPos: [0.49, 0.615],
    initialStatus: 'unorganized',
    defaultNote: 'South of 36°30\'; Arkansas admitted as a slave state in 1836.',
    smallLabel: true,
  },
  {
    id: 'texas',
    name: 'Texas',
    shortLabel: 'TEXAS',
    points: [
      [0.39, 0.64],
      [0.44, 0.68],
      [0.57, 0.68],
      [0.58, 0.80],
      [0.49, 0.90],
      [0.40, 0.78],
    ],
    labelPos: [0.49, 0.77],
    initialStatus: 'foreign',
    defaultNote: 'Annexed as a slave state in 1845; border dispute settled in 1850.',
  },

  // --- MISSISSIPPI VALLEY & BORDER ---
  {
    id: 'minnesota_iowa',
    name: 'Upper Midwest (IA / MN)',
    shortLabel: 'IA / MN',
    points: [
      [0.54, 0.08],
      [0.65, 0.12],
      [0.66, 0.40],
      [0.56, 0.38],
    ],
    labelPos: [0.605, 0.25],
    initialStatus: 'unorganized',
    defaultNote: 'North of 36°30\'; Iowa (1846) and Minnesota (1858) entered as free states.',
    smallLabel: true,
  },
  {
    id: 'missouri',
    name: 'Missouri',
    shortLabel: 'MISSOURI',
    points: [
      [0.56, 0.38],
      [0.66, 0.40],
      [0.67, 0.56],
      [0.57, 0.56],
    ],
    labelPos: [0.615, 0.48],
    initialStatus: 'unorganized',
    defaultNote: 'Flashpoint of the 1820 crisis; admitted as a slave state paired with Maine.',
    smallLabel: true,
  },
  {
    id: 'old_northwest',
    name: 'Free Midwest (OH, IN, IL, MI, WI)',
    shortLabel: 'MIDWEST',
    points: [
      [0.65, 0.14],
      [0.77, 0.18],
      [0.79, 0.42],
      [0.66, 0.42],
      [0.66, 0.40],
    ],
    labelPos: [0.718, 0.30],
    initialStatus: 'free',
    defaultNote: 'Northwest Ordinance (1787) prohibited slavery across this region.',
  },
  {
    id: 'border_south',
    name: 'Border Slave States (KY, TN, VA, MD, DE)',
    shortLabel: 'BORDER SOUTH',
    points: [
      [0.66, 0.42],
      [0.79, 0.42],
      [0.86, 0.45],
      [0.85, 0.58],
      [0.67, 0.58],
      [0.67, 0.56],
    ],
    labelPos: [0.765, 0.505],
    initialStatus: 'slave',
    defaultNote: 'Upper South & Border slave states; favored compromise and Constitutional Union in 1860.',
  },
  {
    id: 'deep_south',
    name: 'Deep South (LA, MS, AL, GA, SC, NC, FL)',
    shortLabel: 'DEEP SOUTH',
    points: [
      [0.57, 0.56],
      [0.67, 0.58],
      [0.85, 0.58],
      [0.83, 0.72],
      [0.81, 0.87],
      [0.76, 0.85],
      [0.74, 0.75],
      [0.58, 0.78],
      [0.57, 0.68],
    ],
    labelPos: [0.71, 0.675],
    initialStatus: 'slave',
    defaultNote: 'Cotton Belt slave states; staunchly defended Senate parity and territorial expansion.',
  },

  // --- NORTHEAST & MAINE ---
  {
    id: 'northeast',
    name: 'Free Northeast (NY, PA, NJ, New England)',
    shortLabel: 'NORTHEAST',
    points: [
      [0.77, 0.18],
      [0.90, 0.18],
      [0.91, 0.36],
      [0.86, 0.45],
      [0.79, 0.42],
    ],
    labelPos: [0.84, 0.32],
    initialStatus: 'free',
    defaultNote: 'Core Free States; industrializing North with growing House majority.',
  },
  {
    id: 'maine',
    name: 'Maine',
    shortLabel: 'ME',
    points: [
      [0.89, 0.06],
      [0.95, 0.08],
      [0.96, 0.19],
      [0.90, 0.22],
      [0.88, 0.15],
    ],
    labelPos: [0.922, 0.14],
    initialStatus: 'unorganized',
    defaultNote: 'Separated from Massachusetts in 1820 to enter as a Free State alongside Missouri.',
    smallLabel: true,
  },
];

export function pointInPolygon(x: number, y: number, poly: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

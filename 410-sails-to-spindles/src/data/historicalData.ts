import type { EraPhaseId, MillSiteConfig, PortSiteConfig } from '../types';

export const TOTAL_MONTHS = 96; // Jan 1807 (0) -> Jan 1815 (96, Treaty of Ghent)
export const STARTING_CAPITAL = 1600;
export const BANKRUPTCY_THRESHOLD = -400;
export const FORTIFY_COST = 350;
export const FORTIFY_GAIN = 20;
export const GUILD_TRAIN_COST = 400;
export const WHEEL_UPGRADE_COSTS: Record<number, number> = {
  1: 450, // Level 1 -> 2 (2x output)
  2: 750, // Level 2 -> 3 (4x output)
};
export const BOLT_PRICE = 2.4; // $ per bolt of domestic woven cloth
export const MONTH_NAMES = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export interface PhaseMeta {
  id: EraPhaseId;
  label: string;
  badgeClass: string;
  blockadeStrength: number; // 0.0 to 1.0
  blockadeLabel: string;
  shippingBaseProfit: number;
  seizureChance: number; // probability of losing cargo when running blockade
  seizureLoss: number;
  historicalNote: string;
}

export const PHASE_CONFIG: Record<EraPhaseId, PhaseMeta> = {
  PRE_EMBARGO: {
    id: 'PRE_EMBARGO',
    label: 'PRE-EMBARGO',
    badgeClass: 'phase-pre',
    blockadeStrength: 0.25,
    blockadeLabel: 'Light Patrols',
    shippingBaseProfit: 340,
    seizureChance: 0.22,
    seizureLoss: 190,
    historicalNote:
      'In early 1807, American merchant ships earn high profits carrying neutral cargo to Europe, though British and French warships occasionally stop vessels at sea.',
  },
  EMBARGO_1807: {
    id: 'EMBARGO_1807',
    label: '1807 EMBARGO ACT',
    badgeClass: 'phase-embargo',
    blockadeStrength: 0.72,
    blockadeLabel: 'Embargo Closed',
    shippingBaseProfit: 130,
    seizureChance: 0.62,
    seizureLoss: 290,
    historicalNote:
      'Passed in December 1807, the Embargo Act bans U.S. exports to foreign ports. Atlantic shipping crashes overnight—leaving merchant capital trapped in harbor unless pivoted into domestic mills.',
  },
  NON_INTERCOURSE: {
    id: 'NON_INTERCOURSE',
    label: 'NON-INTERCOURSE',
    badgeClass: 'phase-noninter',
    blockadeStrength: 0.58,
    blockadeLabel: 'Harbor Patrols',
    shippingBaseProfit: 220,
    seizureChance: 0.48,
    seizureLoss: 260,
    historicalNote:
      'After 1809, trade partially reopens except with Britain and France. Impressment of American sailors continues, pushing cautious New England merchants toward river-powered manufacturing.',
  },
  WAR_1812_BLOCKADE: {
    id: 'WAR_1812_BLOCKADE',
    label: 'WAR OF 1812 BLOCKADE',
    badgeClass: 'phase-war',
    blockadeStrength: 0.95,
    blockadeLabel: 'Tight Blockade',
    shippingBaseProfit: 160,
    seizureChance: 0.80,
    seizureLoss: 380,
    historicalNote:
      'During the War of 1812, British naval blockade rings seal New England ports and cut off imported British cloth. Domestic textile mills surge permanently to supply the nation.',
  },
};

export function getPhaseForMonth(monthIndex: number): EraPhaseId {
  if (monthIndex < 11) return 'PRE_EMBARGO';       // Jan 1807 – Nov 1807
  if (monthIndex < 27) return 'EMBARGO_1807';      // Dec 1807 – Mar 1809
  if (monthIndex < 65) return 'NON_INTERCOURSE';   // Apr 1809 – May 1812
  return 'WAR_1812_BLOCKADE';                      // Jun 1812 – Jan 1815
}

/**
 * Coordinates matched directly to assets/backgrounds/new_england_map.png (2048x1024).
 * Left 62% is New England landmass with winding rivers; right 38% is Atlantic Ocean.
 */
export const MILL_SITES: MillSiteConfig[] = [
  {
    id: 'lowell',
    name: 'Lowell Falls',
    river: 'Merrimack River',
    nx: 0.505,
    ny: 0.435,
    buildCost: 500,
    baseOutputBolts: 100,
  },
  {
    id: 'waltham',
    name: 'Waltham Bend',
    river: 'Charles River',
    nx: 0.500,
    ny: 0.545,
    buildCost: 520,
    baseOutputBolts: 105,
  },
  {
    id: 'pawtucket',
    name: 'Pawtucket Dam',
    river: 'Blackstone River',
    nx: 0.470,
    ny: 0.635,
    buildCost: 480,
    baseOutputBolts: 95,
  },
  {
    id: 'hartford',
    name: 'Hartford Rapids',
    river: 'Connecticut River',
    nx: 0.405,
    ny: 0.585,
    buildCost: 540,
    baseOutputBolts: 110,
  },
];

export const PORT_SITES: PortSiteConfig[] = [
  {
    id: 'boston',
    name: 'Boston Harbor',
    nx: 0.570,
    ny: 0.515,
    blockadeRadiusNorm: 0.068,
  },
  {
    id: 'salem',
    name: 'Salem Port',
    nx: 0.582,
    ny: 0.395,
    blockadeRadiusNorm: 0.056,
  },
  {
    id: 'providence',
    name: 'Providence Bay',
    nx: 0.532,
    ny: 0.665,
    blockadeRadiusNorm: 0.058,
  },
];

export const HISTORICAL_MILESTONES: Record<number, { tag: string; title: string; body: string }> = {
  11: {
    tag: 'DEC 1807 • CONGRESS',
    title: 'The Embargo Act of 1807',
    body: 'Congress halts all foreign exports to protest British impressment and French seizures. Atlantic shipping collapses—pivot trapped capital into New England river mills!',
  },
  27: {
    tag: 'MAR 1809 • TRADE SHIFT',
    title: 'Non-Intercourse Act',
    body: 'Trade reopens with neutral nations, but Britain and France remain off-limits. British patrols still impress sailors—keep investing in domestic textile mills.',
  },
  65: {
    tag: 'JUN 1812 • WAR DECLARED',
    title: 'War of 1812 Naval Blockade',
    body: 'Royal Navy frigates tighten blockade rings around Boston, Salem, and Providence! Running the blockade is perilous, while domestic cloth demand spikes (+25% mill prices).',
  },
};

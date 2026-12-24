import type { ActiveOrdinance, CountyConfig, HistoricalEvent } from '../types';

export const START_YEAR = 1865;
export const END_YEAR = 1877;

export const COSTS = {
  school: 15,
  legal: 15,
  land: 15,
  injunction: 10,
  volunteers: 5,
} as const;

export const COUNTY_CONFIGS: CountyConfig[] = [
  {
    id: 'cedar_bluff',
    name: 'Cedar Bluff County',
    regionTag: 'Timber & Ferry Crossroads',
    description: 'Strong mutual-aid churches ready to organize volunteer schools if supplied with books and legal backing.',
    mapX: 0.175,
    mapY: 0.23,
    initialLiteracy: 18,
    initialVoterTurnout: 14,
    initialDebt: 58,
    initialEnforcement: 62,
    initialVolunteers: 1,
  },
  {
    id: 'red_clay',
    name: 'Red Clay County',
    regionTag: 'Cotton Belt Parish',
    description: 'Heavy plantation debt traps and aggressive local Black Codes require steady legal aid and injunctions.',
    mapX: 0.835,
    mapY: 0.225,
    initialLiteracy: 12,
    initialVoterTurnout: 10,
    initialDebt: 72,
    initialEnforcement: 52,
    initialVolunteers: 0,
  },
  {
    id: 'magnolia',
    name: 'Magnolia Parish',
    regionTag: 'River Delta Farmland',
    description: 'Fertile river lands with high civic turnout potential, but highly exposed to regional banking panics.',
    mapX: 0.205,
    mapY: 0.77,
    initialLiteracy: 15,
    initialVoterTurnout: 16,
    initialDebt: 65,
    initialEnforcement: 58,
    initialVolunteers: 0,
  },
  {
    id: 'pine_ridge',
    name: 'Pine Ridge County',
    regionTag: 'Piedmont Hill Farms',
    description: 'Scattered rural homesteads with scarce schoolhouses; steady credit and community volunteers build lasting resilience.',
    mapX: 0.785,
    mapY: 0.765,
    initialLiteracy: 10,
    initialVoterTurnout: 12,
    initialDebt: 62,
    initialEnforcement: 56,
    initialVolunteers: 0,
  },
];

export const FEDERAL_ALLOCATIONS: Record<number, number> = {
  1865: 60,
  1866: 60,
  1867: 75,
  1868: 75,
  1869: 75,
  1870: 75,
  1871: 70,
  1872: 65,
  1873: 55,
  1874: 50,
  1875: 45,
  1876: 35,
  1877: 25,
};

export const BLACK_CODE_ORDINANCES: ActiveOrdinance[] = [
  {
    id: 'vagrancy_code',
    title: 'Local Vagrancy Ordinance',
    description: 'Black Code labor statute fining freedmen without annual plantation contracts, eroding legal protection and raising debt.',
    severity: 10,
  },
  {
    id: 'poll_barrier',
    title: 'County Poll-Tax & Registration Rule',
    description: 'Restrictive local ballot ordinance curbing newly enfranchised voters unless blocked by federal injunction.',
    severity: 12,
  },
  {
    id: 'school_levy_cut',
    title: 'Schoolhouse Tax Repeal',
    description: 'Local council blocks public school upkeep, threatening literacy gains unless challenged in court.',
    severity: 9,
  },
  {
    id: 'crop_lien_code',
    title: 'Predatory Crop-Lien Statute',
    description: 'Merchant-backed ordinance locking tenant farmers into compounding sharecropping debt.',
    severity: 11,
  },
  {
    id: 'court_bar',
    title: 'Witness & Jury Exclusion Order',
    description: 'Unjust local court rule undermining 14th Amendment equal protection and fair labor contract enforcement.',
    severity: 12,
  },
];

export const HISTORICAL_EVENTS: Record<number, HistoricalEvent> = {
  1865: {
    year: 1865,
    eraLabel: '13th Amendment & Bureau Charter',
    title: 'Freedmen\'s Bureau Field Commission',
    amendmentBadge: '13th Amendment',
    summary:
      'With the 13th Amendment abolishing slavery, Congress establishes the Freedmen\'s Bureau. As field administrator, travel between four rural counties to build schoolhouses, negotiate fair labor contracts, and establish legal aid.',
    effectText: 'Initial federal funding: $60. Mobilize local volunteers early to sustain schools when federal backing thins.',
  },
  1866: {
    year: 1866,
    eraLabel: 'Black Codes Emerge',
    title: 'Local Black Codes Enacted',
    amendmentBadge: '13th Amendment',
    summary:
      'County authorities pass restrictive "Black Codes" to bind freed families to coercive labor contracts and curb civic rights. Use Legal Aid Courts to file federal injunctions and overturn unjust ordinances.',
    effectText: 'Black Code ordinances strike Red Clay & Pine Ridge. File Federal Injunctions ($10) before they roll back civic gains!',
  },
  1867: {
    year: 1867,
    eraLabel: 'Congressional Reconstruction',
    title: 'Reconstruction Acts Strengthen Enforcement',
    amendmentBadge: '13th · 14th Pending',
    summary:
      'Congress passes the Reconstruction Acts, expanding federal funding and military enforcement districts to protect freedmen\'s schools, contracts, and civic organizing.',
    effectText: 'Federal funding rises to $75/year and Enforcement Protection gains +8 across all counties.',
  },
  1868: {
    year: 1868,
    eraLabel: '14th Amendment Ratified',
    title: 'Equal Protection Under the Law',
    amendmentBadge: '14th Amendment',
    summary:
      'The 14th Amendment guarantees birthright citizenship and equal protection of the laws. Legal Aid Courts gain stronger constitutional standing to strike down local Black Codes.',
    effectText: 'Constitutional plaques updated to 14th Amendment. Voter registration and legal aid effectiveness increase.',
  },
  1870: {
    year: 1870,
    eraLabel: '15th Amendment Ratified',
    title: 'The Ballot Box Opens',
    amendmentBadge: '15th Amendment',
    summary:
      'The 15th Amendment prohibits denying the right to vote based on race. Across the four counties, newly enfranchised citizens line up at the courthouse polls—provided enforcement holds.',
    effectText: 'Voter Turnout surges +8% in counties with Enforcement ≥ 50, but backlash intensifies where enforcement is weak.',
  },
  1873: {
    year: 1873,
    eraLabel: 'The Panic of 1873',
    title: 'Regional Banking Crash & Credit Freeze',
    amendmentBadge: '15th Amendment',
    summary:
      'A sudden financial panic shutters regional banks and tightens agricultural credit. Crop prices collapse while merchant interest rates soar, trapping sharecropping families in spiraling debt.',
    effectText: 'ECONOMIC PANIC: Sharecropping Debt spikes across all counties (mitigated by Land & Credit tier) and federal funding tightens.',
    isPanic: true,
  },
  1875: {
    year: 1875,
    eraLabel: 'Backlash & Retrenchment',
    title: 'Enforcement Protections Wane',
    amendmentBadge: '15th Amendment',
    summary:
      'Northern political fatigue and hostile local ordinances erode federal enforcement. Where Legal Aid is underfunded, constitutional plaques tarnish and civic gains roll back rapidly.',
    effectText: 'Federal allocation drops to $45. Unprotected counties suffer accelerated rollback—rely on injunctions and volunteers.',
  },
  1876: {
    year: 1876,
    eraLabel: 'Contested Election Crisis',
    title: 'Federal Funding Sharply Curtailed',
    amendmentBadge: '15th Amendment',
    summary:
      'A bitterly contested presidential election stalls congressional appropriations. Bureau field offices must stretch scarce funds through community volunteer networks and targeted court injunctions.',
    effectText: 'Federal allocation falls to $35. Protect your strongest civic foundations ahead of 1877.',
    isWithdrawal: true,
  },
  1877: {
    year: 1877,
    eraLabel: 'Federal Withdrawal (1877)',
    title: 'Compromise of 1877 — Final Year',
    amendmentBadge: '13th · 14th · 15th',
    summary:
      'Federal troops withdraw from the South, ending the Reconstruction era. Make your final allocations to fortify community schools, legal precedents, and family land security before the Bureau closes.',
    effectText: 'Final Year ($25 budget). Advancing past 1877 tallies your Reconstruction Civic Legacy.',
    isWithdrawal: true,
  },
};

export function getAmendmentLabelForYear(year: number): string {
  if (year < 1868) return '13th';
  if (year < 1870) return '14th';
  return '15th';
}

export function getEraLabelForYear(year: number): string {
  if (year <= 1866) return 'Presidential Reconstruction';
  if (year <= 1869) return '14th Amendment & Equal Protection';
  if (year <= 1872) return '15th Amendment & Ballot Expansion';
  if (year <= 1874) return 'Panic of 1873 & Credit Crisis';
  if (year <= 1876) return 'Enforcement Retrenchment';
  return 'Federal Withdrawal (1877)';
}

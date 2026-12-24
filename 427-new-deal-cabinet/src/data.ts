import type { DispatchEvent, ProgramConfig, ProgramId } from './types';

export const PROGRAMS: ProgramConfig[] = [
  {
    id: 'ccc',
    acronym: 'CCC',
    fullName: 'Civilian Conservation Corps',
    category: 'RELIEF',
    shortRole: 'Jobs & Dust Bowl defense',
    historicalNote:
      'Created in March 1933, the CCC employed over 3 million young men to plant 3 billion trees, halt Dust Bowl soil erosion, and build national parks.',
    mechanicalNote:
      'Lowers Unemployment quickly at low debt cost, calms rural protests, and shields the Great Plains against Dust Bowl storms.',
    maxLevel: 4,
  },
  {
    id: 'wpa',
    acronym: 'WPA',
    fullName: 'Works Progress Administration',
    category: 'RELIEF',
    shortRole: 'Mass jobs & public works',
    historicalNote:
      'Established in 1935, the WPA put 8.5 million Americans to work building bridges, roads, schools, airports, and iconic modernist civic art.',
    mechanicalNote:
      'Delivers the strongest immediate Unemployment drop and eases urban protests, but carries a higher federal debt cost.',
    maxLevel: 4,
  },
  {
    id: 'tva',
    acronym: 'TVA',
    fullName: 'Tennessee Valley Authority',
    category: 'RECOVERY',
    shortRole: 'Hydro dams & rural power',
    historicalNote:
      'Chartered in May 1933, the TVA built hydroelectric dams and steel bridges to tame floods and bring affordable electricity to rural farms.',
    mechanicalNote:
      'Rapidly increases Rural Electrification and builds lasting structural job recovery every quarter thereafter.',
    maxLevel: 4,
  },
  {
    id: 'fdic',
    acronym: 'FDIC',
    fullName: 'Federal Deposit Insurance Corp.',
    category: 'REFORM',
    shortRole: 'Insures deposits; halts runs',
    historicalNote:
      'Created by the Glass-Steagall Banking Act of 1933, the FDIC guaranteed citizen savings deposits, ending the panic of nationwide bank runs.',
    mechanicalNote:
      'Boosts and protects Bank Stability. CRITICAL: Leaving FDIC at 0 (or underfunded while banks are fragile) risks fresh Bank Runs that wipe out recovery gains!',
    maxLevel: 4,
  },
  {
    id: 'ssa',
    acronym: 'SSA',
    fullName: 'Social Security Act',
    category: 'REFORM',
    shortRole: 'Pensions & Court standing',
    historicalNote:
      'Signed in August 1935, Social Security created old-age pensions and unemployment insurance, forming a permanent economic safety net.',
    mechanicalNote:
      'Strengthens Political Capital, cushions Supreme Court reviews, and stabilizes public confidence against protests and municipal defaults.',
    maxLevel: 4,
  },
];

export const PROGRAM_MAP: Record<ProgramId, ProgramConfig> = {
  ccc: PROGRAMS[0],
  wpa: PROGRAMS[1],
  tva: PROGRAMS[2],
  fdic: PROGRAMS[3],
  ssa: PROGRAMS[4],
};

export const SCRIPTED_EVENTS: DispatchEvent[] = [
  {
    id: 'court_nira',
    seal: 'SUPREME COURT CHECK',
    tone: 'court',
    title: 'High Court Reviews Recovery Codes',
    body: 'In a tense constitutional review, the Supreme Court warns that sweeping federal industrial codes exceed Congress’s interstate commerce authority unless paired with careful statutory reform.',
    choices: [
      {
        label: 'Redraft Narrower Statutes',
        description: 'Preserve core jobs programs with tighter legal language. (+8 Political Capital, +4% Debt, +0.6% Unemployment)',
        effects: { politicalCapital: 8, publicDebt: 4, unemployment: 0.6 },
        newsline: 'Cabinet redrafts recovery statutes to satisfy constitutional review.',
      },
      {
        label: 'Shift Weight to Reform & TVA',
        description: 'Anchor recovery in public hydroelectric power and deposit insurance. (+5 Rural Power, +6 Political Capital, +3% Debt)',
        effects: { ruralPower: 5, politicalCapital: 6, publicDebt: 3 },
        newsline: 'Administration pivots recovery authority toward TVA and banking reform.',
      },
      {
        label: 'Press Emergency Executive Mandate',
        description: 'Hold unemployment down immediately, but trigger fierce judicial backlash. (-16 Political Capital, -1.0% Unemployment)',
        effects: { politicalCapital: -16, unemployment: -1.0 },
        newsline: 'Executive challenge sparks heated Supreme Court constitutional standoff!',
      },
    ],
  },
  {
    id: 'dust_bowl_34',
    seal: 'DUST BOWL CRISIS',
    tone: 'dust',
    title: 'Black Blizzard Sweeps the Plains',
    body: 'Towering walls of topsoil darken Kansas, Oklahoma, and the Texas Panhandle. Farms are failing, rural lines are downed, and displaced families are migrating west.',
    choices: [
      {
        label: 'Deploy CCC Shelterbelt & Relief',
        description: 'Rush conservation crews to plant windbreaks and aid plains towns. (+5% Debt, -0.5% Unemployment, -3% Rural Power)',
        effects: { publicDebt: 5, unemployment: -0.5, ruralPower: -3, politicalCapital: 4 },
        newsline: 'CCC shelterbelt crews battle Dust Bowl erosion across the Great Plains.',
      },
      {
        label: 'Prioritize Rural Grid Repair',
        description: 'Protect regional substations and water pumps; farms absorb job losses. (+4% Rural Power, +1.8% Unemployment, +3% Debt)',
        effects: { ruralPower: 4, unemployment: 1.8, publicDebt: 3 },
        newsline: 'Emergency crews keep plains power lines running through the dust storms.',
      },
      {
        label: 'Hold Federal Line (Austerity)',
        description: 'Avoid new debt, leaving plains counties to weather the storm alone. (-3% Debt, +2.6% Unemployment, -10 Political Capital)',
        effects: { publicDebt: -3, unemployment: 2.6, politicalCapital: -10 },
        newsline: 'Dust Bowl devastates plains employment amid federal budget restraint.',
      },
    ],
  },
  {
    id: 'municipal_default',
    seal: 'FISCAL EMERGENCY',
    tone: 'crisis',
    title: 'Industrial Cities Face Bond Default',
    body: 'Tax revenues have collapsed in three major industrial cities. Mayors telegraph Washington warning that police, schools, and local relief funds will run dry by Friday.',
    choices: [
      {
        label: 'Emergency Federal Bridge Loans',
        description: 'Backstop municipal bonds through the Treasury. (+8% Debt, +6% Bank Stability, +5 Political Capital)',
        effects: { publicDebt: 8, bankStability: 6, politicalCapital: 5 },
        newsline: 'Treasury bridge loans avert municipal bond defaults across industrial cities.',
      },
      {
        label: 'Require Balanced-Budget Cuts',
        description: 'Insist cities trim payrolls before receiving aid. (-2% Debt, +2.0% Unemployment, -6% Bank Stability)',
        effects: { publicDebt: -2, unemployment: 2.0, bankStability: -6, politicalCapital: -6 },
        newsline: 'City austerity cuts swell local jobless rolls and rattle regional banks.',
      },
    ],
  },
  {
    id: 'economic_protests',
    seal: 'CIVIL UNREST',
    tone: 'crisis',
    title: 'Nationwide Relief Marches',
    body: 'Jobless workers and veterans rally outside state capitols demanding faster public-works hiring and guaranteed winter relief.',
    choices: [
      {
        label: 'Authorize Rapid WPA Hiring Wave',
        description: 'Open immediate municipal bridge and road projects. (-1.8% Unemployment, +7% Debt, +6 Political Capital)',
        effects: { unemployment: -1.8, publicDebt: 7, politicalCapital: 6 },
        newsline: 'Emergency WPA bridge and road crews answer nationwide relief marches.',
      },
      {
        label: 'Address Nation by Radio',
        description: 'Appeal for patience while steady structural recovery builds. (-6 Political Capital, +2% Bank Stability)',
        effects: { politicalCapital: -6, bankStability: 2 },
        newsline: 'Fireside radio address calms depositors, though jobless marches persist.',
      },
    ],
  },
  {
    id: 'court_tva_challenge',
    seal: 'SUPREME COURT CHECK',
    tone: 'court',
    title: 'Private Utilities Challenge TVA Dams',
    body: 'Power syndicates sue to halt federal hydroelectric sales, arguing the Tennessee Valley Authority unconstitutionally competes with private utilities.',
    choices: [
      {
        label: 'Defend Navigation & Flood Mandate',
        description: 'Present TVA dams as constitutional river-control infrastructure. (+8% Rural Power, +4 Political Capital, +3% Debt)',
        effects: { ruralPower: 8, politicalCapital: 4, publicDebt: 3 },
        structuralBonus: 0.25,
        newsline: 'Court upholds TVA hydroelectric authority under river navigation powers!',
      },
      {
        label: 'Broker Grid-Sharing Accord',
        description: 'Split wholesale distribution with regional power firms. (+5% Bank Stability, +3% Rural Power, +6 Political Capital)',
        effects: { bankStability: 5, ruralPower: 3, politicalCapital: 6 },
        newsline: 'Utilities sign TVA grid-sharing accord, lifting markets and rural power.',
      },
    ],
  },
  {
    id: 'faction_split',
    seal: 'CONGRESSIONAL DIVIDE',
    tone: 'crisis',
    title: 'Factions Clash Over Deficit & Reform',
    body: 'Fiscal conservatives demand an immediate spending freeze as public debt rises, while populist lawmakers push for broader old-age pensions and public works.',
    choices: [
      {
        label: 'Trim Overhead & Reassure Markets',
        description: 'Signal fiscal discipline to bondholders. (-7% Debt, +6% Bank Stability, +1.0% Unemployment, -4 Political Capital)',
        effects: { publicDebt: -7, bankStability: 6, unemployment: 1.0, politicalCapital: -4 },
        newsline: 'Cabinet trims overhead, reassuring bond markets and lowering deficit.',
      },
      {
        label: 'Back Social Security Coalition',
        description: 'Unite reform allies around permanent worker protections. (+10 Political Capital, +5% Debt, -0.6% Unemployment)',
        effects: { politicalCapital: 10, publicDebt: 5, unemployment: -0.6 },
        newsline: 'Bipartisan coalition advances Social Security safeguards through Congress.',
      },
    ],
  },
  {
    id: 'rural_coop_surge',
    seal: 'INFRASTRUCTURE BOOM',
    tone: 'opportunity',
    title: 'Rural Electric Cooperatives Organize',
    body: 'Farm counties across the Midwest and South are forming electric cooperatives ready to string distribution wires from new federal substations.',
    choices: [
      {
        label: 'Fund Cooperative Line Loans',
        description: 'Accelerate rural farm electrification and steel pylon manufacturing. (+11% Rural Power, -0.9% Unemployment, +5% Debt)',
        effects: { ruralPower: 11, unemployment: -0.9, publicDebt: 5 },
        structuralBonus: 0.2,
        newsline: 'Rural electric cooperatives light up thousands of farms ahead of schedule!',
      },
      {
        label: 'Phase In Gradually',
        description: 'Keep Treasury outlays modest while steady grid work continues. (+5% Rural Power, +1% Debt, +4 Political Capital)',
        effects: { ruralPower: 5, publicDebt: 1, politicalCapital: 4 },
        newsline: 'Phased rural grid expansion keeps federal outlays tightly balanced.',
      },
    ],
  },
];

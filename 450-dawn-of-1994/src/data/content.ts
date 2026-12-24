import type {
  ActionConfig,
  Dilemma,
  FlashpointKind,
  PhaseInfo,
  PillarId,
  RegionConfig,
} from '../types';

export const TOTAL_MONTHS = 50; // Feb 1990 (0) -> April 1994 (50)
export const SECONDS_PER_MONTH = 2.6; // ~130s real time at 1x speed

export const PHASES: PhaseInfo[] = [
  { index: 0, startMonth: 0, endMonth: 13, label: 'Phase I · Talks & Sanctions (1990–91)' },
  { index: 1, startMonth: 13, endMonth: 27, label: 'Phase II · CODESA Negotiations (1991–92)' },
  { index: 2, startMonth: 27, endMonth: 44, label: 'Phase III · Constitutional Design (1993)' },
  { index: 3, startMonth: 44, endMonth: 50, label: 'Phase IV · Road to April 1994 Ballot' },
];

export const PILLAR_LABELS: Record<PillarId, string> = {
  bill_of_rights: 'Bill of Rights',
  proportional_rep: 'Proportional Representation',
  constitutional_court: 'Independent Constitutional Court',
  labor_accord: 'Economic & Labor Accord',
  truth_reconciliation: 'Truth & Reconciliation Mandate',
};

export const REGIONS: RegionConfig[] = [
  {
    id: 'western_cape',
    name: 'Western Cape',
    subtitle: 'Civic & Parliamentary Forums',
    nx: 0.305,
    ny: 0.80,
    neighbors: ['northern_karoo', 'eastern_cape'],
  },
  {
    id: 'northern_karoo',
    name: 'Northern Karoo',
    subtitle: 'Interior & Mining Corridor',
    nx: 0.405,
    ny: 0.60,
    neighbors: ['western_cape', 'eastern_cape', 'witwatersrand'],
  },
  {
    id: 'eastern_cape',
    name: 'Eastern Cape',
    subtitle: 'Coastal Union & Civic Hubs',
    nx: 0.545,
    ny: 0.77,
    neighbors: ['western_cape', 'northern_karoo', 'kwazulu_natal'],
  },
  {
    id: 'witwatersrand',
    name: 'Witwatersrand',
    subtitle: 'CODESA & Industrial Heartland',
    nx: 0.61,
    ny: 0.41,
    neighbors: ['northern_karoo', 'kwazulu_natal', 'northern_frontier'],
  },
  {
    id: 'kwazulu_natal',
    name: 'KwaZulu-Natal',
    subtitle: 'Midlands & Coastal Communities',
    nx: 0.72,
    ny: 0.57,
    neighbors: ['eastern_cape', 'witwatersrand', 'northern_frontier'],
  },
  {
    id: 'northern_frontier',
    name: 'Northern Frontier',
    subtitle: 'Rural & Regional Councils',
    nx: 0.695,
    ny: 0.24,
    neighbors: ['witwatersrand', 'kwazulu_natal'],
  },
];

export const ACTIONS: ActionConfig[] = [
  {
    id: 'committee',
    name: 'Peace Committee',
    shortLabel: 'Defuse + Safe Zone',
    iconPath: 'assets/sprites/token_committee.png',
    textureKey: 'token_committee',
    cost: 1,
    cooldownSec: 4,
    description: 'Steady hotspot defusal and establishes a local Safe Zone.',
    hotkey: '1',
  },
  {
    id: 'broadcast',
    name: 'Emergency Broadcast',
    shortLabel: 'Calm Rumors Area',
    iconPath: 'assets/sprites/token_broadcast.png',
    textureKey: 'token_broadcast',
    cost: 1,
    cooldownSec: 6,
    description: 'Calms rumors in the region and neighboring provinces, halting spread.',
    hotkey: '2',
  },
  {
    id: 'elder',
    name: 'Respected Elders',
    shortLabel: 'Ceasefire + Unity',
    iconPath: 'assets/sprites/token_elder.png',
    textureKey: 'token_elder',
    cost: 2,
    cooldownSec: 10,
    description: 'High-impact ceasefire mediation; resolves major flashpoints and lifts Unity.',
    hotkey: '3',
  },
  {
    id: 'observer',
    name: 'Intl. Observers',
    shortLabel: 'Trust + Stabilize',
    iconPath: 'assets/sprites/token_observer.png',
    textureKey: 'token_observer',
    cost: 2,
    cooldownSec: 11,
    description: 'Deploys unarmed international monitors to boost Trust and shield hotspots.',
    hotkey: '4',
  },
];

export const FLASHPOINT_TEMPLATES: Record<
  FlashpointKind,
  { label: string; titles: string[]; color: number }
> = {
  rumor_panic: {
    label: 'Rumor Panic',
    titles: ['False Ballot Rumors', 'Township Curfew Panic', 'Radio Disinformation'],
    color: 0xe69f3a,
  },
  economic_strike: {
    label: 'Economic Strike',
    titles: ['Mineworker Walkout', 'Transit & Port Strike', 'Factory Wage Deadlock'],
    color: 0xd96b38,
  },
  disruptor_rally: {
    label: 'Disruptor Rally',
    titles: ['Hardliner Rally', 'Anti-Talks March', 'Provocateur Convoy'],
    color: 0xc93b3b,
  },
  regional_clash: {
    label: 'Regional Flashpoint',
    titles: ['Hostel-Community Tension', 'Border Checkpoint Clash', 'Election Boycott Flare'],
    color: 0xb82e3b,
  },
};

export const DILEMMAS: Dilemma[] = [
  {
    id: 'sanctions_opening',
    triggerMonth: 6,
    dateLabel: 'August 1990',
    phaseLabel: 'Phase I · Talks & Sanctions',
    title: 'Sanctions Relief & Preliminary Accord',
    speaker: 'Dr. Lerato Ndlovu · Economic Transition Envoy',
    quote:
      '“Foreign markets are waiting on our signal. Lift sanctions too early and delegates lose leverage; hold them too rigidly and job losses will ignite the townships.”',
    context:
      'Preliminary talks have opened following the release of political prisoners. International partners ask for a clear roadmap tying phased sanctions relief to verified negotiation milestones.',
    choices: [
      {
        id: 'phased_benchmarks',
        title: 'Phased Sanctions Relief Tied to Benchmarks',
        description:
          'Link trade reopening directly to concrete legal reforms and multi-party working groups.',
        effects: { unity: 7, trust: 9, stability: 4, readiness: 12 },
        outcomeHeadline: 'International envoys endorse benchmarked sanctions relief.',
      },
      {
        id: 'keep_pressure',
        title: 'Maintain Full Sanctions Until Interim Charter',
        description:
          'Keep maximum diplomatic leverage to accelerate talks, risking short-term economic unrest.',
        effects: { unity: 9, trust: 4, stability: -6, readiness: 10, tokens: 1 },
        outcomeHeadline: 'Liberation delegates rally behind firm diplomatic leverage.',
      },
      {
        id: 'rapid_reopening',
        title: 'Immediate Investment & Stabilization Package',
        description:
          'Calm commercial markets rapidly to fund municipal peace offices, though civic groups grow wary.',
        effects: { unity: -5, trust: 6, stability: 10, readiness: 8 },
        outcomeHeadline: 'Emergency stabilization funds bolster municipal calm.',
      },
    ],
  },
  {
    id: 'codesa_bill_of_rights',
    triggerMonth: 15,
    dateLabel: 'May 1991',
    phaseLabel: 'Phase II · CODESA Negotiations',
    title: 'Entrenching the Bill of Rights',
    speaker: 'Advocate Nomsa Dlamini · Constitutional Jurist',
    quote:
      '“A democratic ballot alone is not enough. Every citizen must see their dignity, language, and equal protection engraved in supreme law.”',
    context:
      'Multi-party delegates at the convention are deadlocked over whether the new Bill of Rights should immediately override parliamentary statutes and protect both civic freedoms and socio-economic dignity.',
    choices: [
      {
        id: 'inclusive_charter',
        title: 'Supreme Charter of Civil & Socio-Economic Rights',
        description:
          'Enshrine universal equality, language protections, and enforceable rights above any single party.',
        effects: { unity: 10, trust: 11, stability: 4, readiness: 16, pillar: 'bill_of_rights' },
        outcomeHeadline: 'Bill of Rights enshrined as the cornerstone of the interim charter!',
      },
      {
        id: 'phased_charter',
        title: 'Two-Stage Interim Rights Framework',
        description:
          'Adopt core civil liberties immediately and defer property and labor clauses to the elected assembly.',
        effects: { unity: 5, trust: 6, stability: 7, readiness: 12, pillar: 'bill_of_rights' },
        outcomeHeadline: 'Delegates sign a staged Bill of Rights to keep talks moving.',
      },
    ],
  },
  {
    id: 'economic_strike_compromise',
    triggerMonth: 23,
    dateLabel: 'January 1992',
    phaseLabel: 'Phase II · CODESA Negotiations',
    title: 'Nationwide Economic Strike & Labor Pact',
    speaker: 'Comrade Sipho Khumalo · Labor & Civic Organizer',
    quote:
      '“Workers marched to win democracy, not to watch their factories shut out of the bargaining table. Bring labor into the transition or the economy halts.”',
    context:
      'A sudden nationwide industrial strike has disrupted talks in the Witwatersrand, threatening to fracture the negotiating table unless an emergency labor-business-state compromise is brokered.',
    choices: [
      {
        id: 'tripartite_council',
        title: 'Establish Tripartite Economic & Labor Council',
        description:
          'Give unions, employers, and negotiators a joint seat to co-design transition economic policy.',
        effects: {
          unity: 9,
          trust: 8,
          stability: 6,
          readiness: 14,
          pillar: 'labor_accord',
          coolAllFlashpoints: 25,
        },
        outcomeHeadline: 'Tripartite Labor Accord ends the strike and stabilizes industry!',
      },
      {
        id: 'overtime_marathon',
        title: 'Overtime Mediation Marathon with Interim Wage Relief',
        description:
          'Keep delegates locked in 48-hour talks to pass emergency worker protections while cooling tensions.',
        effects: {
          unity: 6,
          trust: 7,
          stability: -4,
          readiness: 12,
          tokens: 1,
          pillar: 'labor_accord',
        },
        outcomeHeadline: 'Overtime mediation produces an interim wage compromise.',
      },
      {
        id: 'defer_labor',
        title: 'Defer Economic Disputes Until After Election',
        description:
          'Protect immediate constitutional timelines, though frustrated workers stage regional walkouts.',
        effects: {
          unity: -7,
          trust: -4,
          stability: -8,
          readiness: 9,
          spawnStrike: 'witwatersrand',
        },
        outcomeHeadline: 'Deferring labor talks triggers renewed strikes in Witwatersrand.',
      },
    ],
  },
  {
    id: 'proportional_representation',
    triggerMonth: 32,
    dateLabel: 'October 1992',
    phaseLabel: 'Phase III · Constitutional Design',
    title: 'Proportional Representation & Unity Cabinet',
    speaker: 'Minister Pieter van der Merwe · Interim Reform Delegate',
    quote:
      '“If winner-takes-all locks smaller constituencies out on day one, fear will drive them away from the ballot box. Proportional seats give everyone a stake in peace.”',
    context:
      'Negotiators must choose the electoral system for the 1994 ballot. A proportional list system with a five-year Government of National Unity could reassure nervous minorities while honoring majority rule.',
    choices: [
      {
        id: 'pr_gnu',
        title: 'Proportional Representation + Unity Government',
        description:
          'Allocate parliamentary seats proportionally and invite parties above 5% into a five-year Unity Cabinet.',
        effects: {
          unity: 12,
          trust: 10,
          stability: 8,
          readiness: 16,
          pillar: 'proportional_rep',
        },
        outcomeHeadline: 'Proportional Representation & Unity Government break the deadlock!',
      },
      {
        id: 'pr_regional',
        title: 'Proportional Lists with Strong Provincial Assemblies',
        description:
          'Combine national proportional ballots with regional legislatures to calm provincial leaders.',
        effects: {
          unity: 8,
          trust: 8,
          stability: 10,
          readiness: 14,
          pillar: 'proportional_rep',
        },
        outcomeHeadline: 'Regional assemblies paired with proportional ballots win broad support.',
      },
    ],
  },
  {
    id: 'constitutional_court',
    triggerMonth: 40,
    dateLabel: 'June 1993',
    phaseLabel: 'Phase III · Constitutional Design',
    title: 'Independent Constitutional Court & Election Date',
    speaker: 'Chief Thabo Mokoena · Regional Traditional Council Leader',
    quote:
      '“Set April 27, 1994 in stone—and build an independent court strong enough to certify the final constitution against every faction.”',
    context:
      'Regional flashpoints threaten to derail the calendar. Locking in the April 1994 election date alongside an independent Constitutional Court can anchor public hope.',
    choices: [
      {
        id: 'independent_court',
        title: 'Charter Independent Constitutional Court & Lock April 1994',
        description:
          'Empower an impartial bench of eleven jurists to certify the constitution and enforce 34 binding principles.',
        effects: {
          unity: 8,
          trust: 14,
          stability: 6,
          readiness: 18,
          pillar: 'constitutional_court',
          tokens: 1,
        },
        outcomeHeadline: 'Independent Constitutional Court chartered; April 1994 date locked!',
      },
      {
        id: 'security_first',
        title: 'Deploy Joint Peacekeeping & Conditional Ballot Date',
        description:
          'Prioritize immediate calm in volatile provinces while keeping the court mandate modest.',
        effects: {
          unity: 4,
          trust: 5,
          stability: 12,
          readiness: 11,
          coolAllFlashpoints: 35,
        },
        outcomeHeadline: 'Joint peace monitors cool regional flashpoints ahead of ballots.',
      },
    ],
  },
  {
    id: 'truth_and_reconciliation',
    triggerMonth: 46,
    dateLabel: 'December 1993',
    phaseLabel: 'Phase IV · Road to April 1994 Ballot',
    title: 'Truth & Reconciliation Commission Framework',
    speaker: 'Archbishop-Emeritus Elias Mthembu · Civic Reconciliation Mediator',
    quote:
      '“Neither vengeance nor amnesia can heal a wounded nation. Only honest truth-telling, public testimony, and restorative justice can carry us across the threshold.”',
    context:
      'With Election Day months away, delegates face the deepest moral question of the transition: how to confront past injustices while preventing retaliatory breakdown.',
    choices: [
      {
        id: 'restorative_trc',
        title: 'Public Truth-Telling & Restorative Justice Mandate',
        description:
          'Create an open commission centered on victim testimony, full disclosure, reparations, and national healing.',
        effects: {
          unity: 14,
          trust: 12,
          stability: 8,
          readiness: 16,
          pillar: 'truth_reconciliation',
        },
        outcomeHeadline: 'Truth & Reconciliation Mandate unites the nation for Election Day!',
      },
      {
        id: 'judicial_tribunals',
        title: 'Strict Judicial Tribunals Without Conditional Amnesty',
        description:
          'Pursue full criminal accountability immediately, boosting legal rigor while straining fragile ceasefires.',
        effects: {
          unity: 4,
          trust: 13,
          stability: -9,
          readiness: 12,
          pillar: 'truth_reconciliation',
        },
        outcomeHeadline: 'Strict accountability framework heightens trust amid tense ceasefires.',
      },
    ],
  },
];

export function formatMonthDate(monthFloat: number): string {
  const m = Math.max(0, Math.min(TOTAL_MONTHS, Math.floor(monthFloat)));
  const totalMonthsFromJan1990 = 1 + m; // 0 => Feb 1990 (index 1)
  const year = 1990 + Math.floor(totalMonthsFromJan1990 / 12);
  const monthIdx = totalMonthsFromJan1990 % 12;
  const names = [
    'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
    'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC',
  ];
  return `${names[monthIdx]} ${year}`;
}

export function getPhaseForMonth(monthFloat: number): PhaseInfo {
  for (let i = PHASES.length - 1; i >= 0; i--) {
    if (monthFloat >= PHASES[i].startMonth) return PHASES[i];
  }
  return PHASES[0];
}

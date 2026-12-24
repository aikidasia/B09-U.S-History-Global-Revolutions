import {
  EraDef,
  HistoricalEventDef,
  RoundTableRoundDef,
  SmuggleRouteDef,
  VisitorDossier,
} from '../types';

export const ERAS: EraDef[] = [
  {
    id: 'strike_1980',
    name: 'Gdansk Strike',
    yearsLabel: '1980–1981',
    startMonth: 0,   // Aug 1980
    endMonth: 16,    // Dec 1981
    solidarityDriftPerSec: -0.18,
    provocationDriftPerSec: 0.14,
    smuggleRiskBonus: 0,
    informantChance: 0.30,
    bannerText: 'August 1980: Shipyard workers raise the 21 plywood demands at Gate #2.',
  },
  {
    id: 'martial_law',
    name: 'Martial Law',
    yearsLabel: '1981–1983',
    startMonth: 16,  // Dec 1981
    endMonth: 40,    // Dec 1983
    solidarityDriftPerSec: -0.34,
    provocationDriftPerSec: 0.30,
    smuggleRiskBonus: 18,
    informantChance: 0.50,
    bannerText: 'December 1981: Martial Law declared! Roadblocks tighten and informants prowl Gate #2.',
  },
  {
    id: 'underground',
    name: 'Underground Network',
    yearsLabel: '1984–1988',
    startMonth: 40,  // Dec 1983
    endMonth: 98,    // Oct 1988
    solidarityDriftPerSec: -0.24,
    provocationDriftPerSec: 0.18,
    smuggleRiskBonus: 8,
    informantChance: 0.40,
    bannerText: '1984–1988: Keep the underground press alive and unite society for peaceful talks.',
  },
  {
    id: 'round_table',
    name: '1989 Round Table',
    yearsLabel: 'Spring 1989',
    startMonth: 98,  // Oct 1988
    endMonth: 106,   // Jun 1989
    solidarityDriftPerSec: -0.15,
    provocationDriftPerSec: 0.10,
    smuggleRiskBonus: 0,
    informantChance: 0.25,
    bannerText: '1989 Round Table Talks open! Bring your ratified demands and Civic Solidarity to the table.',
  },
];

export const SMUGGLE_ROUTES: SmuggleRouteDef[] = [
  {
    id: 'canal_barge',
    name: 'Dead Vistula Canal Barge',
    subtitle: 'Slow timber barge hidden under scrap timber tarps.',
    fundCost: 15,
    inkMin: 3,
    inkMax: 4,
    baseRiskPct: 12,
    provocationOnFail: 9,
    provocationOnSuccess: 1,
    svgPath: 'M 25 102 Q 140 112 245 86 T 475 74',
    color: '#4ea8de',
  },
  {
    id: 'coal_convoy',
    name: 'Shipyard Coal Truck',
    subtitle: 'Concealed ink tins inside boiler-house coal deliveries.',
    fundCost: 25,
    inkMin: 5,
    inkMax: 7,
    baseRiskPct: 26,
    provocationOnFail: 14,
    provocationOnSuccess: 3,
    svgPath: 'M 25 65 L 155 62 L 265 44 L 385 52 L 475 68',
    color: '#dfa628',
  },
  {
    id: 'night_rail',
    name: 'Midnight Port Rail Siding',
    subtitle: 'High-volume paper rolls switched past militia checkpoints.',
    fundCost: 35,
    inkMin: 8,
    inkMax: 11,
    baseRiskPct: 40,
    provocationOnFail: 20,
    provocationOnSuccess: 5,
    svgPath: 'M 25 26 Q 170 18 290 28 T 475 60',
    color: '#e05a47',
  },
];

interface VisitorTemplate {
  name: string;
  claimedRole: string;
  summary: string;
  clues: [string, string, string];
  isInformant: boolean;
  rewardFunds: number;
  rewardSolidarity: number;
}

const VISITOR_TEMPLATES: VisitorTemplate[] = [
  {
    name: 'Marek Kowalski',
    claimedRole: 'Crane Electrician (Dock K-3)',
    summary: 'Asks for fresh strike bulletins to share with the night shift.',
    clues: [
      'Hands stained with crane-grease; carries a worn Dock K-3 brass tag.',
      'Knows the exact lunch whistle schedule and foreman’s nickname.',
      'Vouched for by two welders from Hull Assembly Hall B.',
    ],
    isInformant: false,
    rewardFunds: 22,
    rewardSolidarity: 6,
  },
  {
    name: 'Anna Zielinska',
    claimedRole: 'Gdansk University Historian',
    summary: 'Offers legal drafting notes and a modest collection from faculty.',
    clues: [
      'Carries typewritten labor-law citations and a worn library pass.',
      'Speaks calmly about nonviolent constitutional precedent.',
      'Recognized by the canteen committee from last week’s open forum.',
    ],
    isInformant: false,
    rewardFunds: 30,
    rewardSolidarity: 7,
  },
  {
    name: 'Piotr Nowak',
    claimedRole: 'Delivery Driver from Gdynia',
    summary: 'Wants a stack of underground leaflets and names of press operators.',
    clues: [
      'Crisp spotless boots and brand-new leather satchel despite muddy rain.',
      'Repeatedly asks which exact basement room houses the mimeograph press.',
      'Cannot name a single Gdynia dock gate or dispatcher.',
    ],
    isInformant: true,
    rewardFunds: 0,
    rewardSolidarity: 0,
  },
  {
    name: 'Zofia Majewska',
    claimedRole: 'Tramway Union Delegate',
    summary: 'Brings solidarity greetings and pooled strike dues from city drivers.',
    clues: [
      'Wears a faded municipal transit lapel pin and smells of rain and coffee.',
      'Shows a handwritten list of tram depot shift numbers matching morning routes.',
      'Carries a sealed envelope of small-bill solidarity contributions.',
    ],
    isInformant: false,
    rewardFunds: 35,
    rewardSolidarity: 6,
  },
  {
    name: 'Tomasz Wrona',
    claimedRole: 'Visiting Journalist',
    summary: 'Requests full names of ink smugglers for an "international feature."',
    clues: [
      'No press credentials; nervously checks a shiny wrist chronograph.',
      'Pushes aggressively to photograph workers’ faces near the printing shed.',
      'A gate watchman saw him stepping out of an unmarked sedan two blocks away.',
    ],
    isInformant: true,
    rewardFunds: 0,
    rewardSolidarity: 0,
  },
  {
    name: 'Janusz Bialecki',
    claimedRole: 'Retired Hull Welder',
    summary: 'Offers spare mimeograph stencils stored in his attic since 1976.',
    clues: [
      'Old welding scars on wrists; greets three shipyard guards by first name.',
      'Remembers the 1970 winter march down to the exact street corner.',
      'Hands over a wrapped parcel of genuine wax-paper stencils.',
    ],
    isInformant: false,
    rewardFunds: 18,
    rewardSolidarity: 7,
  },
  {
    name: 'Wiktor Krol',
    claimedRole: 'Steel Mill Delegate from Krakow',
    summary: 'Urges workers to march on militia headquarters immediately.',
    clues: [
      'Talks loudly about seizing weapons—violating the shipyard’s nonviolent pledge.',
      'Calls the Gdansk canteen by the wrong name and dodges questions about Krakow.',
      'His rail ticket stub is actually from a local provincial office.',
    ],
    isInformant: true,
    rewardFunds: 0,
    rewardSolidarity: 0,
  },
  {
    name: 'Ewa Dabrowska',
    claimedRole: 'Shipyard Clinic Nurse',
    summary: 'Delivers warm thermos soup and asks for leaflets for hospital staff.',
    clues: [
      'Carries clinic bandages and wears a wool scarf knit in red-and-white.',
      'Checks on an injured rigger by name before asking for any bulletins.',
      'Well known by every family in the shipyard housing block.',
    ],
    isInformant: false,
    rewardFunds: 24,
    rewardSolidarity: 6,
  },
];

let visitorCounter = 0;

export function createRandomVisitor(informantChance: number): VisitorDossier {
  const wantInformant = Math.random() < informantChance;
  const pool = VISITOR_TEMPLATES.filter((v) => v.isInformant === wantInformant);
  const pick = pool[Math.floor(Math.random() * pool.length)] ?? VISITOR_TEMPLATES[0];
  visitorCounter += 1;
  return {
    id: `visitor_${visitorCounter}`,
    name: pick.name,
    claimedRole: pick.claimedRole,
    summary: pick.summary,
    clues: [...pick.clues] as [string, string, string],
    isInformant: pick.isInformant,
    rewardFunds: pick.rewardFunds,
    rewardSolidarity: pick.rewardSolidarity,
    revealedExtraClue: false,
  };
}

export const HISTORICAL_EVENTS: HistoricalEventDef[] = [
  {
    id: 'evt_crane_operator',
    era: 'strike_1980',
    headline: 'Veteran Crane Operator Dismissed!',
    body: 'Management abruptly fired a beloved shipyard crane operator months before retirement. Thousands gather beneath Crane #4 demanding solidarity.',
    choices: [
      {
        label: 'Hold Peaceful Sit-In & Draft Demands',
        detail: '+10 Solidarity, -10 Funds, +4 Provocation',
        solidarityDelta: 10,
        fundsDelta: -10,
        inkDelta: 1,
        leafletsDelta: 2,
        provocationDelta: 4,
        resultText: 'Workers stay calmly inside the gates—the peaceful sit-in inspires coastal factories.',
      },
      {
        label: 'Issue Quiet Legal Petition',
        detail: '+4 Solidarity, -4 Provocation',
        solidarityDelta: 4,
        fundsDelta: 5,
        inkDelta: 0,
        leafletsDelta: 0,
        provocationDelta: -4,
        resultText: 'Tensions remain low, though crews still urge bolder unity.',
      },
    ],
  },
  {
    id: 'evt_bishops_appeal',
    era: 'strike_1980',
    headline: 'Civic Mediators Urge Nonviolent Discipline',
    body: 'Allied intellectuals and parish leaders remind the shipyard committee that staying strictly nonviolent prevents any pretext for armed intervention.',
    choices: [
      {
        label: 'Publish Nonviolent Charter',
        detail: '-2 Leaflets, +8 Solidarity, -8 Provocation',
        solidarityDelta: 8,
        fundsDelta: 0,
        inkDelta: 0,
        leafletsDelta: -2,
        provocationDelta: -8,
        resultText: 'Clear nonviolent rules calm nerves across Gdansk and win broad public trust.',
      },
      {
        label: 'Collect Solidarity Dues First',
        detail: '+35 Funds, +3 Solidarity',
        solidarityDelta: 3,
        fundsDelta: 35,
        inkDelta: 0,
        leafletsDelta: 0,
        provocationDelta: 2,
        resultText: 'Community donations bolster the shipyard strike fund.',
      },
    ],
  },
  {
    id: 'evt_martial_crackdown',
    era: 'martial_law',
    headline: 'Winter Checkpoints Surround the Harbor',
    body: 'Armored patrols seal the main boulevard and cut phone lines. Underground couriers await your instructions.',
    choices: [
      {
        label: 'Disperse Presses to Cellars',
        detail: '-20 Funds, +4 Ink, -6 Provocation',
        solidarityDelta: 5,
        fundsDelta: -20,
        inkDelta: 4,
        leafletsDelta: 0,
        provocationDelta: -6,
        resultText: 'Quiet cellars keep the presses safe while patrols search empty halls.',
      },
      {
        label: 'Hang Banners on Gantry Cranes',
        detail: '+11 Solidarity, +10 Provocation',
        solidarityDelta: 11,
        fundsDelta: 0,
        inkDelta: 0,
        leafletsDelta: 0,
        provocationDelta: 10,
        resultText: 'The bold yellow-crane banner lifts spirits citywide, though patrols tighten.',
      },
    ],
  },
  {
    id: 'evt_underground_radio',
    era: 'underground',
    headline: 'Five-Minute Underground Radio Broadcast',
    body: 'Engineers built a portable FM transmitter hidden in an apartment attic. A brief broadcast could reach the entire Baltic coast.',
    choices: [
      {
        label: 'Broadcast Solidarity News',
        detail: '-25 Funds, +12 Solidarity, +5 Provocation',
        solidarityDelta: 12,
        fundsDelta: -25,
        inkDelta: 0,
        leafletsDelta: 3,
        provocationDelta: 5,
        resultText: 'Families tune in across Gdansk—morale surges before the van moves on safely.',
      },
      {
        label: 'Trade Spare Parts for Ink',
        detail: '+5 Ink, +15 Funds, -3 Provocation',
        solidarityDelta: 2,
        fundsDelta: 15,
        inkDelta: 5,
        leafletsDelta: 0,
        provocationDelta: -3,
        resultText: 'The underground press is well-stocked for the coming months.',
      },
    ],
  },
  {
    id: 'evt_international_support',
    era: 'underground',
    headline: 'Dockworkers Abroad Send Aid Parcel',
    body: 'Sympathetic Baltic and European dockworkers quietly route funds and paper rolls through harbor sailors.',
    choices: [
      {
        label: 'Invest in Paper & Printing Ink',
        detail: '+6 Ink, +4 Leaflets',
        solidarityDelta: 4,
        fundsDelta: 10,
        inkDelta: 6,
        leafletsDelta: 4,
        provocationDelta: 2,
        resultText: 'Fresh paper crates arrive safely at the printing shed.',
      },
      {
        label: 'Support Striker Families & Canteen',
        detail: '+45 Funds, +7 Solidarity, -5 Provocation',
        solidarityDelta: 7,
        fundsDelta: 45,
        inkDelta: 0,
        leafletsDelta: 0,
        provocationDelta: -5,
        resultText: 'Families are fed and community bonds grow unbreakable.',
      },
    ],
  },
];

export const ROUND_TABLE_ROUNDS: RoundTableRoundDef[] = [
  {
    id: 1,
    topic: 'Accord I: Re-Legalize Independent Trade Unions',
    description: 'Present your ratified union demands to restore Solidarity as a lawful, independent civic union.',
    requiredDemands: 5,
    requiredSolidarity: 45,
    chipCost: 4,
    provocationRisk: 6,
  },
  {
    id: 2,
    topic: 'Accord II: Press Access & Civic Transparency',
    description: 'Negotiate legal independent newspapers, campaign broadcasts, and amnesty for peaceful organizers.',
    requiredDemands: 9,
    requiredSolidarity: 58,
    chipCost: 5,
    provocationRisk: 8,
  },
  {
    id: 3,
    topic: 'Accord III: Semi-Free Parliamentary Elections (June 1989)',
    description: 'Commit your broad cross-society unity to win peaceful, contested national elections without bloodshed.',
    requiredDemands: 12,
    requiredSolidarity: 68,
    chipCost: 6,
    provocationRisk: 5,
  },
];

const MONTH_NAMES = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export function formatShipyardDate(monthIndex: number): string {
  // monthIndex 0 = Aug 1980
  const totalMonths = 1980 * 12 + 7 + Math.floor(monthIndex);
  const year = Math.floor(totalMonths / 12);
  const month = totalMonths % 12;
  return `${MONTH_NAMES[month]} ${year}`;
}

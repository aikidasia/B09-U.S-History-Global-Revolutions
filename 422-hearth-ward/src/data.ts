import { CivicEvent, RoomConfig, WardConfig } from './types';

export const ROOM_CONFIGS: RoomConfig[] = [
  {
    id: 'english',
    name: 'Night English Classes',
    shortDesc: '+Integration & +Petitions weekly',
    upgradeCost: 60,
    staffCost: 1,
  },
  {
    id: 'nursery',
    name: 'Childcare Nursery',
    shortDesc: 'Frees parents to work: +Funds & +Integration',
    upgradeCost: 65,
    staffCost: 1,
  },
  {
    id: 'baths',
    name: 'Public Baths',
    shortDesc: 'Curbs outbreak risk & lifts Health',
    upgradeCost: 70,
    staffCost: 1,
  },
  {
    id: 'trades',
    name: 'Skilled Trades Workshop',
    shortDesc: 'Trains artisans: high +Integration & +Funds',
    upgradeCost: 85,
    staffCost: 1,
  },
];

export const WARD_CONFIGS: WardConfig[] = [
  {
    id: 'mulberry',
    name: 'Mulberry Court',
    subtitle: 'Garment Workers Row',
    spriteKey: 'tenement_a',
    mapX: 0.372,
    mapY: 0.365,
    scale: 0.44,
    initialSanitation: 58,
    initialOvercrowding: 60,
    initialIntegration: 18,
  },
  {
    id: 'canal',
    name: 'Canal Row',
    subtitle: 'Riverfront Boarding Houses',
    spriteKey: 'tenement_b',
    mapX: 0.365,
    mapY: 0.545,
    scale: 0.45,
    initialSanitation: 46,
    initialOvercrowding: 68,
    initialIntegration: 14,
  },
  {
    id: 'foundry',
    name: 'Foundry Lane',
    subtitle: 'Ironworks Tenements',
    spriteKey: 'tenement_c',
    mapX: 0.628,
    mapY: 0.365,
    scale: 0.43,
    initialSanitation: 52,
    initialOvercrowding: 64,
    initialIntegration: 16,
  },
  {
    id: 'tanners',
    name: "Tanner's Alley",
    subtitle: 'Cobblers & Mill Flats',
    spriteKey: 'tenement_b',
    mapX: 0.635,
    mapY: 0.545,
    scale: 0.46,
    initialSanitation: 55,
    initialOvercrowding: 58,
    initialIntegration: 20,
  },
  {
    id: 'dockside',
    name: 'Dockside Flats',
    subtitle: 'Newcomer Arrival District',
    spriteKey: 'tenement_a',
    mapX: 0.655,
    mapY: 0.845,
    scale: 0.44,
    initialSanitation: 44,
    initialOvercrowding: 72,
    initialIntegration: 12,
  },
];

export const SETTLEMENT_POS = {
  mapX: 0.5,
  mapY: 0.46,
  scale: 0.46,
};

export const CIVIC_EVENTS: CivicEvent[] = [
  {
    id: 'nativist_port_bill',
    eyebrow: 'Urgent Nativist Bill · City Council',
    title: 'Restrictive Harbor Arrival Levy',
    description:
      'A nativist coalition proposes a steep entry levy and literacy barrier aimed at blocking newcomer families from municipal clinics and night schools.',
    choices: [
      {
        id: 'petition_block',
        label: 'Deliver Community Petitions & Testify',
        effectHint: 'Costs 3 Petitions · Defeats bill, +120 Integration, earns Civic Shield Badge',
        influenceCost: 3,
        fundsCost: 0,
        onChoose: (ctx) => {
          ctx.addScore(120);
          ctx.adjustAllWards(4, -4, 8);
          ctx.awardBadge('civic_shield', 'Civic Shield');
          return 'Bill defeated! Families celebrated outside City Hall.';
        },
      },
      {
        id: 'legal_fund',
        label: 'Hire Legal Counsel to Stall Bill',
        effectHint: 'Costs $55 · Softens bill impact, +40 Integration',
        influenceCost: 0,
        fundsCost: 55,
        onChoose: (ctx) => {
          ctx.addScore(40);
          ctx.adjustAllWards(0, 0, 3);
          return 'Counsel stalled the levy until next session.';
        },
      },
      {
        id: 'absorb',
        label: 'Conserve Resources',
        effectHint: 'Bill passes: -8% Health, +8 Overcrowding across wards',
        influenceCost: 0,
        fundsCost: 0,
        onChoose: (ctx) => {
          ctx.addHealth(-8);
          ctx.adjustAllWards(-5, 8, -4);
          return 'The levy passed, straining newcomer families.';
        },
      },
    ],
  },
  {
    id: 'waterworks_ordinance',
    eyebrow: 'Municipal Reform Petition',
    title: 'Tenement Clean-Water & Air-Shaft Act',
    description:
      'Director Margaret Hale has mapped contaminated courtyard pumps across the district. Council will fund new water mains if backed by petitions.',
    choices: [
      {
        id: 'pass_waterworks',
        label: 'Rally Ward Petitions for Water Mains',
        effectHint: 'Costs 3 Petitions · +14 Sanitation in all wards, +2 Supplies, Clean Water Badge',
        influenceCost: 3,
        fundsCost: 0,
        onChoose: (ctx) => {
          ctx.adjustAllWards(14, -3, 5);
          ctx.addSupplies(2);
          ctx.addHealth(6);
          ctx.addScore(110);
          ctx.awardBadge('clean_water', 'Clean Water Champion');
          return 'Clean-Water Act passed! New standpipes are being laid.';
        },
      },
      {
        id: 'private_filters',
        label: 'Purchase Charcoal Filters Privately',
        effectHint: 'Costs $45 · +7 Sanitation in all wards, +1 Supply',
        influenceCost: 0,
        fundsCost: 45,
        onChoose: (ctx) => {
          ctx.adjustAllWards(7, 0, 2);
          ctx.addSupplies(1);
          ctx.addScore(45);
          return 'Volunteers installed charcoal filters at ward pumps.';
        },
      },
      {
        id: 'defer',
        label: 'Defer Until Next Month',
        effectHint: 'No cost · Sanitation slips by -5 in all wards',
        influenceCost: 0,
        fundsCost: 0,
        onChoose: (ctx) => {
          ctx.adjustAllWards(-5, 2, 0);
          return 'Water mains remain aging; stay alert for outbreaks.';
        },
      },
    ],
  },
  {
    id: 'nativist_work_ban',
    eyebrow: 'Restrictive Nativist Ordinance',
    title: 'Workshop Apprenticeship Restriction',
    description:
      'Factory lobbyists introduced an ordinance barring recently arrived immigrants from skilled municipal trade apprenticeships.',
    choices: [
      {
        id: 'counter_guild',
        label: 'Present Trade Guild Petitions',
        effectHint: 'Costs 4 Petitions · Opens apprenticeships, +140 Integration, +$40, Artisans Badge',
        influenceCost: 4,
        fundsCost: 0,
        onChoose: (ctx) => {
          ctx.addFunds(40);
          ctx.addScore(140);
          ctx.adjustAllWards(0, -5, 10);
          ctx.awardBadge('open_trades', 'Open Trades Charter');
          return 'Apprenticeships opened! Dozens of newcomers entered skilled work.';
        },
      },
      {
        id: 'compromise',
        label: 'Sponsor Evening Certification Classes',
        effectHint: 'Costs $50 · Neutralizes restriction, +55 Integration',
        influenceCost: 0,
        fundsCost: 50,
        onChoose: (ctx) => {
          ctx.addScore(55);
          ctx.adjustAllWards(0, -2, 5);
          return 'Evening trade certificates kept doors open for families.';
        },
      },
      {
        id: 'yield',
        label: 'Yield to Ordinance',
        effectHint: 'No cost · Integration drops -6 across wards, -5% Health',
        influenceCost: 0,
        fundsCost: 0,
        onChoose: (ctx) => {
          ctx.addHealth(-5);
          ctx.adjustAllWards(0, 5, -6);
          return 'Ordinance passed, slowing transition into skilled trades.';
        },
      },
    ],
  },
  {
    id: 'tenement_inspection_charter',
    eyebrow: 'Housing Reform Opportunity',
    title: 'Tenement Fire-Escape & Overcrowding Charter',
    description:
      'Neighborhood committees are ready to testify for landlord accountability, safer stairwells, and fair family housing standards.',
    choices: [
      {
        id: 'pass_charter',
        label: 'Pass Housing Inspection Charter',
        effectHint: 'Costs 3 Petitions · -14 Overcrowding in all wards, +8% Health, Safe Hearth Badge',
        influenceCost: 3,
        fundsCost: 0,
        onChoose: (ctx) => {
          ctx.adjustAllWards(6, -14, 7);
          ctx.addHealth(8);
          ctx.addScore(130);
          ctx.awardBadge('safe_hearth', 'Safe Hearth Reform');
          return 'Housing Charter passed! Overcrowding dropped across the district.';
        },
      },
      {
        id: 'community_audit',
        label: 'Publish Illustrated Neighborhood Audit',
        effectHint: 'Costs $35 · -6 Overcrowding, +2 Petitions',
        influenceCost: 0,
        fundsCost: 35,
        onChoose: (ctx) => {
          ctx.adjustAllWards(3, -6, 3);
          ctx.addInfluence(2);
          ctx.addScore(50);
          return 'Your illustrated map stirred public sympathy and new petitions.';
        },
      },
    ],
  },
];

export function getSeasonLabel(week: number): string {
  const idx = (week - 1) % 12;
  if (idx < 3) return 'Autumn 1900';
  if (idx < 6) return 'Winter 1900';
  if (idx < 9) return 'Spring 1901';
  return 'Summer 1901';
}

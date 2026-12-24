import type { BillId, NationalBill, QuarterEvent, StateData, WeaknessType } from '../types';

export const TOTAL_QUARTERS = 10; // 1785 Q1 through 1787 Q2

export const NATIONAL_BILLS: NationalBill[] = [
  {
    id: 'impost',
    title: '5% Continental Impost Tariff',
    shortTitle: '5% Impost',
    summary: 'Seek 9/13 consent for a 5% customs duty (+$6M Treasury, -10 Gridlock).',
  },
  {
    id: 'debt_plan',
    title: 'War Debt Retirement Act',
    shortTitle: 'Debt Plan',
    summary: 'Restructure foreign & soldier debt (-$8M War Debt, -10 Unrest).',
  },
  {
    id: 'militia_act',
    title: 'Frontier Militia Charter',
    shortTitle: 'Militia Call',
    summary: 'Authorize interstate militia quotas (-22 Frontier Unrest, -6 Gridlock).',
  },
  {
    id: 'currency_act',
    title: 'Uniform Specie Standard',
    shortTitle: 'Uniform Coin',
    summary: 'Curb rival state scrip & tariffs (+8 Compliance all, -12 Gridlock).',
  },
];

export const WEAKNESS_METADATA: Record<
  WeaknessType,
  { heading: string; philadelphiaLink: string }
> = {
  ZERO_TAXING_POWER: {
    heading: 'Zero Taxing Power: Requisition Ignored',
    philadelphiaLink:
      'Why Philadelphia 1787: Led to Article I, Section 8, granting Congress the direct power to lay and collect taxes to pay war debts.',
  },
  SUPERMAJORITY_GRIDLOCK: {
    heading: '9-of-13 Supermajority Gridlock',
    philadelphiaLink:
      'Why Philadelphia 1787: Replaced the paralyzing 9-of-13 state supermajority with simple majority rule in a bicameral Congress.',
  },
  INTERSTATE_TARIFFS: {
    heading: 'Interstate Tariff Retaliation & Smuggling',
    philadelphiaLink:
      'Why Philadelphia 1787: Produced the Commerce Clause, giving Congress sole power to regulate interstate and foreign trade.',
  },
  RIVAL_CURRENCIES: {
    heading: 'Conflicting State Currencies & Scrip Chaos',
    philadelphiaLink:
      'Why Philadelphia 1787: Led to Article I, Section 10, barring states from coining money or emitting paper bills of credit.',
  },
  NO_STANDING_ARMY: {
    heading: 'No Standing Army / Frontier & Shays’ Unrest',
    philadelphiaLink:
      'Why Philadelphia 1787: Shays’ Rebellion convinced delegates that the national government needed federal troops and an executive to enforce laws.',
  },
};

export function createInitialStates(): StateData[] {
  return [
    {
      id: 'NH',
      name: 'New Hampshire',
      region: 'New England',
      sealColor: '#2c4f6e',
      currencyName: 'NH Paper Notes',
      currencyType: 'paper',
      compliance: 56,
      lastContribution: 'none',
      lastVote: 'none',
      tariffRival: null,
      shamed: false,
      billBias: { impost: 4, debt_plan: 6, militia_act: 10, currency_act: -4 },
    },
    {
      id: 'MA',
      name: 'Massachusetts',
      region: 'New England',
      sealColor: '#36583d',
      currencyName: 'Hard Specie',
      currencyType: 'specie',
      compliance: 52,
      lastContribution: 'none',
      lastVote: 'none',
      tariffRival: null,
      shamed: false,
      billBias: { impost: 10, debt_plan: 12, militia_act: 14, currency_act: 10 },
    },
    {
      id: 'RI',
      name: 'Rhode Island',
      region: 'New England',
      sealColor: '#7a2c2c',
      currencyName: '“Know Ye” Paper',
      currencyType: 'paper',
      compliance: 24,
      lastContribution: 'none',
      lastVote: 'none',
      tariffRival: 'CT',
      shamed: false,
      billBias: { impost: -28, debt_plan: -18, militia_act: -12, currency_act: -26 },
    },
    {
      id: 'CT',
      name: 'Connecticut',
      region: 'New England',
      sealColor: '#3c4c78',
      currencyName: 'CT State Scrip',
      currencyType: 'mixed',
      compliance: 60,
      lastContribution: 'none',
      lastVote: 'none',
      tariffRival: 'NY',
      shamed: false,
      billBias: { impost: 8, debt_plan: 6, militia_act: 8, currency_act: 6 },
    },
    {
      id: 'NY',
      name: 'New York',
      region: 'Mid-Atlantic',
      sealColor: '#8c5319',
      currencyName: 'York Shillings',
      currencyType: 'mixed',
      compliance: 34,
      lastContribution: 'none',
      lastVote: 'none',
      tariffRival: 'NJ',
      shamed: false,
      billBias: { impost: -22, debt_plan: -4, militia_act: 4, currency_act: -8 },
    },
    {
      id: 'NJ',
      name: 'New Jersey',
      region: 'Mid-Atlantic',
      sealColor: '#6b446e',
      currencyName: 'NJ State Bills',
      currencyType: 'paper',
      compliance: 48,
      lastContribution: 'none',
      lastVote: 'none',
      tariffRival: 'NY',
      shamed: false,
      billBias: { impost: 14, debt_plan: 10, militia_act: 6, currency_act: 12 },
    },
    {
      id: 'PA',
      name: 'Pennsylvania',
      region: 'Mid-Atlantic',
      sealColor: '#2b5e63',
      currencyName: 'PA Pounds',
      currencyType: 'specie',
      compliance: 68,
      lastContribution: 'none',
      lastVote: 'none',
      tariffRival: null,
      shamed: false,
      billBias: { impost: 14, debt_plan: 14, militia_act: 8, currency_act: 12 },
    },
    {
      id: 'DE',
      name: 'Delaware',
      region: 'Mid-Atlantic',
      sealColor: '#48685c',
      currencyName: 'Specie & Bills',
      currencyType: 'specie',
      compliance: 70,
      lastContribution: 'none',
      lastVote: 'none',
      tariffRival: null,
      shamed: false,
      billBias: { impost: 12, debt_plan: 10, militia_act: 6, currency_act: 10 },
    },
    {
      id: 'MD',
      name: 'Maryland',
      region: 'Southern',
      sealColor: '#8c332b',
      currencyName: 'Tobacco Notes',
      currencyType: 'mixed',
      compliance: 58,
      lastContribution: 'none',
      lastVote: 'none',
      tariffRival: 'VA',
      shamed: false,
      billBias: { impost: 8, debt_plan: 8, militia_act: 4, currency_act: 6 },
    },
    {
      id: 'VA',
      name: 'Virginia',
      region: 'Southern',
      sealColor: '#563c70',
      currencyName: 'Tobacco & Coin',
      currencyType: 'specie',
      compliance: 62,
      lastContribution: 'none',
      lastVote: 'none',
      tariffRival: 'MD',
      shamed: false,
      billBias: { impost: 6, debt_plan: 10, militia_act: 8, currency_act: 8 },
    },
    {
      id: 'NC',
      name: 'North Carolina',
      region: 'Southern',
      sealColor: '#7a4d22',
      currencyName: 'NC Paper Scrip',
      currencyType: 'paper',
      compliance: 38,
      lastContribution: 'none',
      lastVote: 'none',
      tariffRival: null,
      shamed: false,
      billBias: { impost: -10, debt_plan: -12, militia_act: 6, currency_act: -16 },
    },
    {
      id: 'SC',
      name: 'South Carolina',
      region: 'Southern',
      sealColor: '#2d576e',
      currencyName: 'Indigo Bills',
      currencyType: 'mixed',
      compliance: 54,
      lastContribution: 'none',
      lastVote: 'none',
      tariffRival: null,
      shamed: false,
      billBias: { impost: 4, debt_plan: 4, militia_act: 10, currency_act: -4 },
    },
    {
      id: 'GA',
      name: 'Georgia',
      region: 'Southern',
      sealColor: '#665027',
      currencyName: 'Frontier Scrip',
      currencyType: 'paper',
      compliance: 44,
      lastContribution: 'none',
      lastVote: 'none',
      tariffRival: null,
      shamed: false,
      billBias: { impost: -4, debt_plan: -6, militia_act: 18, currency_act: -10 },
    },
  ];
}

export const QUARTER_EVENTS: QuarterEvent[] = [
  {
    quarterIndex: 0,
    title: '1785 Q1: The Empty Confederation Chest',
    description:
      'Dutch & French war creditors demand specie interest. Under the Articles, Congress can only beg the 13 states for voluntary requisitions.',
    effectSummary: 'Send your first requisition and test a 9-of-13 bill.',
  },
  {
    quarterIndex: 1,
    title: '1785 Q2: New York Port Tariff Retaliation',
    description:
      'New York taxes firewood and vegetables arriving from New Jersey and Connecticut. Smugglers cross the Hudson by night.',
    effectSummary: 'NY, NJ & CT compliance drops; host a Compromise Summit.',
  },
  {
    quarterIndex: 2,
    title: '1785 Q3: Rhode Island Floods the Paper Press',
    description:
      'Rhode Island issues depreciated “Know Ye” paper notes and forces creditors to accept them at face value, rattling neighboring merchants.',
    effectSummary: 'Paper-currency chaos raises Gridlock and erodes requisitions.',
  },
  {
    quarterIndex: 3,
    title: '1785 Q4: Potomac Trade Standoff',
    description:
      'Maryland and Virginia bicker over Chesapeake shipping duties while western settlers demand protection on the frontier.',
    effectSummary: 'MD & VA tariff tension escalates; Frontier Unrest climbs.',
  },
  {
    quarterIndex: 4,
    title: '1786 Q1: Foreign Creditors Issue Ultimatum',
    description:
      'Amsterdam bankers warn American credit will collapse unless Congress pays down its Revolutionary War debt in hard gold specie.',
    effectSummary: 'War Debt pressure intensifies; Gridlock +6.',
  },
  {
    quarterIndex: 5,
    title: '1786 Q2: Massachusetts Tax Squeeze',
    description:
      'To pay its war bonds, Massachusetts demands hard specie taxes from indebted western farmers—seizing farms and cattle at auction.',
    effectSummary: 'Frontier Unrest surges (+12) as petitions flood courthouses.',
  },
  {
    quarterIndex: 6,
    title: '1786 Q3: Shays’ Regulators Close the Courts!',
    description:
      'Armed Revolutionary veterans led by Daniel Shays march on county courthouses in western Massachusetts to halt farm foreclosures.',
    effectSummary: 'Frontier Unrest +16! Congress lacks a standing army to intervene.',
  },
  {
    quarterIndex: 7,
    title: '1786 Q4: Annapolis Trade Delegates Sound the Alarm',
    description:
      'Only five states attend the Annapolis trade summit. Delegates urge a wider convention to fix the Articles’ structural paralysis.',
    effectSummary: 'Interstate tariff deadlock adds +8 Gridlock.',
  },
  {
    quarterIndex: 8,
    title: '1787 Q1: Springfield Armory Standoff',
    description:
      'Shays’ insurgents march toward the federal arsenal at Springfield while Congress scrambles for voluntary state militia funds.',
    effectSummary: 'Frontier Unrest +14! Hold the Confederation together one more quarter.',
  },
  {
    quarterIndex: 9,
    title: '1787 Q2: The Road to Philadelphia',
    description:
      'Twelve states appoint delegates to Philadelphia to revise the Articles. Complete this final quarter to seal your Reform Dossier.',
    effectSummary: 'Final Quarter! Conclude Congress and present the 1787 Dossier.',
  },
];

export function formatQuarterLabel(quarterIndex: number): {
  year: number;
  quarter: number;
  label: string;
} {
  const year = 1785 + Math.floor(quarterIndex / 4);
  const quarter = (quarterIndex % 4) + 1;
  return { year, quarter, label: `${year} Q${quarter}` };
}

export function estimateBillSupport(states: StateData[], billId: BillId): number {
  let ayes = 0;
  for (const s of states) {
    const score = s.compliance + s.billBias[billId] - (s.tariffRival ? 6 : 0);
    if (score >= 54) ayes++;
  }
  return ayes;
}

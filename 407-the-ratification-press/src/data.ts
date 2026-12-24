import { BroadsideCard, ConcernDef, ConcernId, StateConventionConfig } from './types';

export const RATIFICATION_TARGET = 9;

export const CONCERNS: Record<ConcernId, ConcernDef> = {
  standing_armies: {
    id: 'standing_armies',
    label: 'Standing Armies',
    shortLabel: 'Standing Armies',
    delegateQuote: '“Will a peacetime national army threaten citizens’ liberties, or can Congress keep the military under civilian control?”',
    hint: 'Match with Defense/Militia essays or a Bill of Rights safeguard.'
  },
  federal_supremacy: {
    id: 'federal_supremacy',
    label: 'Federal Supremacy',
    shortLabel: 'Federal Supremacy',
    delegateQuote: '“If national law is supreme, what protects state sovereignty and local self-government from being swallowed?”',
    hint: 'Match with Divided Powers or State Sovereignty broadsides.'
  },
  press_freedom: {
    id: 'press_freedom',
    label: 'Press Freedom',
    shortLabel: 'Press Freedom',
    delegateQuote: '“The Constitution contains no explicit guarantee for a free press or open public speech!”',
    hint: 'Match with Press Freedom essays and address liberty objections.'
  },
  executive_power: {
    id: 'executive_power',
    label: 'Executive Power',
    shortLabel: 'Executive Power',
    delegateQuote: '“Does a single President risk becoming an elected monarch without strict constitutional checks?”',
    hint: 'Match with Checks & Balances or Term/Veto Limit broadsides.'
  },
  trial_by_jury: {
    id: 'trial_by_jury',
    label: 'Trial by Jury',
    shortLabel: 'Trial by Jury',
    delegateQuote: '“Citizens fear distant federal courts stripping away local civil jury trials and due process.”',
    hint: 'Match with Judicial Safeguards or Jury Rights broadsides.'
  },
  taxation_commerce: {
    id: 'taxation_commerce',
    label: 'Taxation & Commerce',
    shortLabel: 'Tax & Commerce',
    delegateQuote: '“Can a unified Congress settle war debts and trade disputes without imposing oppressive taxes on farmers?”',
    hint: 'Match with Unified Commerce or Tax Accountability broadsides.'
  }
};

export const STATE_CONVENTIONS: StateConventionConfig[] = [
  {
    id: 'DE',
    name: 'Delaware',
    abbr: 'DE',
    date: 'Dec 1787',
    startSupport: 65,
    rounds: 2,
    libertyObjections: 0,
    concerns: ['taxation_commerce', 'federal_supremacy'],
    flavor: 'Small trading state eager for unified commerce and equal Senate representation.'
  },
  {
    id: 'PA',
    name: 'Pennsylvania',
    abbr: 'PA',
    date: 'Dec 1787',
    startSupport: 54,
    rounds: 2,
    libertyObjections: 1,
    concerns: ['federal_supremacy', 'press_freedom'],
    flavor: 'Fierce pamphlet debates between Philadelphia merchants and backcountry delegates.'
  },
  {
    id: 'CT',
    name: 'Connecticut',
    abbr: 'CT',
    date: 'Jan 1788',
    startSupport: 58,
    rounds: 2,
    libertyObjections: 0,
    concerns: ['taxation_commerce', 'executive_power'],
    flavor: 'Seeking relief from neighboring state tariffs through national trade rules.'
  },
  {
    id: 'GA',
    name: 'Georgia',
    abbr: 'GA',
    date: 'Jan 1788',
    startSupport: 60,
    rounds: 2,
    libertyObjections: 0,
    concerns: ['standing_armies', 'federal_supremacy'],
    flavor: 'Frontier settlements seek a coordinated national defense.'
  },
  {
    id: 'MA',
    name: 'Massachusetts',
    abbr: 'MA',
    date: 'Feb 1788',
    startSupport: 42,
    rounds: 3,
    libertyObjections: 2,
    concerns: ['standing_armies', 'trial_by_jury', 'press_freedom'],
    flavor: 'Closely divided convention—delegates demand recommended liberty amendments!'
  },
  {
    id: 'MD',
    name: 'Maryland',
    abbr: 'MD',
    date: 'Apr 1788',
    startSupport: 50,
    rounds: 2,
    libertyObjections: 1,
    concerns: ['trial_by_jury', 'taxation_commerce'],
    flavor: 'Chesapeake planters weigh court protections against commercial stability.'
  },
  {
    id: 'SC',
    name: 'South Carolina',
    abbr: 'SC',
    date: 'May 1788',
    startSupport: 48,
    rounds: 2,
    libertyObjections: 1,
    concerns: ['executive_power', 'federal_supremacy'],
    flavor: 'Delegates scrutinize executive authority and state autonomy.'
  },
  {
    id: 'NH',
    name: 'New Hampshire',
    abbr: 'NH',
    date: 'Jun 1788',
    startSupport: 44,
    rounds: 3,
    libertyObjections: 2,
    concerns: ['press_freedom', 'standing_armies', 'taxation_commerce'],
    flavor: 'Pivotal ninth-state contender—liberty objections must be answered to avoid deadlock.'
  },
  {
    id: 'VA',
    name: 'Virginia',
    abbr: 'VA',
    date: 'Jun 1788',
    startSupport: 36,
    rounds: 3,
    libertyObjections: 3,
    concerns: ['federal_supremacy', 'trial_by_jury', 'press_freedom'],
    flavor: 'The largest state! Intense Anti-Federalist opposition demands a Bill of Rights compromise.'
  },
  {
    id: 'NY',
    name: 'New York',
    abbr: 'NY',
    date: 'Jul 1788',
    startSupport: 34,
    rounds: 3,
    libertyObjections: 3,
    concerns: ['executive_power', 'standing_armies', 'federal_supremacy'],
    flavor: 'Heart of the Federalist essay campaign—only balanced persuasion and liberty pledges can win.'
  },
  {
    id: 'NC',
    name: 'North Carolina',
    abbr: 'NC',
    date: 'Aug 1788',
    startSupport: 32,
    rounds: 3,
    libertyObjections: 3,
    concerns: ['press_freedom', 'trial_by_jury', 'standing_armies'],
    flavor: 'Firmly refuses ratification until explicit individual rights are pledged.'
  }
];

export const BROADSIDE_CATALOG: Omit<BroadsideCard, 'uid'>[] = [
  // Federalist Essays (6 — one primary per concern)
  {
    id: 'fed_defense',
    type: 'federalist',
    editionTag: 'FEDERALIST ESSAY',
    title: 'Civilian Control of Arms',
    concernId: 'standing_armies',
    summary: 'Congress limits military funding to two-year terms, keeping armed forces answerable to the people.',
    baseSwing: 36,
    libertyRelief: 0,
    subBonus: 15
  },
  {
    id: 'fed_union',
    type: 'federalist',
    editionTag: 'FEDERALIST ESSAY',
    title: 'Compound Republic',
    concernId: 'federal_supremacy',
    summary: 'Enumerated national powers leave local laws and reserved authority firmly in state hands.',
    baseSwing: 36,
    libertyRelief: 0,
    subBonus: 15
  },
  {
    id: 'fed_press',
    type: 'federalist',
    editionTag: 'FEDERALIST ESSAY',
    title: 'Public Opinion & Free Press',
    concernId: 'press_freedom',
    summary: 'An open republic with no power granted to censor printers relies on watchful citizens.',
    baseSwing: 34,
    libertyRelief: 0,
    subBonus: 15
  },
  {
    id: 'fed_checks',
    type: 'federalist',
    editionTag: 'FEDERALIST ESSAY',
    title: 'Checks & Balances',
    concernId: 'executive_power',
    summary: 'Ambition counteracts ambition: veto overrides, Senate consent, and impeachment restrain the President.',
    baseSwing: 38,
    libertyRelief: 0,
    subBonus: 15
  },
  {
    id: 'fed_courts',
    type: 'federalist',
    editionTag: 'FEDERALIST ESSAY',
    title: 'Independent Judiciary',
    concernId: 'trial_by_jury',
    summary: 'Constitutional courts uphold criminal jury trials and guard citizens from legislative overreach.',
    baseSwing: 36,
    libertyRelief: 0,
    subBonus: 15
  },
  {
    id: 'fed_commerce',
    type: 'federalist',
    editionTag: 'FEDERALIST ESSAY',
    title: 'Unified Trade & Credit',
    concernId: 'taxation_commerce',
    summary: 'One national tariff ends interstate trade wars, pays war debts, and revives colonial harbors.',
    baseSwing: 38,
    libertyRelief: 0,
    subBonus: 15
  },

  // Anti-Federalist Critiques (6 — one primary per concern, relieve Liberty Objections!)
  {
    id: 'anti_militia',
    type: 'antifederalist',
    editionTag: 'ANTI-FEDERALIST CRITIQUE',
    title: 'Guard Against Standing Armies',
    concernId: 'standing_armies',
    summary: 'Demands strict peacetime army bans and explicit protection for citizen militias.',
    baseSwing: 24,
    libertyRelief: 2,
    subBonus: 18
  },
  {
    id: 'anti_states',
    type: 'antifederalist',
    editionTag: 'ANTI-FEDERALIST CRITIQUE',
    title: 'Defend State Sovereignty',
    concernId: 'federal_supremacy',
    summary: 'Insists all powers not expressly delegated remain with the states and the people.',
    baseSwing: 24,
    libertyRelief: 2,
    subBonus: 18
  },
  {
    id: 'anti_press',
    type: 'antifederalist',
    editionTag: 'ANTI-FEDERALIST CRITIQUE',
    title: 'Charter for a Free Press',
    concernId: 'press_freedom',
    summary: 'Calls for written guarantees of speech, assembly, and uncensored colonial newspapers.',
    baseSwing: 24,
    libertyRelief: 2,
    subBonus: 20
  },
  {
    id: 'anti_exec',
    type: 'antifederalist',
    editionTag: 'ANTI-FEDERALIST CRITIQUE',
    title: 'Restrain the Chief Magistrate',
    concernId: 'executive_power',
    summary: 'Warns against unchecked pardons and perpetual re-election without clear constitutional bounds.',
    baseSwing: 24,
    libertyRelief: 2,
    subBonus: 18
  },
  {
    id: 'anti_jury',
    type: 'antifederalist',
    editionTag: 'ANTI-FEDERALIST CRITIQUE',
    title: 'Right to Local Jury Trials',
    concernId: 'trial_by_jury',
    summary: 'Demands guaranteed civil and criminal juries in the citizen’s own vicinage.',
    baseSwing: 24,
    libertyRelief: 2,
    subBonus: 18
  },
  {
    id: 'anti_tax',
    type: 'antifederalist',
    editionTag: 'ANTI-FEDERALIST CRITIQUE',
    title: 'Fair Limits on Federal Taxes',
    concernId: 'taxation_commerce',
    summary: 'Calls for transparent representation before direct taxes fall on rural households.',
    baseSwing: 24,
    libertyRelief: 2,
    subBonus: 18
  }
];

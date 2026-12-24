import type { ActionDef, EstateId, EstateState, ProposalDef, SessionInfo } from '../types';

export const SESSIONS: SessionInfo[] = [
  {
    session: 1,
    monthLabel: 'May 1789',
    dateLabel: '5 May 1789 · Opening Convocation',
    historicalBrief:
      'Royal debt nears default after costly wars. Clergy & Nobility insist on Voting by Order (2-to-1) over the Third Estate.',
  },
  {
    session: 2,
    monthLabel: 'Late May 1789',
    dateLabel: '20 May 1789 · Credential Impasse',
    historicalBrief:
      'Grain shortages drive Paris bread prices upward. Commons deputies demand joint verification of credentials.',
  },
  {
    session: 3,
    monthLabel: 'Early June 1789',
    dateLabel: '5 June 1789 · Paris Bread Queues',
    historicalBrief:
      'Workers spend 80% of wages on a single loaf. Creditors press Versailles while pamphleteers call for universal taxation.',
  },
  {
    session: 4,
    monthLabel: 'Mid June 1789',
    dateLabel: '17 June 1789 · National Assembly Motion',
    historicalBrief:
      'Frustrated Third Estate deputies threaten to declare a sovereign National Assembly unless voting reform passes.',
  },
  {
    session: 5,
    monthLabel: 'Late June 1789',
    dateLabel: '27 June 1789 · Royal Troops Gather',
    historicalBrief:
      'Mercenary regiments camp outside Paris. Moderate delegates urge a constitutional truce before open revolt erupts.',
  },
  {
    session: 6,
    monthLabel: 'July 1789',
    dateLabel: '14 July 1789 · The Final Reckoning',
    historicalBrief:
      'All eyes turn to Versailles and the Bastille. Secure a lasting constitutional and fiscal settlement before dusk.',
  },
];

export function createInitialEstates(): Record<EstateId, EstateState> {
  return {
    clergy: {
      id: 'clergy',
      name: 'First Estate',
      title: 'The Clergy',
      deputies: 300,
      populationShare: '0.5% of France · 10% of land',
      reformSupport: 42,
      crownLoyalty: 66,
      frustration: 22,
      communeDeputies: 0,
    },
    nobility: {
      id: 'nobility',
      name: 'Second Estate',
      title: 'The Nobility',
      deputies: 300,
      populationShare: '1.5% of France · 25% of land',
      reformSupport: 24,
      crownLoyalty: 74,
      frustration: 18,
      communeDeputies: 0,
    },
    commons: {
      id: 'commons',
      name: 'Third Estate',
      title: 'The Commons',
      deputies: 600,
      populationShare: '98% of France · Bears tax burden',
      reformSupport: 88,
      crownLoyalty: 44,
      frustration: 36,
      communeDeputies: 0,
    },
  };
}

export const ACTIONS: ActionDef[] = [
  {
    id: 'debt_service',
    name: 'Service Royal Debt',
    shortLabel: 'Service Debt',
    description: 'Pay foreign creditors and royal bondholders to stave off Crown bankruptcy.',
    effectsSummary: '+14 Treasury · +2 sous Bread · +6% Unrest',
    treasuryDelta: 14,
    breadDelta: 2,
    unrestDelta: 6,
  },
  {
    id: 'bread_subsidy',
    name: 'Urban Bread Subsidies',
    shortLabel: 'Bread Subsidy',
    description: 'Release royal grain reserves and subsidize Parisian bakeries to ease hunger.',
    effectsSummary: '-12 Treasury · -3 sous Bread · -12% Unrest',
    treasuryDelta: -12,
    breadDelta: -3,
    unrestDelta: -12,
  },
  {
    id: 'moderate_truce',
    name: 'Send Moderate Delegates',
    shortLabel: 'Moderate Truce',
    description: 'Dispatch constitutional moderates to negotiate a peaceful compromise with the Crown and recall breakaway deputies.',
    effectsSummary: '-10% Unrest · +14 Reform Support · Recalls Commune',
    treasuryDelta: -3,
    breadDelta: 0,
    unrestDelta: -10,
  },
  {
    id: 'lobby_reform',
    name: 'Lobby Parish Clergy & Liberals',
    shortLabel: 'Lobby Deputies',
    description: 'Persuade lower parish priests and liberal nobles to break ranks and back fair representation.',
    effectsSummary: '-4 Treasury · +18 Clergy & +14 Nobility Reform',
    treasuryDelta: -4,
    breadDelta: 0,
    unrestDelta: -3,
  },
];

export const PROPOSALS: ProposalDef[] = [
  {
    id: 'vote_by_head',
    name: 'Enact Voting by Head',
    shortLabel: 'Vote by Head',
    category: 'Constitutional',
    description: 'Replace the 2-to-1 Order ballot with individual deputy votes (1,200 seats), empowering the Third Estate.',
    isMajorReform: true,
    baseSupport: { clergy: -10, nobility: -32, commons: 55 },
    passSummary: 'Switches all future ballots to By Head · -14% Unrest · Recalls Commune',
    failSummary: '2-to-1 Order deadlock angers Commons · +14% Unrest · Deputies walk out',
  },
  {
    id: 'universal_land_tax',
    name: 'Universal Land Tax',
    shortLabel: 'Universal Tax',
    category: 'Fiscal',
    description: 'Abolish noble & clerical tax exemptions to levy a fair land tax across all Three Estates.',
    isMajorReform: true,
    baseSupport: { clergy: -14, nobility: -38, commons: 50 },
    passSummary: '+28 Treasury · -10% Unrest · -2 sous Bread · Ends fiscal crisis',
    failSummary: 'Tax reform rejected · -8 Treasury · +15% Unrest · Commune grows',
  },
  {
    id: 'bread_price_cap',
    name: 'Emergency Grain Decree',
    shortLabel: 'Grain Decree',
    category: 'Subsistence',
    description: 'Fix maximum loaf prices in Paris and open provincial granaries under assembly oversight.',
    isMajorReform: false,
    baseSupport: { clergy: 14, nobility: -12, commons: 42 },
    passSummary: '-4 sous Bread · -14% Unrest · -9 Treasury',
    failSummary: 'Bread riots flare in Faubourg Saint-Antoine · +2 sous Bread · +12% Unrest',
  },
  {
    id: 'crown_lockout',
    name: 'Royal Moratorium & Lockout',
    shortLabel: 'Crown Lockout',
    category: 'Reactionary',
    description: 'Suspend debt payments by royal decree and lock Third Estate deputies out of the hall.',
    isMajorReform: false,
    baseSupport: { clergy: 16, nobility: 34, commons: -60 },
    passSummary: '+18 Treasury · Triggers Tennis Court Oath & Revolutionary Commune · +24% Unrest',
    failSummary: 'Crown backs down · -6 Treasury · +10% Commons Reform Support',
  },
];

import { ClubId, ClubState, CrisisEvent, DecreeDef, FrontierState } from './types';

export interface SessionInfo {
  session: number;
  yearLabel: string;
  eraName: string;
  coalitionPressure: number;
}

export const SESSIONS: SessionInfo[] = [
  { session: 1, yearLabel: '1789 • Summer', eraName: 'Night of Abolition', coalitionPressure: 4 },
  { session: 2, yearLabel: '1789 • Autumn', eraName: 'Charter of Rights', coalitionPressure: 5 },
  { session: 3, yearLabel: '1790 • Spring', eraName: 'Bronze Meter Commission', coalitionPressure: 6 },
  { session: 4, yearLabel: '1790 • Autumn', eraName: 'Federation & Civic Unity', coalitionPressure: 7 },
  { session: 5, yearLabel: '1791 • Spring', eraName: 'Constitutional Judiciary', coalitionPressure: 10 },
  { session: 6, yearLabel: '1791 • Autumn', eraName: 'Legislative Assembly', coalitionPressure: 12 },
  { session: 7, yearLabel: '1792 • Spring', eraName: 'Coalition War Declared', coalitionPressure: 16 },
  { session: 8, yearLabel: '1792 • Autumn', eraName: 'Defense of Valmy', coalitionPressure: 18 },
  { session: 9, yearLabel: '1793 • Spring', eraName: 'Frontier & Bread Crisis', coalitionPressure: 20 },
  { session: 10, yearLabel: '1793 • Autumn', eraName: 'Trial of Due Process', coalitionPressure: 19 },
  { session: 11, yearLabel: '1794 • Spring', eraName: 'Standard of the Republic', coalitionPressure: 16 },
  { session: 12, yearLabel: '1794 • Autumn', eraName: 'Verdict of 1794', coalitionPressure: 12 },
];

export function createInitialClubs(): Record<ClubId, ClubState> {
  return {
    jacobin: {
      id: 'jacobin',
      name: 'Radical Jacobins',
      shortName: 'Jacobins',
      ideology: 'Demand swift abolition of privilege, strong frontier defense, and bold egalitarian decrees.',
      color: '#b32034',
      alignment: 54,
      agitated: false,
      lastRemark: 'Sweep away every feudal relic before foreign kings march on Paris!',
    },
    moderate: {
      id: 'moderate',
      name: 'Moderate Constitutionalists',
      shortName: 'Moderates',
      ideology: 'Champion due-process courts, rational decimal weights, and balanced constitutional liberty.',
      color: '#254a8a',
      alignment: 66,
      agitated: false,
      lastRemark: 'Law and reason must outlast wartime panic.',
    },
    feuillant: {
      id: 'feuillant',
      name: 'Feuillants',
      shortName: 'Feuillants',
      ideology: 'Prioritize fiscal stability, measured reform, and provincial property order.',
      color: '#b8863b',
      alignment: 52,
      agitated: false,
      lastRemark: 'Hasty decrees risk emptying the treasury and alienating the provinces.',
    },
  };
}

export const LANDMARK_DECREES: DecreeDef[] = [
  {
    id: 'abolish_feudal',
    title: 'Abolition of Feudal Dues',
    yearTag: 'Aug 1789',
    category: 'civic',
    minSession: 1,
    treasuryCost: 10,
    description: 'End noble tithes, seigneurial tolls, and hereditary tax exemptions across France.',
    historicalNote: 'Dismantled centuries of feudal privilege in a single historic Assembly session.',
    effects: {
      trust: 14,
      liberties: 10,
      treasury: 6,
      clubs: { jacobin: 14, moderate: 6, feuillant: -12 },
    },
    opposingClub: 'feuillant',
    stallThreshold: 58,
    debateArgument: 'Feuillant deputies protest that abrupt abolition of dues without compensation will unsettle provincial estates!',
  },
  {
    id: 'declaration_rights',
    title: 'Declaration of the Rights of Man & Citizen',
    yearTag: 'Aug 1789',
    category: 'rights',
    minSession: 1,
    treasuryCost: 12,
    description: 'Enshrine equality before the law, freedom of speech, and presumption of innocence.',
    historicalNote: 'Foundational charter of universal civic rights and accountable government.',
    effects: {
      trust: 12,
      liberties: 16,
      clubs: { moderate: 14, jacobin: 8, feuillant: -6 },
    },
    opposingClub: 'feuillant',
    stallThreshold: 50,
    debateArgument: 'Conservative deputies demand narrower suffrage clauses before ratifying the full Declaration!',
  },
  {
    id: 'metric_system',
    title: 'Uniform Decimal Meter & Kilogram Act',
    yearTag: '1790',
    category: 'metric',
    minSession: 2,
    treasuryCost: 16,
    description: 'Replace 800 local feudal weights with gleaming bronze meter bars and decimal grams.',
    historicalNote: 'Unified commerce and science with a rational base-10 standard for all citizens.',
    effects: {
      trust: 10,
      liberties: 6,
      treasury: 14,
      clubs: { moderate: 14, feuillant: 8, jacobin: -5 },
    },
    opposingClub: 'jacobin',
    stallThreshold: 52,
    debateArgument: 'Radical benches argue that surveying meridian arcs distracts from urgent bread prices and frontier peril!',
  },
  {
    id: 'due_process_courts',
    title: 'Independent Due-Process Courts & Jury Trial',
    yearTag: '1791',
    category: 'courts',
    minSession: 3,
    treasuryCost: 14,
    description: 'Guarantee public jury trials, legal counsel, and judicial oversight against arbitrary arrest.',
    historicalNote: 'Shielded citizens from secret tribunals and arbitrary wartime detention.',
    effects: {
      trust: 8,
      liberties: 18,
      clubs: { moderate: 16, feuillant: 6, jacobin: -10 },
    },
    opposingClub: 'jacobin',
    stallThreshold: 58,
    debateArgument: 'Jacobin orators warn that formal jury procedures are too slow to catch royalist spies in wartime!',
  },
  {
    id: 'secular_civil_code',
    title: 'Secular Civil Code & Legal Equality',
    yearTag: '1792',
    category: 'civic',
    minSession: 5,
    treasuryCost: 15,
    description: 'Establish uniform civil registries, equal inheritance, and secular equality before the state.',
    historicalNote: 'Created a single legal citizenship across all French departments.',
    effects: {
      trust: 10,
      liberties: 12,
      clubs: { jacobin: 12, moderate: 8, feuillant: -15 },
    },
    opposingClub: 'feuillant',
    stallThreshold: 62,
    debateArgument: 'Feuillant delegates warn that sweeping secularization may spark unrest in conservative provinces!',
  },
  {
    id: 'metric_academy',
    title: 'National Metric Education & Bronze Standards',
    yearTag: '1793',
    category: 'metric',
    minSession: 7,
    treasuryCost: 16,
    description: 'Distribute calibrated bronze meter bars and decimal handbooks to every market town.',
    historicalNote: 'Cemented decimal weights and measures as an enduring legacy of the Revolution.',
    effects: {
      trust: 12,
      liberties: 8,
      treasury: 18,
      clubs: { moderate: 12, feuillant: 8, jacobin: 6 },
    },
    opposingClub: 'jacobin',
    stallThreshold: 45,
    debateArgument: 'Wartime deputies insist bronze stocks should go to cannon foundries instead of market meter bars!',
  },
];

export function createInitialFrontiers(): FrontierState[] {
  return [
    {
      id: 'rhine',
      name: 'Rhine Frontier',
      regionType: 'frontier',
      threat: 22,
      fortified: false,
      summary: 'Austro-Prussian regiments massing across the eastern river crossings.',
    },
    {
      id: 'flanders',
      name: 'Northern Flanders',
      regionType: 'frontier',
      threat: 18,
      fortified: false,
      summary: 'Coalition cavalry probing northern fortress towns near Lille.',
    },
    {
      id: 'alpine',
      name: 'Alpine Border',
      regionType: 'frontier',
      threat: 14,
      fortified: false,
      summary: 'Mountain passes guarding Savoy and southeastern trade roads.',
    },
    {
      id: 'provinces',
      name: 'Provincial Interior',
      regionType: 'province',
      threat: 16,
      fortified: false,
      summary: 'Grain convoys, local tax collectors, and provincial assemblies.',
    },
  ];
}

export const CRISIS_EVENTS: CrisisEvent[] = [
  {
    id: 'crisis_1791_flight',
    session: 5,
    yearTag: 'June 1791',
    title: 'Constitutional Crisis & Border Rumors',
    description:
      'Whispers of foreign intervention sweep Paris. Angry crowds gather outside the Assembly demanding loyalty oaths and emergency arrests.',
    choices: [
      {
        id: 'uphold_law',
        label: 'Uphold Constitutional Due Process',
        detail: 'Publish calm legal bulletins and open Assembly hearings to the public.',
        effects: { liberties: 8, trust: 6, borders: -5, treasury: -8, clubs: { moderate: 10, jacobin: -6 } },
      },
      {
        id: 'fund_militia',
        label: 'Fund National Guard Frontier Patrols',
        detail: 'Spend Treasury to reinforce border crossings while keeping courts open.',
        effects: { borders: 12, treasury: -16, trust: 4, clubs: { feuillant: 6, moderate: 4 } },
        frontierRelief: 14,
      },
      {
        id: 'emergency_arrests',
        label: 'Authorize Emergency Detention Warrants',
        detail: 'Fast security crackdown, but permanently erodes Civil Liberties and invites Terror.',
        isEmergencySuspension: true,
        effects: { borders: 16, liberties: -16, trust: -6, clubs: { jacobin: 12, moderate: -14 } },
        maxLibertiesDelta: -10,
      },
    ],
  },
  {
    id: 'crisis_1792_coalition',
    session: 7,
    yearTag: 'April 1792',
    title: 'War of the First Coalition',
    description:
      'Foreign armies cross the Rhine and threaten Paris. Panic grips the galleries as deputies shout over the gavel for extraordinary wartime powers.',
    choices: [
      {
        id: 'citizen_volunteers',
        label: 'Call Disciplined Citizen Volunteers',
        detail: 'Rely on civic patriotism and Treasury munitions to hold the Rhine.',
        effects: { borders: 14, treasury: -18, trust: 8, liberties: 4, clubs: { moderate: 8, jacobin: 6 } },
        frontierRelief: 18,
      },
      {
        id: 'war_bonds',
        label: 'Issue Emergency Metric Trade Bonds',
        detail: 'Raise funds from merchants to supply the armies without curbing rights.',
        effects: { borders: 10, treasury: 10, trust: -4, clubs: { feuillant: 10, jacobin: -8 } },
        frontierRelief: 10,
      },
      {
        id: 'suspend_habeas',
        label: 'Suspend Due-Process Courts in Frontier Zones',
        detail: 'Immediate +22 Border Security, but permanently damages Civil Liberties and fuels Terror.',
        isEmergencySuspension: true,
        effects: { borders: 22, liberties: -18, trust: -10, clubs: { jacobin: 10, moderate: -18, feuillant: -12 } },
        maxLibertiesDelta: -12,
        frontierRelief: 22,
      },
    ],
  },
  {
    id: 'crisis_1793_terror',
    session: 9,
    yearTag: 'Spring 1793',
    title: 'Wartime Panic & Tribunal Demands',
    description:
      'Coalition pressure peaks alongside bread shortages in Paris. Firebrands demand a Revolutionary Tribunal with no appeals and summary verdicts.',
    choices: [
      {
        id: 'grain_relief',
        label: 'Open Municipal Grain Reserves & Guard Juries',
        detail: 'Spend Treasury to feed Paris and keep independent courts standing.',
        effects: { trust: 14, liberties: 10, treasury: -20, borders: -4, clubs: { moderate: 12, jacobin: 4 } },
      },
      {
        id: 'diplomatic_defense',
        label: 'Coordinate Provincial Defense Committees',
        detail: 'Share command with elected provincial councils to stabilize borders.',
        effects: { borders: 14, trust: 4, treasury: -12, clubs: { feuillant: 8, moderate: 6 } },
        frontierRelief: 16,
      },
      {
        id: 'law_of_suspects',
        label: 'Enact Law of Suspects (Summary Tribunals)',
        detail: 'Crushes dissent and spikes Border Security, but spirals Public Trust toward the Reign of Terror!',
        isEmergencySuspension: true,
        effects: { borders: 24, liberties: -22, trust: -14, clubs: { jacobin: 14, moderate: -20, feuillant: -16 } },
        maxLibertiesDelta: -15,
        frontierRelief: 24,
      },
    ],
  },
];

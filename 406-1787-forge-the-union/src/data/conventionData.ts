import { DraftConfig, PowerKey, StateDelegation } from '../types';

export const HALL_WIDTH = 2048;
export const HALL_HEIGHT = 1024;

export const LANDMARKS = {
  podium: {
    id: 'podium',
    label: "Speaker's Podium",
    x: 1024,
    y: 355,
    interactRadius: 150,
  },
  draftTable: {
    id: 'draft_table',
    label: 'Draft Committee Table',
    x: 1024,
    y: 780,
    interactRadius: 165,
  },
  entrance: {
    x: 1024,
    y: 955,
  },
} as const;

export const POWER_META: Record<
  PowerKey,
  { label: string; shortDesc: string; federalWeight: number }
> = {
  taxation: {
    label: 'Taxation & Revenue',
    shortDesc: 'Authority to levy tariffs, excise duties, and fund the national treasury.',
    federalWeight: 20,
  },
  commerce: {
    label: 'Interstate & Foreign Commerce',
    shortDesc: 'Uniform trade rules, ports, and treaties across state borders.',
    federalWeight: 20,
  },
  defense: {
    label: 'National Defense & Militia',
    shortDesc: 'Standing defense, navy, and calling forth state militias in crisis.',
    federalWeight: 20,
  },
  courts: {
    label: 'Federal Judiciary & Courts',
    shortDesc: 'Supreme tribunal to resolve interstate disputes and uphold treaties.',
    federalWeight: 16,
  },
  currency: {
    label: 'Currency & Public Credit',
    shortDesc: 'Coining money, paying war debts, and curbing paper inflation.',
    federalWeight: 14,
  },
  elections: {
    label: 'Local Elections & Police',
    shortDesc: 'Everyday civic governance, county courts, and local voting rules.',
    federalWeight: 10,
  },
};

export function createInitialDraft(): DraftConfig {
  return {
    chamberMode: 'virginia',
    housePopWeight: 85,
    senateEqualWeight: 30,
    powers: {
      taxation: 'state',
      commerce: 'state',
      defense: 'shared',
      courts: 'state',
      currency: 'state',
      elections: 'state',
    },
    checks: {
      presidentialVeto: true,
      judicialReview: false,
      senateConfirmation: false,
      houseRevenueOrigin: true,
    },
  };
}

export function createInitialDelegations(): StateDelegation[] {
  // Arranged symmetrically across the candlelit Independence Hall wooden floor:
  // Populous wing on the left (burgundy delegates), Small-state wing on the right (forest-green delegates).
  const raw: Omit<
    StateDelegation,
    'approval' | 'tension' | 'walkedOut' | 'caucusCooldown' | 'approvalBonus'
  >[] = [
    // LEFT WING — POPULOUS STATES (6)
    {
      id: 'va',
      abbr: 'VA',
      name: 'Virginia',
      bloc: 'populous',
      deskX: 480,
      deskY: 465,
      preferences: {
        repLean: 0.9,
        preferredPowers: {
          taxation: 'federal',
          commerce: 'federal',
          defense: 'federal',
          courts: 'federal',
          currency: 'federal',
          elections: 'state',
        },
        checksWeight: 1.2,
        profileNote: 'Author of the Virginia Plan. Wants population-based House and strong national structure with balanced checks.',
      },
    },
    {
      id: 'pa',
      abbr: 'PA',
      name: 'Pennsylvania',
      bloc: 'populous',
      deskX: 735,
      deskY: 475,
      preferences: {
        repLean: 0.85,
        preferredPowers: {
          taxation: 'federal',
          commerce: 'federal',
          defense: 'federal',
          courts: 'federal',
          currency: 'federal',
          elections: 'shared',
        },
        checksWeight: 1.1,
        profileNote: 'Host state of the Convention. Pushes for proportional representation, sound national credit, and federal courts.',
      },
    },
    {
      id: 'ma',
      abbr: 'MA',
      name: 'Massachusetts',
      bloc: 'populous',
      deskX: 430,
      deskY: 645,
      preferences: {
        repLean: 0.75,
        preferredPowers: {
          taxation: 'federal',
          commerce: 'federal',
          defense: 'federal',
          courts: 'federal',
          currency: 'federal',
          elections: 'state',
        },
        checksWeight: 1.3,
        profileNote: 'Maritime powerhouse. Demands uniform federal commerce, strong checks & balances, and House revenue origination.',
      },
    },
    {
      id: 'ny',
      abbr: 'NY',
      name: 'New York',
      bloc: 'populous',
      deskX: 725,
      deskY: 655,
      preferences: {
        repLean: 0.45,
        preferredPowers: {
          taxation: 'shared',
          commerce: 'federal',
          defense: 'federal',
          courts: 'shared',
          currency: 'federal',
          elections: 'state',
        },
        checksWeight: 1.1,
        profileNote: 'Divided commercial delegation. Values strong commerce and credit, but wary of losing state tax autonomy.',
      },
    },
    {
      id: 'nc',
      abbr: 'NC',
      name: 'North Carolina',
      bloc: 'populous',
      deskX: 410,
      deskY: 830,
      preferences: {
        repLean: 0.65,
        preferredPowers: {
          taxation: 'shared',
          commerce: 'shared',
          defense: 'federal',
          courts: 'shared',
          currency: 'federal',
          elections: 'state',
        },
        checksWeight: 0.9,
        profileNote: 'Growing populous state. Favors population weight in Congress while reserving local elections and shared taxes.',
      },
    },
    {
      id: 'sc',
      abbr: 'SC',
      name: 'South Carolina',
      bloc: 'populous',
      deskX: 715,
      deskY: 840,
      preferences: {
        repLean: 0.55,
        preferredPowers: {
          taxation: 'shared',
          commerce: 'shared',
          defense: 'federal',
          courts: 'federal',
          currency: 'federal',
          elections: 'state',
        },
        checksWeight: 1.0,
        profileNote: 'Export-driven coastal state. Seeks federal defense and courts while guarding local state prerogatives.',
      },
    },

    // RIGHT WING — SMALL / EQUAL-STATE BLOC (6)
    {
      id: 'nj',
      abbr: 'NJ',
      name: 'New Jersey',
      bloc: 'small',
      deskX: 1315,
      deskY: 475,
      preferences: {
        repLean: -0.95,
        preferredPowers: {
          taxation: 'shared',
          commerce: 'federal',
          defense: 'federal',
          courts: 'shared',
          currency: 'federal',
          elections: 'state',
        },
        checksWeight: 1.0,
        profileNote: 'Champion of the New Jersey Plan. Will walk out unless small states receive equal standing in the Senate.',
      },
    },
    {
      id: 'de',
      abbr: 'DE',
      name: 'Delaware',
      bloc: 'small',
      deskX: 1570,
      deskY: 465,
      preferences: {
        repLean: -0.9,
        preferredPowers: {
          taxation: 'federal',
          commerce: 'federal',
          defense: 'federal',
          courts: 'federal',
          currency: 'federal',
          elections: 'state',
        },
        checksWeight: 1.0,
        profileNote: 'Under strict instructions to secure equal Senate votes. Once protected, eager to ratify a strong federal union.',
      },
    },
    {
      id: 'ct',
      abbr: 'CT',
      name: 'Connecticut',
      bloc: 'small',
      deskX: 1325,
      deskY: 655,
      preferences: {
        repLean: -0.45,
        preferredPowers: {
          taxation: 'shared',
          commerce: 'federal',
          defense: 'federal',
          courts: 'federal',
          currency: 'federal',
          elections: 'state',
        },
        checksWeight: 1.3,
        profileNote: 'Architect of the Great Compromise. Strongly rewards a bicameral Congress blending House population and equal Senate.',
      },
    },
    {
      id: 'md',
      abbr: 'MD',
      name: 'Maryland',
      bloc: 'small',
      deskX: 1620,
      deskY: 645,
      preferences: {
        repLean: -0.6,
        preferredPowers: {
          taxation: 'shared',
          commerce: 'federal',
          defense: 'federal',
          courts: 'federal',
          currency: 'federal',
          elections: 'state',
        },
        checksWeight: 1.15,
        profileNote: 'Chesapeake moderate. Despises backroom lobbying; rewards balanced bicameral federalism and independent courts.',
      },
    },
    {
      id: 'nh',
      abbr: 'NH',
      name: 'New Hampshire',
      bloc: 'small',
      deskX: 1335,
      deskY: 840,
      preferences: {
        repLean: -0.7,
        preferredPowers: {
          taxation: 'shared',
          commerce: 'federal',
          defense: 'federal',
          courts: 'shared',
          currency: 'federal',
          elections: 'state',
        },
        checksWeight: 1.0,
        profileNote: 'Frugal northern delegation. Insists on equal Senate protection and shared taxation before backing ratification.',
      },
    },
    {
      id: 'ga',
      abbr: 'GA',
      name: 'Georgia',
      bloc: 'small',
      deskX: 1640,
      deskY: 830,
      preferences: {
        repLean: -0.5,
        preferredPowers: {
          taxation: 'shared',
          commerce: 'shared',
          defense: 'federal',
          courts: 'federal',
          currency: 'federal',
          elections: 'state',
        },
        checksWeight: 0.9,
        profileNote: 'Exposed frontier state. Needs federal defense urgently and backs a fair bicameral compromise.',
      },
    },
  ];

  return raw.map((d) => ({
    ...d,
    approval: d.bloc === 'populous' ? 54 : 36,
    tension: d.bloc === 'small' ? 34 : 20,
    walkedOut: false,
    caucusCooldown: 0,
    approvalBonus: 0,
  }));
}

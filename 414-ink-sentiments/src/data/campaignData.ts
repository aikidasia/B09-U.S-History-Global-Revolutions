import { GazetteEvent, MovementId, MovementMeta, RouteState, TownId, TownState } from '../types';

export const MOVEMENTS: Record<MovementId, MovementMeta> = {
  abolition: {
    id: 'abolition',
    name: 'Abolition Movement',
    shortName: 'Abolition',
    newspaper: 'The North Star',
    billTitle: 'Personal Liberty & Abolition Act',
    colorHex: '#8e2d2d',
    colorInt: 0x8e2d2d,
    speakerName: 'Thomas Hale',
    speakerTitle: 'Rochester Printmaster & Orator',
    speakerBonusDesc: '+1 Printing Press each week'
  },
  suffrage: {
    id: 'suffrage',
    name: "Women's Rights",
    shortName: 'Suffrage',
    newspaper: '1848 Declaration of Sentiments',
    billTitle: "Married Women's Property & Suffrage Charter",
    colorHex: '#373c78',
    colorInt: 0x373c78,
    speakerName: 'Eleanor Vance',
    speakerTitle: 'Seneca Falls Convention Chair',
    speakerBonusDesc: '+1 Lecture Hall each week'
  },
  schooling: {
    id: 'schooling',
    name: 'Public Schooling',
    shortName: 'Schools',
    newspaper: 'Common School Advocate',
    billTitle: 'Free Common Schools Act',
    colorHex: '#2d5e43',
    colorInt: 0x2d5e43,
    speakerName: 'Clara Whitfield',
    speakerTitle: 'Upstate Education Organizer',
    speakerBonusDesc: '+1 Petition Drive each week'
  }
};

export const MOVEMENT_ORDER: MovementId[] = ['abolition', 'suffrage', 'schooling'];

export function createInitialTowns(): Record<TownId, TownState> {
  return {
    rochester: {
      id: 'rochester',
      name: 'Rochester',
      subtitle: 'Home of The North Star Press',
      specialty: 'abolition',
      specialtyLabel: '+25% Abolition',
      xNorm: 0.322,
      yNorm: 0.388,
      opposition: 22,
      safehouseActive: false,
      editorialPublished: false,
      rivalPamphletActive: false,
      assignments: [],
      lastWeekGain: 0,
      localAllianceActive: false
    },
    seneca_falls: {
      id: 'seneca_falls',
      name: 'Seneca Falls',
      subtitle: 'Cradle of the 1848 Declaration of Sentiments',
      specialty: 'suffrage',
      specialtyLabel: '+25% Suffrage',
      xNorm: 0.418,
      yNorm: 0.465,
      opposition: 25,
      safehouseActive: false,
      editorialPublished: false,
      rivalPamphletActive: false,
      assignments: [],
      lastWeekGain: 0,
      localAllianceActive: false
    },
    syracuse: {
      id: 'syracuse',
      name: 'Syracuse',
      subtitle: 'Erie Canal Coalition Crossroads',
      specialty: 'schooling',
      specialtyLabel: '+25% Schools',
      xNorm: 0.515,
      yNorm: 0.345,
      opposition: 20,
      safehouseActive: false,
      editorialPublished: false,
      rivalPamphletActive: false,
      assignments: [],
      lastWeekGain: 0,
      localAllianceActive: false
    },
    albany: {
      id: 'albany',
      name: 'Albany',
      subtitle: 'Seat of the New York State Legislature',
      specialty: 'suffrage',
      specialtyLabel: 'Capitol Leverage',
      xNorm: 0.725,
      yNorm: 0.425,
      opposition: 38,
      safehouseActive: false,
      editorialPublished: false,
      rivalPamphletActive: false,
      assignments: [],
      lastWeekGain: 0,
      localAllianceActive: false
    },
    nyc: {
      id: 'nyc',
      name: 'New York City',
      subtitle: 'Harbor Metropolis & Broadsheet Hub',
      specialty: 'schooling',
      specialtyLabel: '+25% Petitions',
      xNorm: 0.728,
      yNorm: 0.785,
      opposition: 34,
      safehouseActive: false,
      editorialPublished: false,
      rivalPamphletActive: false,
      assignments: [],
      lastWeekGain: 0,
      localAllianceActive: false
    }
  };
}

export function createInitialRoutes(): RouteState[] {
  return [
    {
      id: 'roc-sen',
      from: 'rochester',
      to: 'seneca_falls',
      label: 'Genesee Post Road',
      weatherDelayed: false,
      weatherTurnsLeft: 0,
      codedCourier: false,
      allianceFlowActive: false
    },
    {
      id: 'roc-syr',
      from: 'rochester',
      to: 'syracuse',
      label: 'Western Erie Canal',
      weatherDelayed: false,
      weatherTurnsLeft: 0,
      codedCourier: false,
      allianceFlowActive: false
    },
    {
      id: 'sen-syr',
      from: 'seneca_falls',
      to: 'syracuse',
      label: 'Cayuga Turnpike',
      weatherDelayed: false,
      weatherTurnsLeft: 0,
      codedCourier: false,
      allianceFlowActive: false
    },
    {
      id: 'syr-alb',
      from: 'syracuse',
      to: 'albany',
      label: 'Mohawk Valley Canal',
      weatherDelayed: false,
      weatherTurnsLeft: 0,
      codedCourier: false,
      allianceFlowActive: false
    },
    {
      id: 'sen-alb',
      from: 'seneca_falls',
      to: 'albany',
      label: 'Cherry Valley Stage',
      weatherDelayed: false,
      weatherTurnsLeft: 0,
      codedCourier: false,
      allianceFlowActive: false
    },
    {
      id: 'alb-nyc',
      from: 'albany',
      to: 'nyc',
      label: 'Hudson River Packet',
      weatherDelayed: false,
      weatherTurnsLeft: 0,
      codedCourier: false,
      allianceFlowActive: false
    }
  ];
}

export function buildSpontaneousDebate(town: TownState, week: number): GazetteEvent {
  const variants = [
    {
      title: `Podium Hijacked in ${town.name}!`,
      body: `During an evening reform assembly in ${town.name}, a vocal bloc of hostile merchants seized the hall podium, shouting down speakers and warning that rapid reform will unsettle trade.`
    },
    {
      title: `Town-Hall Clash at ${town.name}`,
      body: `Rival ward bosses packed the front benches in ${town.name} to interrupt your lecture, challenging your coalition's right to petition the Albany legislature.`
    }
  ];
  const pick = variants[week % variants.length];
  return {
    id: `debate-${town.id}-${week}`,
    kind: 'debate',
    kicker: 'Spontaneous Town-Hall Debate',
    title: pick.title,
    body: pick.body,
    townId: town.id,
    choices: [
      {
        id: 'constitutional',
        label: 'Deliver a Fiery Constitutional Rebuttal',
        effectHint: '+95 signatures to specialty cause, +8 Reputation, +10 local Opposition',
        apply: (ctx) => {
          ctx.addSignatures(town.specialty, 95);
          ctx.changeReputation(8);
          ctx.changeOpposition(town.id, 10);
          return `Your impassioned rebuttal in ${town.name} won loud applause and fresh signatures!`;
        }
      },
      {
        id: 'coalition',
        label: 'Invite All Three Movements to Share the Podium',
        effectHint: '+45 signatures to ALL 3 causes, +9 Coalition Unity, -4 Reputation',
        apply: (ctx) => {
          ctx.addAllSignatures(45);
          ctx.changeUnity(9);
          ctx.changeReputation(-4);
          return `Delegates from all three causes stood together in ${town.name}, strengthening Coalition Unity.`;
        }
      },
      {
        id: 'safehouse',
        label: 'Adjourn Calmly to the Secret Safehouse',
        effectHint: 'Activates Safehouse in town, -16 local Opposition, +55 specialty signatures',
        apply: (ctx) => {
          ctx.setSafehouse(town.id, true);
          ctx.changeOpposition(town.id, -16);
          ctx.addSignatures(town.specialty, 55);
          return `Organizers slipped quietly to the ${town.name} safehouse, preserving safety and momentum.`;
        }
      }
    ]
  };
}

export function buildCoalitionSplitEvent(leading: MovementId, lagging: MovementId, week: number): GazetteEvent {
  const leadMeta = MOVEMENTS[leading];
  const lagMeta = MOVEMENTS[lagging];
  return {
    id: `split-${week}`,
    kind: 'split',
    kicker: 'Coalition Tension in the Convention',
    title: 'Factional Split Threatens the Alliance',
    body: `With ${leadMeta.name} surging ahead while ${lagMeta.name} waits for signatures, several editors threaten to break from the joint convention unless priorities are balanced.`,
    choices: [
      {
        id: 'rebalance',
        label: `Pledge Front-Page Space to ${lagMeta.shortName}`,
        effectHint: `+110 ${lagMeta.shortName} signatures, +10 Coalition Unity, -45 ${leadMeta.shortName} signatures`,
        apply: (ctx) => {
          ctx.addSignatures(lagging, 110);
          ctx.addSignatures(leading, -45);
          ctx.changeUnity(10);
          return `A shared editorial pledge healed the rift and boosted ${lagMeta.shortName}.`;
        }
      },
      {
        id: 'press_ahead',
        label: `Keep Pressing ${leadMeta.shortName} Momentum`,
        effectHint: `+75 ${leadMeta.shortName} signatures, -12 Coalition Unity, +4 Reputation`,
        apply: (ctx) => {
          ctx.addSignatures(leading, 75);
          ctx.changeUnity(-12);
          ctx.changeReputation(4);
          return `${leadMeta.shortName} surged forward, though some allies grumbled at the convention.`;
        }
      },
      {
        id: 'joint_charter',
        label: 'Draft a Joint Unity Resolution',
        effectHint: '+6 Coalition Unity, +5 Reputation, +35 signatures to ALL causes',
        apply: (ctx) => {
          ctx.changeUnity(6);
          ctx.changeReputation(5);
          ctx.addAllSignatures(35);
          return 'Delegates ratified a Joint Unity Resolution keeping all three scrolls moving together.';
        }
      }
    ]
  };
}

export function buildGuestSpeakerEvent(mov: MovementId): GazetteEvent {
  const meta = MOVEMENTS[mov];
  const bonusRes = mov === 'abolition' ? 'press' : mov === 'suffrage' ? 'lecture' : 'petition';
  return {
    id: `speaker-${mov}`,
    kind: 'speaker',
    kicker: 'Prominent Guest Speaker Arrives',
    title: `${meta.speakerName} Joins the Campaign!`,
    body: `Impressed by your growing ${meta.name} petition scrolls, ${meta.speakerName} (${meta.speakerTitle}) has arrived in New York to bolster your civic network (${meta.speakerBonusDesc}).`,
    movement: mov,
    choices: [
      {
        id: 'expand_network',
        label: `Expand Weekly Capacity (${meta.speakerBonusDesc})`,
        effectHint: `Permanently adds +1 weekly resource & +6 Reputation`,
        apply: (ctx) => {
          ctx.grantBonusResource(bonusRes);
          ctx.changeReputation(6);
          return `${meta.speakerName} expanded your weekly organizing network!`;
        }
      },
      {
        id: 'grand_tour',
        label: 'Host an Immediate Grand Lecture Tour',
        effectHint: `+140 ${meta.shortName} signatures, +8 Coalition Unity, +12 Albany Opposition`,
        apply: (ctx) => {
          ctx.addSignatures(mov, 140);
          ctx.changeUnity(8);
          ctx.changeOpposition('albany', 12);
          return `${meta.speakerName}'s grand tour electrified halls across New York!`;
        }
      }
    ]
  };
}

export function buildFloorDebateEvent(mov: MovementId, rep: number, unity: number): GazetteEvent {
  const meta = MOVEMENTS[mov];
  const strongSupport = rep >= 45 && unity >= 45;
  return {
    id: `floor-${mov}`,
    kind: 'floor_debate',
    kicker: 'Albany State Legislature · Floor Debate',
    title: `Vote on the ${meta.billTitle}`,
    body: `Over 1,000 verified New York signatures for ${meta.name} have been carried onto the Assembly floor in Albany! Lawmakers await your coalition's closing argument. (Current Reputation: ${rep}, Unity: ${unity})`,
    movement: mov,
    choices: [
      {
        id: 'moral_mandate',
        label: 'Present the Petition Scrolls with Unified Coalition Backing',
        effectHint: strongSupport
          ? `PASSES ${meta.billTitle}! (+8 Reputation, +12 Backlash Opposition in Albany/NYC)`
          : `PASSES ${meta.billTitle}, but costs -8 Unity to whip reluctant votes`,
        apply: (ctx) => {
          ctx.passBill(mov);
          if (strongSupport) {
            ctx.changeReputation(8);
            ctx.changeOpposition('albany', 12);
            ctx.changeOpposition('nyc', 10);
            return `VICTORY IN ALBANY! The ${meta.billTitle} passed into law!`;
          } else {
            ctx.changeUnity(-8);
            ctx.changeOpposition('albany', 14);
            return `The ${meta.billTitle} squeaked through the Assembly after intense floor bargaining!`;
          }
        }
      },
      {
        id: 'bipartisan_amendment',
        label: 'Offer a Pragmatic Civic Compromise Clause',
        effectHint: `PASSES ${meta.billTitle}, -10 statewide Opposition, +5 Unity, -4 Reputation`,
        apply: (ctx) => {
          ctx.passBill(mov);
          ctx.changeOpposition('all', -10);
          ctx.changeUnity(5);
          ctx.changeReputation(-4);
          return `The ${meta.billTitle} passed with broad backing, calming backlash across New York!`;
        }
      }
    ]
  };
}

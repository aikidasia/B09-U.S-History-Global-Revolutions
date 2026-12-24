import { DiplomaticEvent, EmpireState, FactionId, RegionConfig } from '../types';

export const FACTION_META: Record<
  FactionId,
  { name: string; textureKey: string; color: number; hex: string }
> = {
  liberation: {
    name: 'Liberation Army',
    textureKey: 'token_liberation',
    color: 0x1e6b48,
    hex: '#2f9668',
  },
  france: {
    name: 'France',
    textureKey: 'token_france',
    color: 0x26549c,
    hex: '#3b73c9',
  },
  spain: {
    name: 'Spain',
    textureKey: 'token_spain',
    color: 0xc28a1e,
    hex: '#d69d2c',
  },
  britain: {
    name: 'Britain',
    textureKey: 'token_britain',
    color: 0xa62926,
    hex: '#c93a36',
  },
};

export const TERRAIN_DEFENSE_BONUS: Record<'mountain' | 'valley' | 'port', number> = {
  mountain: 0.75,
  port: 0.25,
  valley: 0.15,
};

export const TERRAIN_LABELS: Record<'mountain' | 'valley' | 'port', string> = {
  mountain: 'Mountain Ridge',
  valley: 'Fertile Valley',
  port: 'Coastal Harbor',
};

export const INITIAL_REGIONS: RegionConfig[] = [
  {
    id: 'plaine_du_nord',
    name: 'Plaine du Nord',
    terrain: 'valley',
    nx: 0.43,
    ny: 0.24,
    neighbors: ['cap_francais', 'massif_du_nord', 'gonaives'],
    initialOwner: 'liberation',
    initialGarrison: 7,
    baseFood: 10,
    initialCropLevel: 1,
    description: 'Cradle of the 1791 uprising. Rich plains linking northern ports to the mountains.',
  },
  {
    id: 'cap_francais',
    name: 'Cap-Français',
    terrain: 'port',
    nx: 0.57,
    ny: 0.21,
    neighbors: ['plaine_du_nord', 'massif_du_nord'],
    initialOwner: 'france',
    initialGarrison: 6,
    baseFood: 6,
    initialCropLevel: 0,
    description: 'Wealthiest harbor in the Caribbean. Key French expeditionary landing port.',
  },
  {
    id: 'massif_du_nord',
    name: 'Massif du Nord',
    terrain: 'mountain',
    nx: 0.65,
    ny: 0.32,
    neighbors: ['cap_francais', 'plaine_du_nord', 'artibonite', 'mornes_matheux'],
    initialOwner: 'liberation',
    initialGarrison: 8,
    baseFood: 6,
    initialCropLevel: 0,
    description: 'Emerald mountain passes granting +75% defense and devastating ambush attrition.',
  },
  {
    id: 'gonaives',
    name: 'Gonaïves',
    terrain: 'port',
    nx: 0.32,
    ny: 0.39,
    neighbors: ['plaine_du_nord', 'artibonite', 'port_au_prince'],
    initialOwner: 'france',
    initialGarrison: 5,
    baseFood: 7,
    initialCropLevel: 0,
    description: 'Sunlit western cove & crossroads. Historic site destined for the 1804 Declaration.',
  },
  {
    id: 'artibonite',
    name: 'Artibonite Valley',
    terrain: 'valley',
    nx: 0.55,
    ny: 0.44,
    neighbors: ['massif_du_nord', 'gonaives', 'mornes_matheux', 'port_au_prince'],
    initialOwner: 'liberation',
    initialGarrison: 6,
    baseFood: 12,
    initialCropLevel: 0,
    description: 'River breadbasket of Saint-Domingue. Prime soil for cassava, maize, and plantains.',
  },
  {
    id: 'mornes_matheux',
    name: 'Mornes des Matheux',
    terrain: 'mountain',
    nx: 0.79,
    ny: 0.44,
    neighbors: ['massif_du_nord', 'artibonite', 'port_au_prince', 'jacmel'],
    initialOwner: 'spain',
    initialGarrison: 6,
    baseFood: 6,
    initialCropLevel: 0,
    description: 'Eastern mountain ridge guarding the frontier. Grants +75% defense and ambush terrain.',
  },
  {
    id: 'port_au_prince',
    name: 'Port-au-Prince',
    terrain: 'port',
    nx: 0.47,
    ny: 0.59,
    neighbors: ['gonaives', 'artibonite', 'mornes_matheux', 'les_cayes', 'jacmel'],
    initialOwner: 'france',
    initialGarrison: 7,
    baseFood: 7,
    initialCropLevel: 0,
    description: 'Grand bay colonial seat and central harbor connecting north and south.',
  },
  {
    id: 'les_cayes',
    name: 'Les Cayes & La Hotte',
    terrain: 'mountain',
    nx: 0.57,
    ny: 0.74,
    neighbors: ['port_au_prince', 'jacmel'],
    initialOwner: 'liberation',
    initialGarrison: 6,
    baseFood: 8,
    initialCropLevel: 0,
    description: 'Rugged southern peaks above coastal coves. Strong mountain bastion (+75% defense).',
  },
  {
    id: 'jacmel',
    name: 'Jacmel',
    terrain: 'port',
    nx: 0.78,
    ny: 0.78,
    neighbors: ['mornes_matheux', 'port_au_prince', 'les_cayes'],
    initialOwner: 'britain',
    initialGarrison: 6,
    baseFood: 7,
    initialCropLevel: 0,
    description: 'Sunlit southern trading harbor coveted by British maritime squadrons.',
  },
];

export function createInitialEmpires(): Record<Exclude<FactionId, 'liberation'>, EmpireState> {
  return {
    france: {
      id: 'france',
      name: 'France',
      status: 'hostile',
      attitude: 28,
      pactTurnsLeft: 0,
      rivalryCooldown: 0,
      colorHex: '#3b73c9',
    },
    spain: {
      id: 'spain',
      name: 'Spain',
      status: 'neutral',
      attitude: 52,
      pactTurnsLeft: 0,
      rivalryCooldown: 0,
      colorHex: '#d69d2c',
    },
    britain: {
      id: 'britain',
      name: 'Britain',
      status: 'neutral',
      attitude: 42,
      pactTurnsLeft: 0,
      rivalryCooldown: 0,
      colorHex: '#c93a36',
    },
  };
}

export const CAMPAIGN_EVENTS: DiplomaticEvent[] = [
  {
    id: 'ev_1793_spanish_muskets',
    year: 1793,
    kicker: '1793 · Frontier Envoy',
    title: 'Spanish Crown Offers Arms Against France',
    description:
      'Madrid seeks to seize Saint-Domingue from revolutionary France and offers muskets and provisions along the eastern ridges—if you strike French harbors.',
    choices: [
      {
        id: 'accept_spain',
        label: 'Accept Spanish Arms & Tactical Truce',
        effectText: '+20 Food, +3 Regiments, Spain +25 Attitude, France -15 Attitude',
        apply: (ctx) => {
          ctx.addFood(20);
          ctx.reinforceLiberation(3);
          ctx.shiftEmpire('spain', 25, 'allied');
          ctx.shiftEmpire('france', -15, 'hostile');
          return 'Spanish crates of powder reach Massif du Nord; temporary frontier truce sealed.';
        },
      },
      {
        id: 'stay_independent',
        label: 'Refuse Foreign Terms & Rally Autonomous Militias',
        effectText: '+12 Morale, +18 Leverage, Spain -10 Attitude',
        apply: (ctx) => {
          ctx.addMorale(12);
          ctx.addLeverage(18);
          ctx.shiftEmpire('spain', -10);
          return 'Your refusal inspires island-wide resolve and boosts Diplomatic Leverage.';
        },
      },
    ],
  },
  {
    id: 'ev_1794_abolition_decree',
    year: 1794,
    kicker: '1794 · Shifting Alliances',
    title: 'Paris Decree of Abolition vs. British Landing',
    description:
      'The French Republic proclaims emancipation to win your support against invading British fleets—yet colonial planters still whisper betrayal.',
    choices: [
      {
        id: 'align_france',
        label: 'Leverage the Decree & Turn Against Britain',
        effectText: '+15 Morale, France becomes Allied (+35), Britain Hostile (-25)',
        apply: (ctx) => {
          ctx.addMorale(15);
          ctx.shiftEmpire('france', 35, 'allied');
          ctx.shiftEmpire('britain', -25, 'hostile');
          return 'Emancipation is proclaimed across the valleys! French ports stand down while Britain attacks.';
        },
      },
      {
        id: 'play_both',
        label: 'Demand Autonomous Command & Sow Anglo-French Strife',
        effectText: '+22 Leverage, +10 Food, Both Empires Distracted',
        apply: (ctx) => {
          ctx.addLeverage(22);
          ctx.addFood(10);
          ctx.shiftEmpire('france', 10);
          ctx.shiftEmpire('britain', -10);
          return 'Rival European admirals clash at sea while your mountain strongholds grow stronger.';
        },
      },
    ],
  },
  {
    id: 'ev_1796_tribute_demand',
    year: 1796,
    kicker: '1796 · Sudden Tribute Demand',
    title: 'British Admiralty Demands Sugar Tribute',
    description:
      'A British squadron off Jacmel threatens a total coastal blockade unless you surrender 30 Provisions in export tribute.',
    choices: [
      {
        id: 'defy_tribute',
        label: 'Defy the Blockade & Feed the People',
        effectText: '+14 Morale, +15 Leverage, Britain launches +3 Regiments',
        apply: (ctx) => {
          ctx.addMorale(14);
          ctx.addLeverage(15);
          ctx.shiftEmpire('britain', -20, 'hostile');
          const loc = ctx.spawnExpedition('britain', 3);
          return `You reject colonial tribute! British marines reinforce ${loc}, but morale surges.`;
        },
      },
      {
        id: 'pay_tribute',
        label: 'Pay Temporary Tribute to Buy Time',
        effectText: '-28 Food, -6 Morale, Britain Neutral (+25)',
        apply: (ctx) => {
          ctx.addFood(-28);
          ctx.addMorale(-6);
          ctx.shiftEmpire('britain', 25, 'neutral');
          return 'Merchant sloops deliver provisions to lift the blockade, buying precious seasons.';
        },
      },
    ],
  },
  {
    id: 'ev_1799_betrayed_pact',
    year: 1799,
    kicker: '1799 · Betrayed Pact!',
    title: 'Secret European Treaty Leaks from Madrid',
    description:
      'Envoys uncover a secret European pact: rival powers conspired to partition Saint-Domingue and restore plantation rule!',
    choices: [
      {
        id: 'expose_betrayal',
        label: 'Expose the Treachery & Fortify the Mornes',
        effectText: '+16 Morale, +3 Regiments, Spain & France marked Betrayed',
        apply: (ctx) => {
          ctx.addMorale(16);
          ctx.reinforceLiberation(3);
          ctx.shiftEmpire('spain', -25, 'betrayed');
          ctx.shiftEmpire('france', -20, 'betrayed');
          return 'News of European treachery unites the mountains; volunteers pour into the Liberation Army!';
        },
      },
      {
        id: 'trade_britain',
        label: 'Sign Secret Maritime Trade Convention with Britain',
        effectText: '+30 Food, +15 Leverage, Britain Neutral (+22), France -20',
        apply: (ctx) => {
          ctx.addFood(30);
          ctx.addLeverage(15);
          ctx.shiftEmpire('britain', 22, 'neutral');
          ctx.shiftEmpire('france', -20, 'betrayed');
          return 'Open trade ships unload grain at coastal ports while European rivals fume.';
        },
      },
    ],
  },
  {
    id: 'ev_1802_expedition_armada',
    year: 1802,
    kicker: '1802 · Great Expeditionary Wave',
    title: 'Imperial Armada Sails to Restore Slavery',
    description:
      'A massive European expeditionary fleet appears on the northern horizon with orders to disarm the Liberation Army and undo universal emancipation!',
    choices: [
      {
        id: 'scorched_mountains',
        label: 'Retreat to Emerald Ridges & Unleash Mountain Ambush',
        effectText: '+15 Morale, +4 Regiments, France lands +4 Regiments',
        apply: (ctx) => {
          ctx.addMorale(15);
          ctx.reinforceLiberation(4);
          ctx.shiftEmpire('france', -40, 'betrayed');
          const loc = ctx.spawnExpedition('france', 4);
          return `Expeditionary troops storm ${loc}, but mountain citadels stand ready for decisive resistance!`;
        },
      },
      {
        id: 'diplomatic_wedge',
        label: 'Play Britain Against the Armada with Urgent Envoys',
        effectText: '-20 Leverage, France lands only +2 Regiments, Britain Neutral',
        apply: (ctx) => {
          ctx.addLeverage(-20);
          ctx.shiftEmpire('france', -30, 'hostile');
          ctx.shiftEmpire('britain', 20, 'neutral');
          const loc = ctx.spawnExpedition('france', 2);
          return `British frigates harass the armada's supply lines, cutting the landing at ${loc} in half!`;
        },
      },
    ],
  },
];

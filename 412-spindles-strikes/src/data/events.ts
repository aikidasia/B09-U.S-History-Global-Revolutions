import type { ActiveModal } from '../types';

export interface EventTemplate {
  id: string;
  build: (ctx: {
    workdayHours: number;
    unrest: number;
    loomWear: number;
    housingTier: number;
    wageTier: number;
    funds: number;
  }) => ActiveModal;
}

export const TEN_HOUR_PETITION: EventTemplate = {
  id: 'ten_hour_petition',
  build: ({ workdayHours }) => ({
    id: 'ten_hour_petition',
    category: 'petition',
    tagText: 'Worker Petition',
    title: 'Petition for the 10-Hour Workday',
    body: `Over eighty weavers from the Millbrook boardinghouses have signed a crisp linen petition. "Thirteen hours beside clattering spindles leaves neither time for evening lectures nor rest," their spokeswoman declares. Currently the shift bell rings for ${workdayHours} hours.`,
    choices: [
      {
        id: 'enact_10h',
        label: 'Mediate & Enact the 10-Hour Workday',
        effectSummary: 'Sets workday to 10h · Unrest -22% · Builds lasting labor peace',
        tone: 'mediate',
      },
      {
        id: 'compromise_11h',
        label: 'Compromise at 11 Hours & Tea Stipend (-$25)',
        effectSummary: 'Sets workday to 11h · -$25 funds · Unrest -11%',
        tone: 'neutral',
      },
      {
        id: 'reject_fine',
        label: 'Dismiss Petition & Post Production Fines',
        effectSummary: 'Keeps current hours · +$20 fines · Unrest +16% · Risks rent strike',
        tone: 'crackdown',
      },
    ],
  }),
};

export const TURNOUT_WALKOUT: EventTemplate = {
  id: 'turnout_walkout',
  build: ({ workdayHours }) => ({
    id: 'turnout_walkout',
    category: 'turnout',
    tagText: 'Mill Turn-Out!',
    title: 'Weavers Stage a Courtyard Turn-Out',
    body: `Exhausted by high loom speeds and ${workdayHours}-hour shifts, dozens of mill workers have stepped away from their bobbins and marched into the cobblestone courtyard singing labor hymns. Cloth output has halted until you respond.`,
    choices: [
      {
        id: 'mediate_turnout',
        label: 'Mediate: Raise Wages & Shorten Shift by 1 Hour',
        effectSummary: 'Ends walkout immediately · Lowers hours & improves wages · Unrest -24%',
        tone: 'mediate',
      },
      {
        id: 'bonus_turnout',
        label: 'Offer One-Time Relief Bonus (-$45)',
        effectSummary: 'Ends walkout · -$45 treasury · Unrest -14%',
        tone: 'neutral',
      },
      {
        id: 'crackdown_turnout',
        label: 'Crack Down: Fine Strike Leaders & Enforce Quotas',
        effectSummary: '+$25 fines · Forces looms back on · Unrest +18% · Triggers Rent Strike!',
        tone: 'crackdown',
      },
    ],
  }),
};

export const RENT_STRIKE_SITIN: EventTemplate = {
  id: 'rent_strike_sitin',
  build: () => ({
    id: 'rent_strike_sitin',
    category: 'turnout',
    tagText: 'Escalation · Sit-In',
    title: 'Boardinghouse Rent Strike & Sit-In',
    body: `Word of your fines against strike leaders has swept through the rowhouses. Boarders have locked the dining hall doors, refusing boardinghouse rent and organizing a sit-in across the lane.`,
    choices: [
      {
        id: 'waive_fines',
        label: 'Repeal Fines & Upgrade Boardinghouse Fare (-$40)',
        effectSummary: 'Ends sit-in · Upgrades housing · -$40 funds · Unrest -25%',
        tone: 'mediate',
      },
      {
        id: 'hold_firm',
        label: 'Withhold Pantry Supplies & Hold Firm',
        effectSummary: 'Sit-in continues 2 days (-35% output) · Unrest +14%',
        tone: 'crackdown',
      },
    ],
  }),
};

export const LEGISLATIVE_INQUIRY: EventTemplate = {
  id: 'legislative_inquiry',
  build: ({ workdayHours, loomWear, housingTier }) => {
    const humane = workdayHours <= 11 && housingTier >= 1 && loomWear < 55;
    return {
      id: 'legislative_inquiry',
      category: 'inquiry',
      tagText: 'State Inquiry',
      title: 'Legislative Factory-Hour Inquiry Arrives',
      body: humane
        ? `A Massachusetts state committee has arrived to inspect Millbrook's ledgers, loom floor, and boardinghouses. Finding humane ${workdayHours}-hour shifts and well-kept quarters, the commissioners nod in approval.`
        : `State legislators have arrived in Millbrook following worker petitions! They scrutinize your ${workdayHours}-hour workday, ${Math.round(loomWear)}% loom wear, and boardinghouse conditions with grave concern.`,
      choices: humane
        ? [
            {
              id: 'accept_commendation',
              label: 'Accept State Commendation & Civic Grant (+$55)',
              effectSummary: '+$55 treasury · Unrest -12% · Boosts town standing',
              tone: 'mediate',
            },
          ]
        : [
            {
              id: 'reform_pledge',
              label: 'Pledge Reform: Cut Workday to 11h & Repair Looms (-$30)',
              effectSummary: 'Sets hours <= 11h · -$30 funds · Loom wear -25% · Unrest -14%',
              tone: 'mediate',
            },
            {
              id: 'pay_penalty',
              label: 'Pay State Labor Penalty (-$60) & Keep Operations',
              effectSummary: '-$60 treasury · Unrest +6%',
              tone: 'crackdown',
            },
          ],
    };
  },
};

export const RIVER_DROUGHT: EventTemplate = {
  id: 'river_drought',
  build: () => ({
    id: 'river_drought',
    category: 'event',
    tagText: 'River Event',
    title: 'Autumn River Drought Lowers the Canal',
    body: `Three dry weeks upstream have dropped the river level along the millrace. The oak waterwheel turns sluggishly, capping water power for the next 3 days.`,
    choices: [
      {
        id: 'adapt_drought',
        label: 'Ease Loom Pace & Let Workers Rest',
        effectSummary: 'Water flow capped for 3 days · Unrest -6% · Less loom wear',
        tone: 'mediate',
      },
      {
        id: 'dredge_canal',
        label: 'Hire Canal Dredgers (-$35) to Clear Sluice',
        effectSummary: '-$35 funds · Shortens drought to 1 day',
        tone: 'neutral',
      },
    ],
  }),
};

export const COTTON_MARKET_BOOM: EventTemplate = {
  id: 'market_boom',
  build: () => ({
    id: 'market_boom',
    category: 'event',
    tagText: 'Boston Market',
    title: 'Boston Textile Merchants Raise Cloth Prices',
    body: `Coastal schooners bound for Boston and Providence are paying a premium for fine woven cotton! Cloth sells for +30% per bolt for the next 3 days.`,
    choices: [
      {
        id: 'share_boom',
        label: 'Share a Small Bonus with Weavers (-$20)',
        effectSummary: '+30% cloth price (3d) · -$20 funds · Unrest -10%',
        tone: 'mediate',
      },
      {
        id: 'pocket_boom',
        label: 'Keep Full Profits for the Mill Ledger',
        effectSummary: '+30% cloth price (3d) · Unrest +4%',
        tone: 'neutral',
      },
    ],
  }),
};

export const COTTON_MARKET_SLUMP: EventTemplate = {
  id: 'market_slump',
  build: () => ({
    id: 'market_slump',
    category: 'event',
    tagText: 'Boston Market',
    title: 'Imported Calico Triggers a Market Slump',
    body: `A glut of imported cloth at the Boston wharves has pushed wholesale prices down by 25% for the next 3 days. Mill owners across the valley are tempted to cut wages.`,
    choices: [
      {
        id: 'absorb_slump',
        label: 'Absorb the Slump & Protect Worker Wages',
        effectSummary: '-25% cloth price (3d) · Unrest -6%',
        tone: 'mediate',
      },
      {
        id: 'cut_wages_slump',
        label: 'Trim Wages One Tier to Guard Margins',
        effectSummary: '-25% cloth price (3d) · Lowers wage tier · Unrest +12%',
        tone: 'crackdown',
      },
    ],
  }),
};

export const EARLY_FROST: EventTemplate = {
  id: 'early_frost',
  build: () => ({
    id: 'early_frost',
    category: 'event',
    tagText: 'Weather Event',
    title: 'Early October Frost Chills the Rowhouses',
    body: `A sharp New England frost has swept down the valley overnight. The boardinghouse stoves require extra cordwood and warm stew to keep the mill workers healthy.`,
    choices: [
      {
        id: 'extra_wood',
        label: 'Stock Extra Cordwood & Warm Broth (-$28)',
        effectSummary: '-$28 funds · Unrest -8% · Prevents frost unrest',
        tone: 'mediate',
      },
      {
        id: 'ration_coal',
        label: 'Ration Hearth Wood for 3 Days',
        effectSummary: 'Saves funds · Frost chills boardinghouses (+3.5 unrest/day for 3d)',
        tone: 'crackdown',
      },
    ],
  }),
};

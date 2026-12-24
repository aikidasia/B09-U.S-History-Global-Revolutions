import type { GameEvent, NodeId, RegionDefinition, SimState } from '../types';

export const TERM_DATES: string[] = [
  'Mar 1957', 'Sep 1957',
  'Mar 1958', 'Sep 1958',
  'Mar 1959', 'Sep 1959',
  'Mar 1960', 'Sep 1960',
  'Mar 1961', 'Sep 1961',
  'Mar 1962', 'Sep 1962',
  'Mar 1963', 'Sep 1963',
  'Mar 1964', 'Sep 1964',
];

export function computeElectricity(s: SimState): number {
  const baseByStage = [12, 42, 88];
  const base = baseByStage[s.stages.dam];
  const waterFactor = Math.max(0.35, s.voltaWater / 100);
  return Math.round(base * waterFactor * (1 + s.energyEfficiencyBonus));
}

export function isNonAlignedBalanced(alignment: number): boolean {
  return Math.abs(alignment) <= 15;
}

export const REGIONS: Record<NodeId, RegionDefinition> = {
  dam: {
    id: 'dam',
    name: 'Akosombo Hydroelectric Dam',
    shortName: 'Akosombo Dam',
    textureKey: 'node_dam',
    frameSize: 256,
    mapX: 0.80,
    mapY: 0.55,
    stageNames: ['Volta Survey Cofferdam', 'Concrete Spillway Works', 'Akosombo Hydro Powerhouse'],
    description:
      'Harness the Volta River to generate clean sovereign power (MW) for Ghanaian industry. Watch Volta Water levels during Harmattan droughts.',
    actions: [
      {
        id: 'dam_upgrade',
        label: 'Construct Next Dam Stage',
        cost: 22,
        effectSummary: '+30–46 MW capacity • +14 Sovereign Growth',
        canRun: (s) => {
          if (s.stages.dam >= 2) return { ok: false, reason: 'Akosombo Dam completed' };
          if (s.usedActionsThisTerm.includes('dam_upgrade')) return { ok: false, reason: 'Done this term' };
          if (s.treasury < 22) return { ok: false, reason: 'Need £22M' };
          return { ok: true };
        },
        apply: (s) => {
          s.treasury -= 22;
          s.stages.dam = Math.min(2, s.stages.dam + 1) as 0 | 1 | 2;
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 14);
          s.electricity = computeElectricity(s);
          return `Akosombo upgraded to Stage ${s.stages.dam + 1}! +14 Growth`;
        },
      },
      {
        id: 'dam_sluice',
        label: 'Volta Watershed & Sluice Management',
        cost: 8,
        effectSummary: '+18% Volta Water Level • Drought resilience',
        canRun: (s) => {
          if (s.voltaWater >= 98) return { ok: false, reason: 'Reservoir full' };
          if (s.usedActionsThisTerm.includes('dam_sluice')) return { ok: false, reason: 'Done this term' };
          if (s.treasury < 8) return { ok: false, reason: 'Need £8M' };
          return { ok: true };
        },
        apply: (s) => {
          s.treasury -= 8;
          s.voltaWater = Math.min(100, s.voltaWater + 18);
          s.electricity = computeElectricity(s);
          return 'Volta water reserves restored (+18%)!';
        },
      },
      {
        id: 'dam_loan_build',
        label: 'International Hydro Syndicate Loan',
        cost: 0,
        effectSummary: '+£20M Treasury • +16 Foreign Debt',
        canRun: (s) => {
          if (s.usedActionsThisTerm.includes('dam_loan_build')) return { ok: false, reason: 'Done this term' };
          if (s.foreignDebt >= 88) return { ok: false, reason: 'Debt ceiling near!' };
          return { ok: true };
        },
        apply: (s) => {
          s.treasury += 20;
          s.foreignDebt = Math.min(100, s.foreignDebt + 16);
          return 'Secured £20M hydro syndicate loan (+16 Debt).';
        },
      },
    ],
  },

  cocoa: {
    id: 'cocoa',
    name: 'Cocoa & Value-Added Belt',
    shortName: 'Cocoa Belt',
    textureKey: 'node_cocoa',
    frameSize: 256,
    mapX: 0.42,
    mapY: 0.54,
    stageNames: ['Raw Cocoa Plantations', 'Cooperative Marketing Board', 'Domestic Chocolate & Processing Plant'],
    description:
      'Raw cocoa exports swing wildly with global prices. Pair Akosombo Electricity with local processing plants to stabilize sovereign income.',
    actions: [
      {
        id: 'cocoa_upgrade',
        label: 'Build Value-Added Processing',
        cost: 18,
        effectSummary: 'Requires 25+ MW for Stage 3 • Stabilizes income • +12 Growth',
        canRun: (s) => {
          if (s.stages.cocoa >= 2) return { ok: false, reason: 'Full processing built' };
          if (s.usedActionsThisTerm.includes('cocoa_upgrade')) return { ok: false, reason: 'Done this term' };
          if (s.stages.cocoa === 1 && s.electricity < 25) return { ok: false, reason: 'Needs 25+ MW Power' };
          if (s.treasury < 18) return { ok: false, reason: 'Need £18M' };
          return { ok: true };
        },
        apply: (s) => {
          s.treasury -= 18;
          s.stages.cocoa = Math.min(2, s.stages.cocoa + 1) as 0 | 1 | 2;
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 12);
          return `Cocoa Belt upgraded to Stage ${s.stages.cocoa + 1}! +12 Growth`;
        },
      },
      {
        id: 'cocoa_coop',
        label: 'Farmer Cooperative Support',
        cost: 9,
        effectSummary: '+£4M next export yield • +4 Sovereign Growth',
        canRun: (s) => {
          if (s.usedActionsThisTerm.includes('cocoa_coop')) return { ok: false, reason: 'Done this term' };
          if (s.treasury < 9) return { ok: false, reason: 'Need £9M' };
          return { ok: true };
        },
        apply: (s) => {
          s.treasury -= 9;
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 4);
          s.cocoaPrice = Math.min(145, s.cocoaPrice + 8);
          return 'Cooperative harvest graded premium (+4 Growth)!';
        },
      },
    ],
  },

  port: {
    id: 'port',
    name: 'Tema & Takoradi Ports',
    shortName: 'Coastal Ports',
    textureKey: 'node_port',
    frameSize: 512,
    mapX: 0.38,
    mapY: 0.83,
    stageNames: ['Surfboat & Timber Jetty', 'Deep-Water Cargo Quay', 'Modern Tema–Takoradi Hub'],
    description:
      'Ghana’s Atlantic gateway. Expanding deep-water berths relieves Port Bottlenecks and multiplies export & trade revenues.',
    actions: [
      {
        id: 'port_upgrade',
        label: 'Expand Deep-Water Berths',
        cost: 16,
        effectSummary: '+20% Trade Revenue • Clears Bottleneck • +10 Growth',
        canRun: (s) => {
          if (s.stages.port >= 2) return { ok: false, reason: 'Max port capacity' };
          if (s.usedActionsThisTerm.includes('port_upgrade')) return { ok: false, reason: 'Done this term' };
          if (s.treasury < 16) return { ok: false, reason: 'Need £16M' };
          return { ok: true };
        },
        apply: (s) => {
          s.treasury -= 16;
          s.stages.port = Math.min(2, s.stages.port + 1) as 0 | 1 | 2;
          s.portBottleneck = false;
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 10);
          return `Tema–Takoradi Ports expanded to Stage ${s.stages.port + 1}! +10 Growth`;
        },
      },
      {
        id: 'port_clear',
        label: 'Emergency Harbor Shift & Cranes',
        cost: 7,
        effectSummary: 'Clears Port Bottleneck • +£5M immediate customs',
        canRun: (s) => {
          if (!s.portBottleneck) return { ok: false, reason: 'No bottleneck active' };
          if (s.usedActionsThisTerm.includes('port_clear')) return { ok: false, reason: 'Done this term' };
          if (s.treasury < 7) return { ok: false, reason: 'Need £7M' };
          return { ok: true };
        },
        apply: (s) => {
          s.treasury -= 7;
          s.treasury += 5;
          s.portBottleneck = false;
          return 'Port bottleneck cleared! Cargo moving smoothly.';
        },
      },
    ],
  },

  school: {
    id: 'school',
    name: 'Universal Primary Schools',
    shortName: 'Schools',
    textureKey: 'node_school',
    frameSize: 512,
    mapX: 0.57,
    mapY: 0.34,
    stageNames: ['Courtyard Primary Classrooms', 'National Modernist Schools', 'University & Teacher College'],
    description:
      'Universal free education powers long-term Ghanaian self-reliance. Expanding enrollment increases Teacher Demand—fund teacher training!',
    actions: [
      {
        id: 'school_upgrade',
        label: 'Expand National School Network',
        cost: 15,
        effectSummary: '+22% Literacy • +11 Growth • -14% Teacher Supply',
        canRun: (s) => {
          if (s.stages.school >= 2) return { ok: false, reason: 'University campus built' };
          if (s.usedActionsThisTerm.includes('school_upgrade')) return { ok: false, reason: 'Done this term' };
          if (s.treasury < 15) return { ok: false, reason: 'Need £15M' };
          return { ok: true };
        },
        apply: (s) => {
          s.treasury -= 15;
          s.stages.school = Math.min(2, s.stages.school + 1) as 0 | 1 | 2;
          s.education = Math.min(100, s.education + 22);
          s.teacherSupply = Math.max(30, s.teacherSupply - 14);
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 11);
          return `Schools expanded to Stage ${s.stages.school + 1}! Watch teacher supply.`;
        },
      },
      {
        id: 'school_teachers',
        label: 'Train & Hire New Teachers',
        cost: 8,
        effectSummary: '+22% Teacher Supply • +6% Literacy • +3 Growth',
        canRun: (s) => {
          if (s.teacherSupply >= 98) return { ok: false, reason: 'Teachers fully staffed' };
          if (s.usedActionsThisTerm.includes('school_teachers')) return { ok: false, reason: 'Done this term' };
          if (s.treasury < 8) return { ok: false, reason: 'Need £8M' };
          return { ok: true };
        },
        apply: (s) => {
          s.treasury -= 8;
          s.teacherSupply = Math.min(100, s.teacherSupply + 22);
          s.education = Math.min(100, s.education + 6);
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 3);
          return 'New Ghanaian teachers graduated (+22% Teacher Supply)!';
        },
      },
    ],
  },

  accra: {
    id: 'accra',
    name: 'Accra Capital & Summit Hall',
    shortName: 'Accra Summit',
    textureKey: 'node_accra',
    frameSize: 512,
    mapX: 0.68,
    mapY: 0.79,
    stageNames: ['Black Star Independence Arch', 'Civic Assembly & Trade Ministry', 'Pan-African Summit Complex'],
    description:
      'Host Pan-African solidarity conferences and steer Ghana’s Non-Aligned Trade Strategy—forging equal ties with both Western & Eastern blocs.',
    actions: [
      {
        id: 'accra_summit',
        label: 'Host Pan-African Solidarity Summit',
        cost: 14,
        effectSummary: 'Upgrades Accra • +12 Sovereign Growth • Balances Diplomacy',
        canRun: (s) => {
          if (s.usedActionsThisTerm.includes('accra_summit')) return { ok: false, reason: 'Done this term' };
          if (s.treasury < 14) return { ok: false, reason: 'Need £14M' };
          return { ok: true };
        },
        apply: (s) => {
          s.treasury -= 14;
          s.summitsHosted += 1;
          if (s.stages.accra < 2) {
            s.stages.accra = Math.min(2, s.stages.accra + 1) as 0 | 1 | 2;
          }
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 12);
          // Pulls alignment gently toward 0 (non-aligned center)
          if (s.alignment > 0) s.alignment = Math.max(0, s.alignment - 8);
          else if (s.alignment < 0) s.alignment = Math.min(0, s.alignment + 8);
          return 'Pan-African Summit in Accra applauded across the continent! +12 Growth';
        },
      },
      {
        id: 'accra_repay_debt',
        label: 'Retire Foreign Debt Tranche',
        cost: 12,
        effectSummary: '-14 Foreign Debt • +3 Sovereign Growth',
        canRun: (s) => {
          if (s.foreignDebt <= 0) return { ok: false, reason: 'Zero foreign debt' };
          if (s.usedActionsThisTerm.includes('accra_repay_debt')) return { ok: false, reason: 'Done this term' };
          if (s.treasury < 12) return { ok: false, reason: 'Need £12M' };
          return { ok: true };
        },
        apply: (s) => {
          s.treasury -= 12;
          s.foreignDebt = Math.max(0, s.foreignDebt - 14);
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 3);
          return 'Foreign debt tranche retired (-14 Debt, +3 Growth)!';
        },
      },
      {
        id: 'accra_nonaligned_envoy',
        label: 'Non-Aligned Trade Mission',
        cost: 6,
        effectSummary: 'Re-centers West↔East Trade • +£9M Equal Trade Pact',
        canRun: (s) => {
          if (s.usedActionsThisTerm.includes('accra_nonaligned_envoy')) return { ok: false, reason: 'Done this term' };
          if (s.treasury < 6) return { ok: false, reason: 'Need £6M' };
          return { ok: true };
        },
        apply: (s) => {
          s.treasury -= 6;
          s.treasury += 9;
          if (s.alignment > 0) s.alignment = Math.max(0, s.alignment - 14);
          else if (s.alignment < 0) s.alignment = Math.min(0, s.alignment + 14);
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 2);
          return 'Equal West & East trade pact signed (+£3M net, Balanced)!';
        },
      },
    ],
  },
};

export const DYNAMIC_EVENTS: GameEvent[] = [
  {
    id: 'cocoa_crash',
    kicker: 'Global Commodity Alert',
    title: 'Sudden Drop in Global Cocoa Demand',
    description:
      'Speculators in London and New York have driven raw cocoa bean prices down sharply. Regions relying solely on raw exports face a revenue squeeze.',
    choices: [
      {
        id: 'buffer_fund',
        label: 'Activate Cocoa Stabilization Reserve',
        effectText: '-£8M Treasury • Cushions price drop (-14 index instead of -28) • +3 Growth',
        apply: (s) => {
          s.treasury -= 8;
          s.cocoaPrice = Math.max(55, s.cocoaPrice - 14);
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 3);
          return 'Stabilization reserve protected farmers during cocoa slump.';
        },
      },
      {
        id: 'ride_market',
        label: 'Absorb Open-Market Crash',
        effectText: 'Global Cocoa Price -28 • Value-added factories still pay full yield',
        apply: (s) => {
          s.cocoaPrice = Math.max(55, s.cocoaPrice - 28);
          return 'Global cocoa prices tumbled—domestic processing is key!';
        },
      },
    ],
  },
  {
    id: 'volta_drought',
    kicker: 'Volta Basin Weather Dispatch',
    title: 'Severe Harmattan Drought Lowers Volta River',
    description:
      'Prolonged dry winds from the north have lowered tributary inflows into the Volta basin, threatening Akosombo hydroelectric generation.',
    choices: [
      {
        id: 'ration_water',
        label: 'Fund Upstream Conservation & Sluices',
        effectText: '-£9M Treasury • Water drops only -8% instead of -24%',
        apply: (s) => {
          s.treasury -= 9;
          s.voltaWater = Math.max(30, s.voltaWater - 8);
          s.electricity = computeElectricity(s);
          return 'Watershed conservation cushioned the Volta drought.';
        },
      },
      {
        id: 'accept_drought',
        label: 'Reduce Turbine Flow Temporarily',
        effectText: 'Volta Water -24% • Preserves Treasury',
        apply: (s) => {
          s.voltaWater = Math.max(30, s.voltaWater - 24);
          s.electricity = computeElectricity(s);
          return 'Volta water levels dropped sharply—MW output reduced.';
        },
      },
    ],
  },
  {
    id: 'enrollment_surge',
    kicker: 'Ministry of Education Bulletin',
    title: 'Historic Primary School Enrollment Surge',
    description:
      'Families across Ashanti, Northern, and Coastal regions are enrolling children in record numbers. Classrooms urgently need trained teachers.',
    choices: [
      {
        id: 'emergency_college',
        label: 'Launch Fast-Track Teacher Colleges',
        effectText: '-£10M Treasury • +10% Literacy • +12% Teacher Supply • +5 Growth',
        apply: (s) => {
          s.treasury -= 10;
          s.education = Math.min(100, s.education + 10);
          s.teacherSupply = Math.min(100, s.teacherSupply + 12);
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 5);
          return 'Fast-track colleges met the enrollment surge (+5 Growth)!';
        },
      },
      {
        id: 'double_shifts',
        label: 'Run Double-Shift Classrooms',
        effectText: '+8% Literacy • -18% Teacher Supply (overcrowding risk)',
        apply: (s) => {
          s.education = Math.min(100, s.education + 8);
          s.teacherSupply = Math.max(25, s.teacherSupply - 18);
          return 'Double shifts kept doors open, but teachers are stretched thin.';
        },
      },
    ],
  },
  {
    id: 'port_bottleneck',
    kicker: 'Tema–Takoradi Maritime Notice',
    title: 'Coastal Port Bottleneck Delays Exports',
    description:
      'Timber, bauxite, and cocoa freighters are queuing outside the breakwater due to limited deep-water berths and crane capacity.',
    choices: [
      {
        id: 'night_shifts',
        label: 'Authorize 24-Hour Harbor Shifts',
        effectText: '-£7M Treasury • Prevents Bottleneck • +3 Growth',
        apply: (s) => {
          s.treasury -= 7;
          s.portBottleneck = false;
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 3);
          return 'Round-the-clock dockworkers cleared the harbor backlog!';
        },
      },
      {
        id: 'delay_berths',
        label: 'Queue Freighters Offshore',
        effectText: 'Port Bottleneck active (-25% export income until cleared)',
        apply: (s) => {
          s.portBottleneck = true;
          return 'Port bottleneck active—clear or expand Tema/Takoradi Ports.';
        },
      },
    ],
  },
  {
    id: 'western_envoy',
    kicker: 'Diplomatic Cable • Non-Aligned Desk',
    title: 'Western Industrial Credit Offer',
    description:
      'Western trade envoys offer immediate machinery credits for port cranes and dam steel, but leaning too far West may upset non-aligned trade symmetry.',
    choices: [
      {
        id: 'accept_west',
        label: 'Accept Western Credit Package',
        effectText: '+£16M Treasury • +10 Foreign Debt • Shifts Alignment -16 (West)',
        apply: (s) => {
          s.treasury += 16;
          s.foreignDebt = Math.min(100, s.foreignDebt + 10);
          s.alignment = Math.max(-50, s.alignment - 16);
          return 'Western machinery credit signed (Alignment shifted West).';
        },
      },
      {
        id: 'equal_terms_west',
        label: 'Insist on Sovereign Non-Aligned Terms',
        effectText: '+£6M Cash Trade • Zero Debt • Keeps Balance Centered • +4 Growth',
        apply: (s) => {
          s.treasury += 6;
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 4);
          return 'Non-aligned terms upheld (+£6M, +4 Growth)!';
        },
      },
    ],
  },
  {
    id: 'eastern_envoy',
    kicker: 'Diplomatic Cable • Non-Aligned Desk',
    title: 'Eastern Bloc Technical & Barter Delegation',
    description:
      'Eastern bloc engineers propose bartering cocoa shipments for hydroelectric turbines and tractors. Pairing this with Western trade preserves non-alignment.',
    choices: [
      {
        id: 'accept_east',
        label: 'Sign Technical Barter Agreement',
        effectText: '+£14M Treasury • +6 Foreign Debt • Shifts Alignment +16 (East)',
        apply: (s) => {
          s.treasury += 14;
          s.foreignDebt = Math.min(100, s.foreignDebt + 6);
          s.alignment = Math.min(50, s.alignment + 16);
          return 'Eastern barter agreement signed (Alignment shifted East).';
        },
      },
      {
        id: 'student_exchange',
        label: 'Negotiate Engineering Scholarships Instead',
        effectText: '+8% Literacy • +6% Teacher Supply • Keeps Balance Centered',
        apply: (s) => {
          s.education = Math.min(100, s.education + 8);
          s.teacherSupply = Math.min(100, s.teacherSupply + 6);
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 4);
          return 'Ghanaian engineering scholars depart for technical training!';
        },
      },
    ],
  },
  {
    id: 'energy_breakthrough',
    kicker: 'Volta Engineering Corps',
    title: 'Hydroelectric Efficiency Breakthrough',
    description:
      'Ghanaian civil engineers have designed improved penstock intake geometry that extracts more megawatts per cubic meter of Volta river flow.',
    choices: [
      {
        id: 'deploy_turbines',
        label: 'Retrofit Turbines Nationwide',
        effectText: '-£6M Treasury • +20% permanent MW efficiency • +6 Growth',
        apply: (s) => {
          s.treasury -= 6;
          s.energyEfficiencyBonus += 0.2;
          s.electricity = computeElectricity(s);
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 6);
          return 'Turbine efficiency boosted +20% permanently (+6 Growth)!';
        },
      },
      {
        id: 'publish_blueprint',
        label: 'Share Blueprint Across West Africa',
        effectText: '+10% MW efficiency • +8 Sovereign Growth • Free',
        apply: (s) => {
          s.energyEfficiencyBonus += 0.1;
          s.electricity = computeElectricity(s);
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 8);
          return 'West African engineering partnership acclaimed (+8 Growth)!';
        },
      },
    ],
  },
  {
    id: 'jubilee_budget',
    kicker: 'Accra Treasury Review',
    title: 'Independence Jubilee Budget Stretch',
    description:
      'Civic celebrations, regional road links, and new public clinics are stretching the national budget ahead of next quarter’s cocoa receipts.',
    choices: [
      {
        id: 'civic_bonds',
        label: 'Issue Domestic Black Star Savings Bonds',
        effectText: '+£12M Treasury • Zero Foreign Debt • +4 Sovereign Growth',
        apply: (s) => {
          s.treasury += 12;
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 4);
          return 'Citizens subscribed to Black Star Bonds (+£12M, 0 Foreign Debt)!';
        },
      },
      {
        id: 'trim_jubilee',
        label: 'Streamline Ministries & Trim Overhead',
        effectText: '+£8M Treasury • -5 Foreign Debt',
        apply: (s) => {
          s.treasury += 8;
          s.foreignDebt = Math.max(0, s.foreignDebt - 5);
          return 'Fiscal discipline strengthened the treasury (+£8M, -5 Debt).';
        },
      },
    ],
  },
  {
    id: 'pan_african_congress',
    kicker: 'Accra Summit Hall',
    title: 'Pan-African Solidarity Conference',
    description:
      'Delegates from across newly decolonizing Africa gather in Accra to forge continental rail, radio, and mutual trade solidarity.',
    choices: [
      {
        id: 'host_grand',
        label: 'Host Full Continental Solidarity Forum',
        effectText: '-£10M Treasury • +12 Sovereign Growth • Centers Non-Aligned Balance',
        apply: (s) => {
          s.treasury -= 10;
          s.summitsHosted += 1;
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 12);
          s.alignment = Math.round(s.alignment * 0.5);
          return 'Accra Summit inspired continental unity (+12 Growth)!';
        },
      },
      {
        id: 'trade_charter',
        label: 'Focus on West African Customs Charter',
        effectText: '+£7M Treasury • +6 Sovereign Growth',
        apply: (s) => {
          s.treasury += 7;
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 6);
          return 'Regional trade charter boosted customs (+£7M, +6 Growth)!';
        },
      },
    ],
  },
  {
    id: 'monsoon_replenish',
    kicker: 'Volta River Authority',
    title: 'Abundant Seasonal Rains Fill the Volta',
    description:
      'Strong equatorial rains have replenished the Volta tributaries, creating ideal conditions for hydroelectric generation and cocoa flowering.',
    choices: [
      {
        id: 'store_reservoir',
        label: 'Maximize Akosombo Reservoir Storage',
        effectText: '+22% Volta Water • +4 Sovereign Growth',
        apply: (s) => {
          s.voltaWater = Math.min(100, s.voltaWater + 22);
          s.electricity = computeElectricity(s);
          s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 4);
          return 'Akosombo reservoir replenished (+22% Volta Water)!';
        },
      },
      {
        id: 'irrigate_cocoa',
        label: 'Channel Runoff to Cocoa & Food Farms',
        effectText: '+10% Volta Water • +£10M Bumper Harvest',
        apply: (s) => {
          s.voltaWater = Math.min(100, s.voltaWater + 10);
          s.electricity = computeElectricity(s);
          s.treasury += 10;
          return 'Bumper harvest delivered +£10M to the treasury!';
        },
      },
    ],
  },
];

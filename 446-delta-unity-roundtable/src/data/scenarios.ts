import type { DelegationId, DelegationState, LegacyOutcome, Meters, RoundScenario } from '../types';

export function createInitialDelegations(): Record<DelegationId, DelegationState> {
  return {
    upland: {
      id: 'upland',
      name: 'Northern Frontier Councils',
      shortName: 'Highlands',
      regionLabel: 'Misty Northern Uplands',
      trust: 50,
      autonomyHonored: false,
      coreDemand: 'Self-governance guarantees, highland customs, and fair frontier revenue.',
      statusNote: 'Awaiting binding federal autonomy pledges.',
    },
    delta: {
      id: 'delta',
      name: 'Great River-Delta Assembly',
      shortName: 'Delta',
      regionLabel: 'Central Rice-Bowl Lowlands',
      trust: 54,
      autonomyHonored: false,
      coreDemand: 'Rapid rice-granary rebuilding, flood-canal repair, and civic unity.',
      statusNote: 'Postwar granaries and wharves need urgent rebuilding.',
    },
    maritime: {
      id: 'maritime',
      name: 'Straits Maritime Guilds',
      shortName: 'Maritime',
      regionLabel: 'Peninsula & Harbor Bays',
      trust: 50,
      autonomyHonored: false,
      coreDemand: 'Open harbor trade, dockworker stability, and pluralistic port charters.',
      statusNote: 'Harbor shipping lanes are reopening slowly.',
    },
  };
}

export const ROUND_SCENARIOS: RoundScenario[] = [
  {
    round: 1,
    year: 1945,
    kicker: 'Round 1 · 1945 · Founding Framework',
    title: 'Postwar Ceasefire & Provisional Charter',
    briefing:
      'Wartime occupation has ended, leaving shattered rice wharves and wary regional councils. Establish the rules of this independence roundtable.',
    clauses: [
      {
        id: 'r1_equal_seats',
        title: 'Equal-Voice Federal Roundtable',
        summary: 'Guarantee every upland, delta, and maritime delegation an equal vote on constitutional articles.',
        tag: 'Honors Federalism',
        tagStyle: 'federal',
        honorsFederalism: true,
        meterDelta: { unity: 10, ports: 2, trust: 8 },
        delegationDelta: { upland: 12, delta: 4, maritime: 8 },
        autonomyPledgeFor: ['upland', 'maritime'],
        outcomeText:
          'All three delegations affix their provisional seals. Highland elders praise the equal-voice charter as a genuine break from centralized rule.',
      },
      {
        id: 'r1_port_first',
        title: 'Emergency Rice-Port Directorate',
        summary: 'Prioritize rapid delta wharf reconstruction under a central ministry before debating regional charters.',
        tag: 'Port Priority',
        tagStyle: 'caution',
        honorsFederalism: false,
        meterDelta: { unity: -4, ports: 14, trust: 3 },
        delegationDelta: { upland: -8, delta: 10, maritime: 8 },
        outcomeText:
          'Repair crews swarm the delta wharves and rice shipments resume swiftly, though frontier delegates warn against top-down decrees.',
      },
      {
        id: 'r1_civic_compact',
        title: 'Open-Hall Civic Compact',
        summary: 'Publish daily roundtable minutes to townspeople, students, and harbor guilds while drafting slowly.',
        tag: 'Civic Legitimacy',
        tagStyle: 'federal',
        honorsFederalism: true,
        meterDelta: { unity: 6, ports: 4, trust: 12 },
        delegationDelta: { upland: 6, delta: 6, maritime: 6 },
        outcomeText:
          'Crowds outside cheer as printed minutes circulate through tea houses and docks, building early public faith in peaceful independence.',
      },
    ],
  },
  {
    round: 2,
    year: 1947,
    kicker: 'Round 2 · 1947 · Highland Frontier Accord',
    title: 'Regional Autonomy Guarantees',
    briefing:
      'Northern Frontier Councils insist on ironclad self-administration before joining the lowland federation. How will you anchor regional autonomy?',
    clauses: [
      {
        id: 'r2_frontier_pact',
        title: 'Binding Highland Autonomy & Customs Pact',
        summary: 'Enshrine regional assemblies, local policing, and shared timber-and-river revenues in the constitution.',
        tag: 'Honors Federalism',
        tagStyle: 'federal',
        honorsFederalism: true,
        meterDelta: { unity: 12, ports: 3, trust: 8 },
        delegationDelta: { upland: 16, delta: 2, maritime: 6 },
        autonomyPledgeFor: ['upland'],
        outcomeText:
          'Frontier leaders stamp their jade seal onto the Highland Accord. Shared federalism silences secession rumors across the northern ridges.',
      },
      {
        id: 'r2_shared_council',
        title: 'Phased Advisory Councils',
        summary: 'Grant cultural councils immediately while keeping customs tariffs and river tolls under federal review.',
        tag: 'Compromise',
        tagStyle: 'caution',
        honorsFederalism: false,
        meterDelta: { unity: 4, ports: 8, trust: 2 },
        delegationDelta: { upland: -4, delta: 8, maritime: 6 },
        outcomeText:
          'Lowland planners secure predictable revenue for granaries, yet frontier envoys remain cautious about whether autonomy will endure.',
      },
      {
        id: 'r2_unitary_decree',
        title: 'Single Unitary Administration',
        summary: 'Unify all provincial budgets under the delta capital to speed postwar reconstruction.',
        tag: 'Centralized',
        tagStyle: 'risk',
        honorsFederalism: false,
        meterDelta: { unity: -12, ports: 12, trust: -8 },
        delegationDelta: { upland: -18, delta: 10, maritime: -4 },
        outcomeText:
          'Standardized ministries boost river shipping, but Northern Frontier envoys threaten to boycott future sessions.',
      },
    ],
  },
  {
    round: 3,
    year: 1949,
    kicker: 'Round 3 · 1949 · Postwar Reconstruction',
    title: 'Rice Port Rebuilding & River Dredging',
    briefing:
      'Silt-choked canals and war-damaged granaries stall rice exports. Meanwhile, a Student Peace March gathers outside calling for debt-free recovery.',
    outsideEvent: {
      type: 'march',
      tag: 'Outside the Hall · Student Peace March',
      title: 'University Peace Marchers Surround the Courtyard',
      description:
        'Thousands of students carry lantern banners urging cooperative port rebuilding and zero coercive labor.',
    },
    clauses: [
      {
        id: 'r3_coop_ports',
        title: 'Cooperative Delta & Maritime Port Trust',
        summary: 'Jointly fund canal dredging and granary co-ops owned by delta farmers, harbor guilds, and regional councils.',
        tag: 'Honors Federalism',
        tagStyle: 'federal',
        honorsFederalism: true,
        meterDelta: { unity: 8, ports: 12, trust: 10 },
        delegationDelta: { upland: 5, delta: 12, maritime: 10 },
        autonomyPledgeFor: ['delta', 'maritime'],
        outcomeText:
          'Student marchers applaud outside as cooperative barge leagues launch repaired rice boats down the cleared delta channels.',
      },
      {
        id: 'r3_export_syndicate',
        title: 'Fast-Track Harbor Export Syndicate',
        summary: 'Award rapid dredging contracts to major peninsula shipping houses for maximum tonnage.',
        tag: 'High Output',
        tagStyle: 'caution',
        honorsFederalism: false,
        meterDelta: { unity: -3, ports: 16, trust: -7 },
        delegationDelta: { upland: -3, delta: 4, maritime: 14 },
        outcomeText:
          'Cranes rise along the bay in record time, though student speakers denounce the deal for sidelining smallholder rice growers.',
      },
      {
        id: 'r3_student_corps',
        title: 'Civic Reconstruction & Literacy Corps',
        summary: 'Invite student marchers into a paid rural canal-repair and village-school program.',
        tag: 'Public Trust',
        tagStyle: 'federal',
        honorsFederalism: true,
        meterDelta: { unity: 7, ports: 7, trust: 14 },
        delegationDelta: { upland: 7, delta: 8, maritime: 4 },
        outcomeText:
          'Young volunteers head up-river with survey tools and textbooks, lifting civic spirit across both lowlands and highlands.',
      },
    ],
  },
  {
    round: 4,
    year: 1951,
    kicker: 'Round 4 · 1951 · Trade Strike Crisis',
    title: 'Dockworkers’ & River-Barge Trade Strike',
    briefing:
      'Rice prices have surged while dock wages lagged. Harbor loaders and river-barge guilds have halted shipping! Worker solidarity rallies fill the wharf avenues.',
    outsideEvent: {
      type: 'strike',
      tag: 'Trade Strike Alert · Worker Solidarity Rally',
      title: 'Delta Wharves & Barge Guilds Walk Out!',
      description:
        'Rice barges sit idle in the harbor. Unresolved labor grievances threaten Rice Port Recovery and Public Trust.',
      strikeActive: true,
    },
    clauses: [
      {
        id: 'r4_fair_charter',
        title: 'Fair Port Labor & Rice-Ration Charter',
        summary: 'Mediate living dock wages, safety boards, and subsidized rice rations jointly backed by all regions.',
        tag: 'Resolves Strike',
        tagStyle: 'federal',
        honorsFederalism: true,
        clearsStrike: true,
        meterDelta: { unity: 9, ports: 8, trust: 14 },
        delegationDelta: { upland: 4, delta: 10, maritime: 12 },
        outcomeText:
          'Dockworker stewards shake hands with maritime guild masters. Barges cast off by dusk to cheers from the solidarity rally!',
      },
      {
        id: 'r4_arbitration_board',
        title: 'Tripartite Wage Arbitration Board',
        summary: 'Reopen essential rice piers immediately under a neutral panel of judges, union delegates, and merchants.',
        tag: 'Balanced Mediation',
        tagStyle: 'caution',
        honorsFederalism: true,
        clearsStrike: true,
        meterDelta: { unity: 6, ports: 11, trust: 6 },
        delegationDelta: { upland: 5, delta: 8, maritime: 7 },
        outcomeText:
          'Essential grain shipments resume within forty-eight hours while both sides submit wage ledgers to the neutral board.',
      },
      {
        id: 'r4_emergency_requisition',
        title: 'Emergency Port Requisition Order',
        summary: 'Order provincial guards to reopen the piers and compel rice loading without wage concessions.',
        tag: 'Heavy-Handed',
        tagStyle: 'risk',
        honorsFederalism: false,
        clearsStrike: true,
        meterDelta: { unity: -11, ports: 6, trust: -16 },
        delegationDelta: { upland: -6, delta: -10, maritime: -14 },
        outcomeText:
          'Grain crates move under tense guard, but angry solidarity marches echo through the night and trust in the roundtable plunges.',
      },
    ],
  },
  {
    round: 5,
    year: 1953,
    kicker: 'Round 5 · 1953 · Pluralism & Rights',
    title: 'Minority-Rights & Cultural Heritage Pact',
    briefing:
      'Drummers and lantern bearers hold a Cultural Festival Protest outside the hall, asking whether minority languages, faiths, and customary courts will be protected.',
    outsideEvent: {
      type: 'festival',
      tag: 'Outside the Hall · Cultural Festival Protest',
      title: 'Multi-Ethnic Lantern Procession at the Gates',
      description:
        'Highland weavers, coastal fishers, and urban artisans rally peacefully for constitutional cultural protections.',
    },
    clauses: [
      {
        id: 'r5_plural_bill',
        title: 'Constitutional Bill of Minority & Linguistic Rights',
        summary: 'Recognize regional languages in schools and courts, guarantee freedom of worship, and protect customary land.',
        tag: 'Honors Federalism',
        tagStyle: 'federal',
        honorsFederalism: true,
        meterDelta: { unity: 13, ports: 3, trust: 13 },
        delegationDelta: { upland: 15, delta: 7, maritime: 10 },
        autonomyPledgeFor: ['upland', 'delta', 'maritime'],
        outcomeText:
          'Lanterns rise above the courtyard in celebration. Every delegation hails the Bill of Rights as the heart of a lasting federation.',
      },
      {
        id: 'r5_federated_schools',
        title: 'Bilingual Civic Education & Trade Courts',
        summary: 'Fund dual-language public schools and maritime commercial courts while deferring land-title reform.',
        tag: 'Pragmatic Pact',
        tagStyle: 'caution',
        honorsFederalism: true,
        meterDelta: { unity: 7, ports: 9, trust: 6 },
        delegationDelta: { upland: 6, delta: 9, maritime: 9 },
        outcomeText:
          'Merchants and educators welcome the bilingual charter, smoothing inter-regional trade and port administration.',
      },
      {
        id: 'r5_single_language',
        title: 'Single-Script Administrative Decree',
        summary: 'Mandate one official language across all courts and port customs offices to cut bureaucracy.',
        tag: 'Assimilative',
        tagStyle: 'risk',
        honorsFederalism: false,
        meterDelta: { unity: -13, ports: 7, trust: -12 },
        delegationDelta: { upland: -16, delta: 4, maritime: -10 },
        outcomeText:
          'Customs ledgers simplify, yet festival drummers fall silent in protest as upland and coastal communities feel sidelined.',
      },
    ],
  },
  {
    round: 6,
    year: 1955,
    kicker: 'Round 6 · 1955 · Diplomatic Intrigue',
    title: 'The Unexpected Foreign Delegate',
    briefing:
      'An uninvited foreign envoy arrives by steamer demanding a seat at the constitutional roundtable, offering generous port cranes and reconstruction credit.',
    outsideEvent: {
      type: 'foreign',
      tag: 'Surprise Arrival · Uninvited Foreign Envoy',
      title: 'Foreign Delegate Demands a Seat at the Table',
      description:
        'The crimson-sealed envoy promises instant harbor funding—but whispers suggest hidden clauses buried in the annex.',
    },
    hasForeignEnvoy: true,
    foreignInitialClaim:
      'Envoy Offer: "Grant our trade delegation a voting seat on your constitution, and we will finance immediate deep-water rice cranes."',
    foreignHiddenTerms:
      'EXPOSED ANNEX IV-B: Secretly locks 15-year preferential port tariffs, foreign veto over river-delta rice exports, and extraterritorial harbor jurisdiction!',
    clauses: [
      {
        id: 'r6_expose_reject',
        title: 'Expose Hidden Terms & Protect Sovereignty',
        summary: 'Read Annex IV-B aloud to the hall, decline the foreign seat, and rally domestic regions to fund port cranes together.',
        tag: 'Sovereign Stand',
        tagStyle: 'federal',
        honorsFederalism: true,
        foreignAction: 'expose',
        meterDelta: { unity: 13, ports: 2, trust: 14 },
        delegationDelta: { upland: 11, delta: 12, maritime: 9 },
        outcomeText:
          'Gasps ripple across the chamber as the secret tariff annex is exposed! The envoy departs empty-handed, and domestic pride surges.',
      },
      {
        id: 'r6_sovereign_counter',
        title: 'Sovereignty-Preserving Trade Counter-Offer',
        summary: 'Refuse any constitutional seat, strike out hidden tariffs, and offer a fair, time-limited mutual rice trade treaty.',
        tag: 'Shrewd Diplomacy',
        tagStyle: 'federal',
        honorsFederalism: true,
        foreignAction: 'counter',
        meterDelta: { unity: 8, ports: 11, trust: 8 },
        delegationDelta: { upland: 7, delta: 9, maritime: 12 },
        outcomeText:
          'Caught off guard by your firm counter-draft, the envoy signs a strictly equal shipping pact—keeping constitutional sovereignty intact while upgrading cranes.',
      },
      {
        id: 'r6_concede_seat',
        title: 'Grant Roundtable Seat for Immediate Port Aid',
        summary: 'Accept the envoy’s seat and annexed tariff privileges in exchange for rapid harbor capital.',
        tag: 'Sovereignty Risk',
        tagStyle: 'risk',
        honorsFederalism: false,
        foreignAction: 'concede',
        meterDelta: { unity: -14, ports: 16, trust: -16 },
        delegationDelta: { upland: -12, delta: -12, maritime: -6 },
        outcomeText:
          'Foreign cranes arrive at the wharves, but crowds outside denounce the hidden tariff concessions as a return to colonial leverage.',
      },
    ],
  },
  {
    round: 7,
    year: 1957,
    kicker: 'Round 7 · 1957 · Independence Ratification',
    title: 'Final Sovereignty & Federation Constitution',
    briefing:
      'Twelve years of negotiation culminate today. Draft the closing constitutional accord that will define the independent federation for generations.',
    clauses: [
      {
        id: 'r7_emerald_federation',
        title: 'Mutual Federalism & Shared Prosperity Charter',
        summary: 'Enshrine permanent regional autonomy, minority safeguards, and a federated rice-port revenue compact.',
        tag: 'Grand Accord',
        tagStyle: 'federal',
        honorsFederalism: true,
        meterDelta: { unity: 12, ports: 10, trust: 12 },
        delegationDelta: { upland: 12, delta: 12, maritime: 12 },
        outcomeText:
          'All three emerald-gold regional seals press into warm wax together. Bells ring from the northern hills to the straits harbors as independence dawns!',
      },
      {
        id: 'r7_mercantile_union',
        title: 'Free-Port Commercial Federation',
        summary: 'Anchor independence around low-tariff maritime trade corridors and joint delta-harbor boards.',
        tag: 'Economic Focus',
        tagStyle: 'caution',
        honorsFederalism: true,
        meterDelta: { unity: 6, ports: 15, trust: 6 },
        delegationDelta: { upland: 4, delta: 10, maritime: 14 },
        outcomeText:
          'Cargo vessels sound their horns across the straits as the new federation enters world trade on its own sovereign terms.',
      },
      {
        id: 'r7_provisional_union',
        title: 'Cautious Provisional Independence Pact',
        summary: 'Declare peaceful sovereignty immediately while postponing disputed federal tax formulas for a future parliament.',
        tag: 'Careful Exit',
        tagStyle: 'caution',
        honorsFederalism: false,
        meterDelta: { unity: 4, ports: 5, trust: 7 },
        delegationDelta: { upland: 3, delta: 5, maritime: 5 },
        outcomeText:
          'Independence is peacefully proclaimed, leaving future parliaments to refine the delicate balance between center and frontier.',
      },
    ],
  },
];

export function evaluateLegacy(
  meters: Meters,
  delegations: Record<DelegationId, DelegationState>,
  harmonyStreak: number,
  collapsedEarly: boolean
): LegacyOutcome {
  const avgMeter = Math.round((meters.unity + meters.ports + meters.trust) / 3);
  const minDelegation = Math.min(delegations.upland.trust, delegations.delta.trust, delegations.maritime.trust);
  const finalScore = Math.max(
    0,
    Math.round(meters.unity * 4 + meters.ports * 4 + meters.trust * 4 + harmonyStreak * 45 + minDelegation * 2)
  );

  if (collapsedEarly) {
    return {
      rank: 'Roundtable Suspended',
      title: 'Constitutional Breakdown',
      summary:
        'Confidence in the roundtable collapsed before 1957. Without mutual federalism and public legitimacy, regional delegations withdrew to regroup.',
      collapsedEarly: true,
      finalScore,
    };
  }

  if (avgMeter >= 76 && minDelegation >= 60 && harmonyStreak >= 3) {
    return {
      rank: 'Gold Seal · S-Rank Legacy',
      title: 'Sovereign Emerald Federation',
      summary:
        'A landmark triumph of postwar diplomacy! By honoring highland autonomy, protecting minority rights, resolving port strikes fairly, and defending sovereignty, you forged a prosperous, peaceful multi-ethnic federation.',
      collapsedEarly: false,
      finalScore,
    };
  }

  if (avgMeter >= 62 && minDelegation >= 45) {
    return {
      rank: 'Jade Seal · A-Rank Legacy',
      title: 'Resilient River-Delta Commonwealth',
      summary:
        'Independence is achieved with restored rice ports and broad regional cooperation. Though lively parliamentary debates lie ahead, your federal accords endure.',
      collapsedEarly: false,
      finalScore,
    };
  }

  if (avgMeter >= 45) {
    return {
      rank: 'Brass Seal · B-Rank Legacy',
      title: 'Fragile Compromise Union',
      summary:
        'Sovereignty is peacefully proclaimed in 1957, but uneven port recovery or strained trust among regional councils leaves the young federation vulnerable to future friction.',
      collapsedEarly: false,
      finalScore,
    };
  }

  return {
    rank: 'Wax Seal · C-Rank Legacy',
    title: 'Fractured Dominion',
    summary:
      'The independence charter is signed under heavy public pressure and regional distrust. Rebuilding harmony across highlands, delta, and straits will take decades.',
    collapsedEarly: false,
    finalScore,
  };
}

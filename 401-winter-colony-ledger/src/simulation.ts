import type {
  ColonyMeters,
  ColonyState,
  HazardEvent,
  LaborAllocation,
  MeterDeltas,
  Season,
  TaskKey,
  TurnReport,
} from './types';

export const TOTAL_MONTHS = 12;
export const CHARTER_TARGET = 60;
export const SCOUT_WORKERS = 2;

const MONTHS: Array<{ label: string; season: Season }> = [
  { label: 'April 1609', season: 'spring' },
  { label: 'May 1609', season: 'spring' },
  { label: 'June 1609', season: 'spring' },
  { label: 'July 1609', season: 'summer' },
  { label: 'August 1609', season: 'summer' },
  { label: 'September 1609', season: 'summer' },
  { label: 'October 1609', season: 'autumn' },
  { label: 'November 1609', season: 'autumn' },
  { label: 'December 1609', season: 'autumn' },
  { label: 'January 1610', season: 'winter' },
  { label: 'February 1610', season: 'winter' },
  { label: 'March 1610', season: 'winter' },
];

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export function getDiplomacyTier(diplomacy: number): string {
  if (diplomacy >= 80) return 'Winter Alliance';
  if (diplomacy >= 55) return 'Trading Partners';
  if (diplomacy >= 30) return 'Wary Neighbors';
  return 'Strained Ties';
}

export function getAssignedCount(state: ColonyState): number {
  const base =
    state.labor.farming +
    state.labor.shelter +
    state.labor.diplomacy +
    state.labor.gold;
  return base + (state.season === 'winter' && state.scoutingActive ? SCOUT_WORKERS : 0);
}

export function getIdleCount(state: ColonyState): number {
  return Math.max(0, state.settlers - getAssignedCount(state));
}

export function createInitialState(): ColonyState {
  return {
    screen: 'title',
    monthIndex: 0,
    totalMonths: TOTAL_MONTHS,
    season: MONTHS[0].season,
    monthLabel: MONTHS[0].label,
    settlers: 12,
    initialSettlers: 12,
    meters: {
      food: 48,
      water: 62,
      shelter: 48,
      health: 82,
      diplomacy: 28,
      profit: 12,
    },
    labor: {
      farming: 4,
      shelter: 2,
      diplomacy: 2,
      gold: 4,
    },
    emergencyRationing: false,
    scoutingActive: false,
    inkBlotCount: 0,
    starvingMonths: 0,
    victory: false,
    score: 0,
    lastReport: null,
    chronicle:
      'April 1609: Timber palisade raised by the river clearing. Investors demand gold, yet planting corn and building trade alliances before winter is vital.',
    chronicleSeverity: 'normal',
  };
}

export function rebalanceLaborToSettlers(state: ColonyState): void {
  if (state.season === 'winter') {
    state.labor.farming = 0;
  }
  if (state.season !== 'winter' || state.settlers < SCOUT_WORKERS) {
    state.scoutingActive = false;
  }
  const order: TaskKey[] = ['gold', 'diplomacy', 'farming', 'shelter'];
  let excess = getAssignedCount(state) - state.settlers;
  while (excess > 0) {
    let trimmed = false;
    for (const key of order) {
      if (state.labor[key] > 0 && excess > 0) {
        state.labor[key] -= 1;
        excess -= 1;
        trimmed = true;
      }
    }
    if (!trimmed && state.scoutingActive) {
      state.scoutingActive = false;
      excess = getAssignedCount(state) - state.settlers;
    } else if (!trimmed) {
      break;
    }
  }
}

export function adjustLabor(state: ColonyState, task: TaskKey, delta: number): boolean {
  if (state.screen !== 'playing') return false;
  if (task === 'farming' && state.season === 'winter') return false;
  if (delta > 0) {
    const idle = getIdleCount(state);
    if (idle <= 0) return false;
    state.labor[task] += 1;
    return true;
  }
  if (delta < 0) {
    if (state.labor[task] <= 0) return false;
    state.labor[task] -= 1;
    return true;
  }
  return false;
}

export function setLaborCount(state: ColonyState, task: TaskKey, count: number): boolean {
  if (state.screen !== 'playing') return false;
  if (task === 'farming' && state.season === 'winter') return false;
  const target = Math.max(0, Math.floor(count));
  const maxAllowed = state.labor[task] + getIdleCount(state);
  const clamped = Math.min(target, maxAllowed);
  if (clamped === state.labor[task]) return false;
  state.labor[task] = clamped;
  return true;
}

export function toggleEmergencyRationing(state: ColonyState): boolean {
  if (state.screen !== 'playing' || state.season !== 'winter') return false;
  state.emergencyRationing = !state.emergencyRationing;
  return true;
}

export function toggleScoutingParty(state: ColonyState): boolean {
  if (state.screen !== 'playing' || state.season !== 'winter') return false;
  if (state.scoutingActive) {
    state.scoutingActive = false;
    return true;
  }
  if (state.settlers < SCOUT_WORKERS) return false;
  // Free up idle workers if needed by borrowing from gold or diplomacy
  let need = SCOUT_WORKERS - getIdleCount(state);
  const borrowOrder: TaskKey[] = ['gold', 'diplomacy', 'shelter'];
  for (const key of borrowOrder) {
    while (need > 0 && state.labor[key] > 0) {
      state.labor[key] -= 1;
      need -= 1;
    }
  }
  if (getIdleCount(state) < SCOUT_WORKERS) return false;
  state.scoutingActive = true;
  return true;
}

export function projectMonthlyDeltas(state: ColonyState): MeterDeltas {
  const { season, settlers, labor, meters, emergencyRationing, scoutingActive } = state;

  // Farming yield depends on season and water availability
  const farmRate =
    season === 'spring' ? 6 : season === 'summer' ? 8 : season === 'autumn' ? 5 : 0;
  const waterPenalty = meters.water < 25 ? 0.65 : 1;
  const farmFood = Math.round(labor.farming * farmRate * waterPenalty);

  // Diplomacy food barter bonus once Trading Partners (55+)
  const tradeFood = meters.diplomacy >= 55 ? Math.round(labor.diplomacy * 2.5 + 3) : 0;

  // Food consumption
  const rationFactor = season === 'winter' && emergencyRationing ? 0.55 : 1.0;
  const foodConsumed = Math.round(settlers * 2.7 * rationFactor);

  // Scouting expected baseline forage
  const scoutFood = season === 'winter' && scoutingActive ? 15 : 0;
  const scoutShelter = season === 'winter' && scoutingActive ? 13 : 0;

  const foodDelta = farmFood + tradeFood + scoutFood - foodConsumed;

  // Fresh Water
  const waterGain = labor.shelter * 4 + (season === 'spring' ? 4 : 0);
  const waterUse = Math.round(settlers * 1.15 + labor.gold * 1.2 + (season === 'summer' ? 4 : 0));
  const waterDelta = waterGain - waterUse;

  // Shelter / Palisade
  const shelterGain = labor.shelter * 4 + scoutShelter;
  const shelterWear = season === 'winter' ? 18 : season === 'autumn' ? 8 : 5;
  const shelterDelta = shelterGain - shelterWear;

  // Trade Diplomacy
  const diplomacyGain = labor.diplomacy * 5;
  const diplomacyDrift = labor.diplomacy === 0 && meters.diplomacy > 25 ? -3 : 0;
  const diplomacyDelta = diplomacyGain + diplomacyDrift;

  // Charter Profit
  const profitGain = labor.gold * 6;
  const profitDelta = profitGain;

  // Health & Morale estimate
  let healthDelta = 0;
  const projectedFood = meters.food + foodDelta;
  const projectedWater = meters.water + waterDelta;
  const projectedShelter = meters.shelter + shelterDelta;

  if (projectedFood <= 0) healthDelta -= 18;
  else if (projectedFood < 18) healthDelta -= 7;
  else if (projectedFood >= 45) healthDelta += 4;

  if (projectedWater < 20) healthDelta -= 8;
  if (season === 'winter' && projectedShelter < 45) healthDelta -= 10;
  if (season === 'winter' && emergencyRationing) healthDelta -= 8;
  if (meters.diplomacy >= 80) healthDelta += 3;

  return {
    food: foodDelta,
    water: waterDelta,
    shelter: shelterDelta,
    health: healthDelta,
    diplomacy: diplomacyDelta,
    profit: profitDelta,
  };
}

export function getStarvingTimeWarning(state: ColonyState): string | null {
  if (state.season === 'spring' || state.season === 'summer') {
    if (state.labor.gold > state.labor.farming && state.meters.food < 75) {
      return 'Historical Warning: Prioritizing gold over corn planting risks a 1609 Starving Time!';
    }
  }
  if (state.season === 'autumn' && state.meters.food < 65) {
    return 'Autumn Warning: Winter halts all farming—stockpile corn and repair the palisade now!';
  }
  if (state.season === 'winter' && state.meters.shelter < 45) {
    return 'Frost Warning: Low palisade & firewood leaves settlers exposed to sudden freezes!';
  }
  return null;
}

export function computeScore(state: ColonyState): number {
  const m = state.meters;
  const survivalScore = state.settlers * 85;
  const resourceScore =
    m.food * 2 + m.water + m.shelter * 2 + m.health * 2 + m.diplomacy * 3 + Math.min(100, m.profit) * 3;
  const inkPenalty = state.inkBlotCount * 35;
  const victoryBonus = state.victory ? 400 : 0;
  return Math.max(0, Math.round(survivalScore + resourceScore + victoryBonus - inkPenalty));
}

export function advanceMonth(state: ColonyState): TurnReport {
  const currentMonth = MONTHS[state.monthIndex];
  const baseDeltas = projectMonthlyDeltas(state);
  const events: HazardEvent[] = [];

  let foodMod = 0;
  let waterMod = 0;
  let shelterMod = 0;
  let healthMod = 0;
  let diplomacyMod = 0;
  let profitMod = 0;
  let settlersLost = 0;

  // Deterministic seasonal & historical events tied to colony state
  // 1. Pest Swarm in August (monthIndex 4) or October (monthIndex 6)
  if (state.monthIndex === 4 || state.monthIndex === 6) {
    const mitigated = state.meters.diplomacy >= 55 || state.meters.shelter >= 65;
    const loss = mitigated ? 7 : 16;
    foodMod -= loss;
    events.push({
      id: 'pest_swarm',
      title: mitigated ? 'Pest Swarm Contained' : 'Locust & Weevil Swarm!',
      detail: mitigated
        ? `Tight granaries and trade preservation lore limited crop loss to -${loss} Food.`
        : `Pests raided the corn stores (-${loss} Food). Stronger shelter or Indigenous storage tips help!`,
      severity: mitigated ? 'warn' : 'crisis',
      inkBlots: mitigated ? 0 : 1,
      sfx: mitigated ? 'alert' : 'inkblot',
      visualEffect: 'pest_swarm',
    });
  }

  // 2. Autumn Charter Inspection (November, monthIndex 7)
  if (state.monthIndex === 7) {
    const projectedProfit = state.meters.profit + baseDeltas.profit;
    if (projectedProfit < 35) {
      healthMod -= 7;
      events.push({
        id: 'charter_penalty',
        title: 'Charter Supply Ship Penalty',
        detail:
          'Investors rebuked low timber & gold shipments (-7 Morale). Assign charter labor when food is secure.',
        severity: 'crisis',
        inkBlots: 1,
        sfx: 'inkblot',
      });
    } else {
      foodMod += 8;
      shelterMod += 6;
      events.push({
        id: 'charter_bonus',
        title: 'Charter Vessel Resupply',
        detail:
          'Satisfied with colonial timber & ore, the ship left salt pork and iron nails (+8 Food, +6 Shelter).',
        severity: 'good',
        inkBlots: 0,
        sfx: 'coin',
      });
    }
  }

  // 3. Respectful Trade Alliance gift (September or February)
  if ((state.monthIndex === 5 || state.monthIndex === 10) && state.meters.diplomacy >= 55) {
    const strongAlly = state.meters.diplomacy >= 80;
    const bonusFood = strongAlly ? 18 : 10;
    const bonusShelter = strongAlly ? 10 : 4;
    foodMod += bonusFood;
    shelterMod += bonusShelter;
    events.push({
      id: 'trade_alliance',
      title: strongAlly ? 'Winter Alliance Aid' : 'Peaceful Maize Exchange',
      detail: strongAlly
        ? `Allied nations shared dried flint corn, furs, and winter lore (+${bonusFood} Food, +${bonusShelter} Shelter).`
        : `Trading partners bartered baskets of corn and cedar bark (+${bonusFood} Food, +${bonusShelter} Shelter).`,
      severity: 'good',
      inkBlots: 0,
      sfx: 'chime',
      visualEffect: 'trade_gift',
    });
  }

  // 4. Winter Sudden Freezing Temperatures (January & February, monthIndex 9 & 10)
  if (state.monthIndex === 9 || state.monthIndex === 10) {
    const projShelter = state.meters.shelter + baseDeltas.shelter + shelterMod;
    const allianceShield = state.meters.diplomacy >= 80 ? 12 : 0;
    const effectiveShelter = projShelter + allianceShield;
    if (effectiveShelter < 52) {
      healthMod -= 14;
      shelterMod -= 6;
      events.push({
        id: 'deep_freeze',
        title: 'Sudden Freezing Temperatures!',
        detail:
          'A brutal coastal gale froze the creek and pierced weak palisade walls (-14 Health, -6 Shelter).',
        severity: 'crisis',
        inkBlots: 2,
        sfx: 'wind',
        visualEffect: 'freeze',
      });
    } else {
      shelterMod -= 5;
      events.push({
        id: 'winter_gale',
        title: 'Bitter Frost Weathered',
        detail:
          'Thick timber walls and hearth fires kept the freezing gale at bay (-5 Shelter wear).',
        severity: 'warn',
        inkBlots: 0,
        sfx: 'wind',
        visualEffect: 'freeze',
      });
    }
  }

  // 5. Winter Deep-Woods Scouting Party outcome
  if (state.season === 'winter' && state.scoutingActive) {
    const risky = state.meters.shelter < 45 && state.meters.health < 55;
    if (risky) {
      settlersLost += 1;
      healthMod -= 6;
      events.push({
        id: 'scout_frostbite',
        title: 'Scouting Party Caught in Squall',
        detail:
          'Scouts hauled back firewood and game, but 1 colonist succumbed to severe frostbite in the deep woods.',
        severity: 'crisis',
        inkBlots: 1,
        sfx: 'inkblot',
        visualEffect: 'scout_return',
      });
    } else {
      events.push({
        id: 'scout_success',
        title: 'Scouts Returned with Firewood & Game',
        detail:
          'Your woodland scouts returned safely with cedar logs (+12 Shelter) and winter forage (+14 Food).',
        severity: 'good',
        inkBlots: 0,
        sfx: 'hammer',
        visualEffect: 'scout_return',
      });
    }
  }

  // Apply all deltas
  const totalDeltas: MeterDeltas = {
    food: baseDeltas.food + foodMod,
    water: baseDeltas.water + waterMod,
    shelter: baseDeltas.shelter + shelterMod,
    health: baseDeltas.health + healthMod,
    diplomacy: baseDeltas.diplomacy + diplomacyMod,
    profit: baseDeltas.profit + profitMod,
  };

  state.meters.food = clamp(state.meters.food + totalDeltas.food, 0, 120);
  state.meters.water = clamp(state.meters.water + totalDeltas.water, 0, 100);
  state.meters.shelter = clamp(state.meters.shelter + totalDeltas.shelter, 0, 100);
  state.meters.health = clamp(state.meters.health + totalDeltas.health, 0, 100);
  state.meters.diplomacy = clamp(state.meters.diplomacy + totalDeltas.diplomacy, 0, 100);
  state.meters.profit = clamp(state.meters.profit + totalDeltas.profit, 0, 120);

  // 6. Starving Time & Collapse Checks
  if (state.meters.food === 0) {
    state.starvingMonths += 1;
    const starvLoss = state.meters.health < 35 ? 3 : 2;
    settlersLost += starvLoss;
    events.push({
      id: 'starving_time',
      title: '1609 Starving Time!',
      detail: `Granaries stand empty. ${starvLoss} settlers perished from hunger—redirect labor to food or trade immediately!`,
      severity: 'crisis',
      inkBlots: 2,
      sfx: 'inkblot',
      visualEffect: 'starving',
    });
  } else if (state.meters.health <= 15) {
    settlersLost += 2;
    events.push({
      id: 'sickness',
      title: 'Winter Sickness & Exhaustion',
      detail: 'Critically low health claimed 2 colonists. Restore water, shelter, and rations.',
      severity: 'crisis',
      inkBlots: 1,
      sfx: 'inkblot',
    });
  }

  state.settlers = Math.max(0, state.settlers - settlersLost);

  // Update ink blots
  const addedBlots = events.reduce((acc, ev) => acc + ev.inkBlots, 0);
  if (addedBlots > 0) {
    state.inkBlotCount = Math.min(8, state.inkBlotCount + addedBlots);
  } else if (state.meters.food >= 35 && state.meters.health >= 65 && state.inkBlotCount > 0) {
    // Ink gently dries/recedes by 1 when colony thrives
    state.inkBlotCount = Math.max(0, state.inkBlotCount - 1);
  }

  // Advance calendar or conclude game
  const finishedYear = state.monthIndex >= TOTAL_MONTHS - 1;
  if (state.settlers <= 0) {
    state.screen = 'gameover';
    state.victory = false;
  } else if (finishedYear) {
    state.screen = 'gameover';
    state.victory = true;
  } else {
    state.monthIndex += 1;
    const nextMonth = MONTHS[state.monthIndex];
    const enteredWinter = state.season !== 'winter' && nextMonth.season === 'winter';
    state.season = nextMonth.season;
    state.monthLabel = nextMonth.label;

    if (enteredWinter) {
      // Farming halts in winter; automatically reassign farmers to shelter & diplomacy
      const freed = state.labor.farming;
      state.labor.farming = 0;
      state.labor.shelter += Math.ceil(freed * 0.6);
      state.labor.diplomacy += Math.floor(freed * 0.4);
      events.push({
        id: 'winter_arrives',
        title: 'Winter Descends — Fields Frozen',
        detail:
          'Soil is frozen solid; corn farming halts. Emergency Rationing and Deep-Woods Scouting are now unlocked!',
        severity: 'warn',
        inkBlots: 0,
        sfx: 'wind',
        visualEffect: 'freeze',
      });
    }
    rebalanceLaborToSettlers(state);
  }

  // Build chronicle text
  let summaryText = `${currentMonth.label} settled cleanly. Stores updated for ${state.monthLabel}.`;
  let severity: TurnReport['severity'] = 'normal';
  if (events.length > 0) {
    const primary =
      events.find((e) => e.severity === 'crisis') ??
      events.find((e) => e.severity === 'warn') ??
      events[0];
    summaryText = `${primary.title} ${primary.detail}`;
    severity = primary.severity;
  } else if (totalDeltas.food > 8 && totalDeltas.shelter >= 0) {
    summaryText = `${currentMonth.label}: Strong harvest and steady timber work kept the settlement thriving.`;
    severity = 'good';
  }

  state.chronicle = summaryText;
  state.chronicleSeverity = severity === 'crisis' ? 'warn' : severity;
  state.score = computeScore(state);

  const report: TurnReport = {
    monthIndex: currentMonth ? state.monthIndex : 0,
    monthLabel: currentMonth.label,
    season: currentMonth.season,
    deltas: totalDeltas,
    settlersLost,
    events,
    summaryText,
    severity,
  };
  state.lastReport = report;
  return report;
}

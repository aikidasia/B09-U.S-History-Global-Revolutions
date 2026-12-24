import { SCRIPTED_EVENTS } from './data';
import type {
  Allocations,
  BankRunRisk,
  DispatchEvent,
  EconomyMetrics,
  GameState,
  MetricDeltas,
  ProgramId,
  Projection,
} from './types';

export const MAX_TURNS = 12; // Q1 1933 -> Q4 1936
export const BUDGET_CAP = 12;

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function round1(v: number): number {
  return Math.round(v * 10) / 10;
}

export function getSpentBudget(alloc: Allocations): number {
  return alloc.ccc + alloc.wpa + alloc.tva + alloc.fdic + alloc.ssa;
}

export function createInitialState(bestScore = 0): GameState {
  return {
    screen: 'title',
    turn: 1,
    maxTurns: MAX_TURNS,
    year: 1933,
    quarter: 1,
    budgetCap: BUDGET_CAP,
    allocations: {
      ccc: 2,
      wpa: 2,
      tva: 2,
      fdic: 2,
      ssa: 1,
    },
    metrics: {
      bankStability: 32,
      unemployment: 25.0,
      ruralPower: 10,
      publicDebt: 22,
      politicalCapital: 60,
    },
    tvaMomentum: 0,
    fdicNeglectStreak: 0,
    dustBowlActive: false,
    bankRunAlert: true,
    courtPressure: false,
    activeEvent: null,
    seenEvents: [],
    ticker: 'MARCH 1933: Unemployment stands at 25.0% as bank runs grip the nation. Dial in the 3 R’s and enact Q1.',
    tickerTone: 'alert',
    score: 0,
    lives: 3,
    victory: false,
    endTitle: '',
    endReason: '',
    grade: 'C',
    bestScore,
  };
}

export function assessBankRunRisk(alloc: Allocations, metrics: EconomyMetrics): BankRunRisk {
  if (alloc.fdic === 0) {
    return metrics.bankStability < 78 ? 'CRITICAL' : 'ELEVATED';
  }
  if (alloc.fdic === 1 && metrics.bankStability < 62) {
    return 'ELEVATED';
  }
  return 'SAFE';
}

export function computeProjection(state: GameState): Projection {
  const { ccc, wpa, tva, fdic, ssa } = state.allocations;
  const m = state.metrics;
  const spentBudget = getSpentBudget(state.allocations);
  const bankRunRisk = assessBankRunRisk(state.allocations, m);

  // 1. Bank Stability delta
  let dBank = fdic * 8.5 + ssa * 1.5 - 5.5;
  if (fdic === 0) {
    // Skipping FDIC causes natural depositor erosion even before a full run
    dBank -= 9;
  }
  if (m.publicDebt > 78) {
    dBank -= (m.publicDebt - 78) * 0.25;
  }

  // 2. Unemployment delta (negative is good!)
  const reliefDrop = ccc * 0.85 + wpa * 1.25;
  const recoveryDrop = tva * 0.35 + state.tvaMomentum * 0.45;
  const baselineDrag = m.bankStability < 45 ? 1.45 : m.bankStability < 65 ? 0.75 : 0.35;
  const dustPenalty = state.dustBowlActive ? Math.max(0, 1.3 - ccc * 0.35) : 0;
  let dUnemp = baselineDrag + dustPenalty - reliefDrop - recoveryDrop;

  // 3. Rural Electrification delta
  let dPower = tva * 4.6 + wpa * 0.6 + ccc * 0.4 - 0.5;
  if (state.dustBowlActive && ccc < 2) {
    dPower -= 1.5;
  }

  // 4. Public Debt delta
  // WPA is the heaviest spender; TVA & CCC moderate; FDIC/SSA lower net deficit.
  const weightedCost = wpa * 2.2 + ccc * 1.35 + tva * 1.6 + fdic * 0.9 + ssa * 1.1;
  // Growing economy (lower unemployment + higher rural power) boosts tax revenue!
  const taxRevenueOffset = (25 - m.unemployment) * 0.32 + m.ruralPower * 0.045 + 3.2;
  const overBudgetSurcharge = spentBudget > 10 ? (spentBudget - 10) * 1.6 : 0;
  let dDebt = weightedCost + overBudgetSurcharge - taxRevenueOffset;

  // 5. Political & Supreme Court standing delta
  let dPol = ssa * 3.0 + fdic * 1.0 + ccc * 0.8 - 4.2;
  if (m.unemployment > 20 && ccc + wpa < 3) {
    dPol -= 4.5;
  }
  if (m.publicDebt > 72) {
    dPol -= 3.5;
  }
  if (tva >= 3 && ssa === 0) {
    // Aggressive expansion without reform triggers Supreme Court friction
    dPol -= 3.0;
  }

  const deltas: MetricDeltas = {
    bankStability: Math.round(dBank),
    unemployment: round1(dUnemp),
    ruralPower: Math.round(dPower),
    publicDebt: Math.round(dDebt),
    politicalCapital: Math.round(dPol),
  };

  const next: EconomyMetrics = {
    bankStability: clamp(Math.round(m.bankStability + deltas.bankStability), 0, 100),
    unemployment: clamp(round1(m.unemployment + deltas.unemployment), 2.5, 35.0),
    ruralPower: clamp(Math.round(m.ruralPower + deltas.ruralPower), 0, 100),
    publicDebt: clamp(Math.round(m.publicDebt + deltas.publicDebt), 5, 100),
    politicalCapital: clamp(Math.round(m.politicalCapital + deltas.politicalCapital), 0, 100),
  };

  return { deltas, next, spentBudget, bankRunRisk };
}

export function calculateScore(state: GameState): number {
  const m = state.metrics;
  const unempScore = Math.max(0, (25 - m.unemployment) * 45);
  const bankScore = m.bankStability * 5;
  const powerScore = m.ruralPower * 5.5;
  const debtBonus = Math.max(0, (90 - m.publicDebt) * 4);
  const polBonus = m.politicalCapital * 3;
  const turnBonus = state.turn * 25;
  return Math.round(unempScore + bankScore + powerScore + debtBonus + polBonus + turnBonus);
}

export function setProgramLevel(state: GameState, id: ProgramId, level: number): boolean {
  const clamped = clamp(Math.round(level), 0, 4);
  if (state.allocations[id] === clamped) return false;
  const currentTotal = getSpentBudget(state.allocations);
  const delta = clamped - state.allocations[id];
  if (currentTotal + delta > state.budgetCap) {
    return false;
  }
  state.allocations[id] = clamped;
  return true;
}

export interface AdvanceResult {
  bankRunTriggered: boolean;
  greenSnaps: number;
  powerSurged: boolean;
  eventTriggered: DispatchEvent | null;
  gameEnded: boolean;
}

function pickNextEvent(state: GameState): DispatchEvent | null {
  const unseen = SCRIPTED_EVENTS.filter((e) => !state.seenEvents.includes(e.id));
  if (unseen.length === 0) return null;

  // Contextual priority triggers so historical events match the player's situation
  if (state.turn === 3 && unseen.some((e) => e.id === 'court_nira')) {
    return unseen.find((e) => e.id === 'court_nira')!;
  }
  if (state.turn === 5 && unseen.some((e) => e.id === 'dust_bowl_34')) {
    state.dustBowlActive = true;
    return unseen.find((e) => e.id === 'dust_bowl_34')!;
  }
  if (state.metrics.unemployment >= 18.5 && state.allocations.ccc + state.allocations.wpa <= 3) {
    const prot = unseen.find((e) => e.id === 'economic_protests');
    if (prot) return prot;
  }
  if (state.turn === 7 && unseen.some((e) => e.id === 'court_tva_challenge')) {
    return unseen.find((e) => e.id === 'court_tva_challenge')!;
  }
  if (state.turn === 9 && unseen.some((e) => e.id === 'municipal_default')) {
    return unseen.find((e) => e.id === 'municipal_default')!;
  }
  if (state.turn === 10 && unseen.some((e) => e.id === 'faction_split')) {
    return unseen.find((e) => e.id === 'faction_split')!;
  }
  if (state.turn === 11 && unseen.some((e) => e.id === 'rural_coop_surge')) {
    return unseen.find((e) => e.id === 'rural_coop_surge')!;
  }

  return null;
}

function evaluateEndState(state: GameState): boolean {
  const m = state.metrics;

  if (m.bankStability <= 0) {
    state.screen = 'gameover';
    state.victory = false;
    state.grade = 'F';
    state.endTitle = 'TOTAL BANKING COLLAPSE';
    state.endReason =
      'Without sustained FDIC deposit insurance, cascading bank runs froze credit nationwide and wiped out federal recovery.';
    return true;
  }

  if (m.publicDebt >= 100) {
    state.screen = 'gameover';
    state.victory = false;
    state.grade = 'F';
    state.endTitle = 'TREASURY FISCAL DEFAULT';
    state.endReason =
      'Runaway federal deficits exhausted Treasury credit before structural recovery could generate sufficient tax revenue.';
    return true;
  }

  if (m.politicalCapital <= 0) {
    state.screen = 'gameover';
    state.victory = false;
    state.grade = 'F';
    state.endTitle = 'CONSTITUTIONAL GRIDLOCK';
    state.endReason =
      'Repeated Supreme Court clashes and fractured Congressional coalitions paralyzed the New Deal cabinet.';
    return true;
  }

  if (state.turn > state.maxTurns) {
    state.screen = 'gameover';
    const unempGoal = m.unemployment <= 12.5;
    const bankGoal = m.bankStability >= 60;
    const powerGoal = m.ruralPower >= 55;

    if (unempGoal && bankGoal) {
      state.victory = true;
      if (m.unemployment <= 9.0 && m.bankStability >= 80 && m.ruralPower >= 70 && m.publicDebt <= 65) {
        state.grade = 'S';
        state.endTitle = 'HISTORIC NEW DEAL TRIUMPH';
      } else if (m.unemployment <= 10.5 && powerGoal && m.publicDebt <= 75) {
        state.grade = 'A';
        state.endTitle = 'LANDSLIDE RECOVERY MANDATE';
      } else {
        state.grade = 'B';
        state.endTitle = 'RECOVERY SECURED';
      }
      state.endReason = `By Q4 1936, you cut unemployment to ${m.unemployment.toFixed(1)}%, stabilized banks at ${m.bankStability}%, and electrified ${m.ruralPower}% of rural America.`;
    } else {
      state.victory = false;
      state.grade = 'C';
      state.endTitle = 'RECOVERY STALLED';
      state.endReason = `You survived to 1936, but missed key recovery targets (Unemployment ${m.unemployment.toFixed(1)}% vs ≤12.5% goal; Bank Stability ${m.bankStability}% vs ≥60% goal).`;
    }
    return true;
  }

  return false;
}

export function advanceQuarter(state: GameState): AdvanceResult {
  const prev = { ...state.metrics };
  const proj = computeProjection(state);

  state.metrics = { ...proj.next };

  // Accumulate lasting TVA structural momentum
  if (state.allocations.tva >= 2) {
    state.tvaMomentum = clamp(round1(state.tvaMomentum + state.allocations.tva * 0.28), 0, 4.0);
  }

  // Check FDIC Bank Run mechanic!
  let bankRunTriggered = false;
  if (state.allocations.fdic === 0) {
    state.fdicNeglectStreak += 1;
    // Skipping FDIC triggers a fresh bank run when banks aren't rock-solid (or on 2nd skipped quarter)
    if (state.metrics.bankStability < 78 || state.fdicNeglectStreak >= 2) {
      bankRunTriggered = true;
    }
  } else if (state.allocations.fdic === 1 && state.metrics.bankStability < 52) {
    state.fdicNeglectStreak += 1;
    if (state.fdicNeglectStreak >= 2) {
      bankRunTriggered = true;
    }
  } else {
    state.fdicNeglectStreak = 0;
  }

  if (bankRunTriggered) {
    // Bank run wipes out recovery gains!
    state.metrics.bankStability = clamp(state.metrics.bankStability - 22, 0, 100);
    state.metrics.unemployment = clamp(round1(state.metrics.unemployment + 3.4), 2.5, 35.0);
    state.metrics.politicalCapital = clamp(state.metrics.politicalCapital - 8, 0, 100);
    state.tvaMomentum = Math.max(0, round1(state.tvaMomentum - 0.6));
    state.bankRunAlert = true;
    state.ticker =
      'BANK RUN PANIC! Uninsured depositors emptied regional vaults — Bank Stability -22%, Unemployment +3.4%!';
    state.tickerTone = 'alert';
  } else {
    state.bankRunAlert = state.metrics.bankStability < 45;
  }

  // Clear Dust Bowl automatically after 2 quarters if CCC is funded
  if (state.dustBowlActive && state.allocations.ccc >= 2 && state.turn >= 7) {
    state.dustBowlActive = false;
  }

  // Count how many gauges newly snapped into the green zone!
  let greenSnaps = 0;
  if (prev.bankStability < 65 && state.metrics.bankStability >= 65) greenSnaps++;
  if (prev.unemployment > 12 && state.metrics.unemployment <= 12) greenSnaps++;
  if (prev.ruralPower < 60 && state.metrics.ruralPower >= 60) greenSnaps++;

  const powerSurged = state.metrics.ruralPower - prev.ruralPower >= 8;

  // Advance calendar
  state.turn += 1;
  if (state.turn <= state.maxTurns) {
    state.year = 1933 + Math.floor((state.turn - 1) / 4);
    state.quarter = ((state.turn - 1) % 4) + 1;
  }

  // Update lives indicator (visual stability hearts/shields for window.game compatibility)
  state.lives =
    (state.metrics.bankStability > 20 ? 1 : 0) +
    (state.metrics.publicDebt < 85 ? 1 : 0) +
    (state.metrics.politicalCapital > 20 ? 1 : 0);

  state.score = calculateScore(state);
  if (state.score > state.bestScore) {
    state.bestScore = state.score;
  }

  // Default ticker if no bank run happened
  if (!bankRunTriggered) {
    if (greenSnaps > 0) {
      state.ticker = `Q${state.quarter} ${state.year}: Federal indicator snapped into the GREEN ZONE! Keep momentum steady.`;
      state.tickerTone = 'good';
    } else if (powerSurged) {
      state.ticker = `Q${state.quarter} ${state.year}: TVA hydroelectric turbines energized new rural corridors (+${state.metrics.ruralPower - prev.ruralPower}% Power).`;
      state.tickerTone = 'good';
    } else {
      const uDiff = round1(state.metrics.unemployment - prev.unemployment);
      const uStr = uDiff <= 0 ? `Unemployment fell to ${state.metrics.unemployment.toFixed(1)}%` : `Unemployment rose to ${state.metrics.unemployment.toFixed(1)}%`;
      state.ticker = `Q${state.quarter} ${state.year}: ${uStr} • Banks ${state.metrics.bankStability}% • Rural Power ${state.metrics.ruralPower}%.`;
      state.tickerTone = uDiff <= 0 ? 'neutral' : 'alert';
    }
  }

  const gameEnded = evaluateEndState(state);
  let eventTriggered: DispatchEvent | null = null;
  if (!gameEnded) {
    eventTriggered = pickNextEvent(state);
    if (eventTriggered) {
      state.activeEvent = eventTriggered;
      state.seenEvents.push(eventTriggered.id);
      state.courtPressure = eventTriggered.tone === 'court';
    } else {
      state.courtPressure = false;
    }
  }

  return {
    bankRunTriggered,
    greenSnaps,
    powerSurged,
    eventTriggered,
    gameEnded,
  };
}

export function resolveEventChoice(state: GameState, choiceIndex: number): boolean {
  const ev = state.activeEvent;
  if (!ev) return false;
  const choice = ev.choices[choiceIndex];
  if (!choice) return false;

  const ef = choice.effects;
  if (ef.bankStability) state.metrics.bankStability = clamp(Math.round(state.metrics.bankStability + ef.bankStability), 0, 100);
  if (ef.unemployment) state.metrics.unemployment = clamp(round1(state.metrics.unemployment + ef.unemployment), 2.5, 35.0);
  if (ef.ruralPower) state.metrics.ruralPower = clamp(Math.round(state.metrics.ruralPower + ef.ruralPower), 0, 100);
  if (ef.publicDebt) state.metrics.publicDebt = clamp(Math.round(state.metrics.publicDebt + ef.publicDebt), 5, 100);
  if (ef.politicalCapital) state.metrics.politicalCapital = clamp(Math.round(state.metrics.politicalCapital + ef.politicalCapital), 0, 100);
  if (choice.structuralBonus) {
    state.tvaMomentum = clamp(round1(state.tvaMomentum + choice.structuralBonus), 0, 4.0);
  }

  state.ticker = choice.newsline;
  state.tickerTone = (ef.politicalCapital ?? 0) < -8 || (ef.unemployment ?? 0) > 1.5 ? 'alert' : 'good';
  state.activeEvent = null;
  state.courtPressure = false;
  state.bankRunAlert = state.metrics.bankStability < 45;
  state.score = calculateScore(state);
  if (state.score > state.bestScore) {
    state.bestScore = state.score;
  }

  evaluateEndState(state);
  return true;
}

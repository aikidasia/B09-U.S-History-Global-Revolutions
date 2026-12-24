import type {
  CafeLevel,
  PolicyState,
  QuarterRecord,
  ReportSummary,
  SimMetrics,
} from './types';

export const TOTAL_QUARTERS = 40; // 1973 Q1 (0) through 1982 Q4 (39)
export const EMBARGO_QUARTER = 3; // 1973 Q4
export const SECOND_SHOCK_QUARTER = 25; // 1979 Q2

export function formatQuarter(index: number): { label: string; year: number; quarter: number } {
  const clamped = Math.max(0, Math.min(TOTAL_QUARTERS - 1, index));
  const year = 1973 + Math.floor(clamped / 4);
  const quarter = (clamped % 4) + 1;
  return { label: `${year} Q${quarter}`, year, quarter };
}

export interface StepResult {
  record: QuarterRecord;
  headline: string;
  advisory: string;
  isShock: boolean;
  ended: boolean;
  report: ReportSummary | null;
}

export class MacroSimulation {
  public metrics: SimMetrics;
  public policy: PolicyState;
  public history: QuarterRecord[] = [];
  public fedRateQueue: number[] = [];
  public latestHeadline = '';
  public latestAdvisory = '';
  public isShockActive = false;
  public report: ReportSummary | null = null;

  private usedPriceControlsQuarters = 0;
  private sprReleasesCount = 0;
  private maxFedRateUsed = 6.0;
  private cafeStrictQuarters = 0;

  constructor() {
    this.metrics = this.initialMetrics();
    this.policy = this.initialPolicy();
    this.reset();
  }

  private initialMetrics(): SimMetrics {
    return {
      quarterIndex: 0,
      inflation: 4.0,
      unemployment: 4.9,
      miseryIndex: 8.9,
      gasLines: 0,
      oilPrice: 3.6,
      sprLevel: 80,
      oilDemand: 1.0,
      pentUpInflation: 0,
      highMiseryStreak: 0,
      highLinesStreak: 0,
    };
  }

  private initialPolicy(): PolicyState {
    return {
      fedRate: 6.0,
      priceControls: false,
      cafeLevel: 0,
      sprActiveQuarters: 0,
    };
  }

  public reset(): void {
    this.metrics = this.initialMetrics();
    this.policy = this.initialPolicy();
    this.fedRateQueue = [6.0, 6.0];
    this.history = [];
    this.report = null;
    this.isShockActive = false;
    this.usedPriceControlsQuarters = 0;
    this.sprReleasesCount = 0;
    this.maxFedRateUsed = 6.0;
    this.cafeStrictQuarters = 0;

    const q = formatQuarter(0);
    this.history.push({
      quarterIndex: 0,
      label: q.label,
      year: q.year,
      quarter: q.quarter,
      inflation: this.metrics.inflation,
      unemployment: this.metrics.unemployment,
      miseryIndex: this.metrics.miseryIndex,
      gasLines: this.metrics.gasLines,
      oilPrice: this.metrics.oilPrice,
      sprLevel: this.metrics.sprLevel,
      oilDemand: this.metrics.oilDemand,
      fedRate: this.policy.fedRate,
      priceControls: this.policy.priceControls,
      cafeLevel: this.policy.cafeLevel,
      sprActive: false,
      shockEvent: 'none',
    });

    this.latestHeadline =
      '1973 Q1 — ECONOMIC POLICY DESK ONLINE — INFLATION 4.0%, UNEMPLOYMENT 4.9% — WATCH GLOBAL OIL MARKETS';
    this.latestAdvisory =
      'Economy steady. Consider CAFE fuel standards early and prepare for oil supply disruptions.';
  }

  public setFedRate(rate: number): number {
    const snapped = Math.round(Math.max(4, Math.min(20, rate)) * 2) / 2;
    this.policy.fedRate = snapped;
    return snapped;
  }

  public setPriceControls(enabled: boolean): boolean {
    this.policy.priceControls = enabled;
    return enabled;
  }

  public setCafeLevel(level: CafeLevel): CafeLevel {
    this.policy.cafeLevel = level;
    return level;
  }

  public releaseSpr(): boolean {
    if (this.policy.sprActiveQuarters > 0 || this.metrics.sprLevel < 25) {
      return false;
    }
    this.policy.sprActiveQuarters = 3;
    this.sprReleasesCount += 1;
    return true;
  }

  public canReleaseSpr(): boolean {
    return this.policy.sprActiveQuarters === 0 && this.metrics.sprLevel >= 25;
  }

  public getRealInterestRate(): number {
    return +(this.policy.fedRate - this.metrics.inflation).toFixed(1);
  }

  public getOilShockIntensity(q: number): { supplyShock: number; baseOilPrice: number; event: 'none' | 'embargo_1973' | 'shock_1979' } {
    // Baseline world crude oil price regime ($/barrel)
    let baseOilPrice = 3.6;
    let supplyShock = 0;
    let event: 'none' | 'embargo_1973' | 'shock_1979' = 'none';

    if (q >= EMBARGO_QUARTER && q < SECOND_SHOCK_QUARTER) {
      const dt = q - EMBARGO_QUARTER;
      baseOilPrice = 12.2 + Math.min(2.4, dt * 0.12);
      if (dt === 0) event = 'embargo_1973';
      if (dt < 7) {
        supplyShock = 1.0 * Math.exp(-dt * 0.38);
      }
    } else if (q >= SECOND_SHOCK_QUARTER) {
      const dt = q - SECOND_SHOCK_QUARTER;
      baseOilPrice = 31.5 - Math.min(3.5, Math.max(0, dt - 6) * 0.45);
      if (dt === 0) event = 'shock_1979';
      if (dt < 8) {
        supplyShock = 1.18 * Math.exp(-dt * 0.34);
      }
    }

    return { supplyShock, baseOilPrice, event };
  }

  public advanceQuarter(): StepResult {
    if (this.report) {
      return {
        record: this.history[this.history.length - 1],
        headline: this.latestHeadline,
        advisory: this.latestAdvisory,
        isShock: false,
        ended: true,
        report: this.report,
      };
    }

    const nextQ = this.metrics.quarterIndex + 1;
    const m = this.metrics;
    const p = this.policy;

    // Track player policy usage for report card
    if (p.priceControls) this.usedPriceControlsQuarters += 1;
    if (p.fedRate > this.maxFedRateUsed) this.maxFedRateUsed = p.fedRate;
    if (p.cafeLevel === 2) this.cafeStrictQuarters += 1;

    // 1. CAFE Fuel-Economy Mandates update Oil Demand Index
    let cafeUnemploymentDrag = 0;
    if (p.cafeLevel === 0) {
      m.oilDemand = Math.min(1.05, m.oilDemand + 0.005);
    } else if (p.cafeLevel === 1) {
      if (m.oilDemand > 0.74) {
        m.oilDemand = Math.max(0.74, m.oilDemand - 0.015);
        cafeUnemploymentDrag = 0.11;
      }
    } else {
      if (m.oilDemand > 0.58) {
        m.oilDemand = Math.max(0.58, m.oilDemand - 0.027);
        cafeUnemploymentDrag = 0.25;
      }
    }

    // 2. Exogenous Oil Shocks & Strategic Petroleum Reserve (SPR)
    const { supplyShock, baseOilPrice, event } = this.getOilShockIntensity(nextQ);
    const sprActive = p.sprActiveQuarters > 0 && m.sprLevel > 0;
    let sprMitigation = 0;

    if (sprActive) {
      sprMitigation = 0.38;
      m.sprLevel = Math.max(0, m.sprLevel - 10);
      p.sprActiveQuarters = Math.max(0, p.sprActiveQuarters - 1);
    } else if (supplyShock < 0.25 && m.oilPrice < 18) {
      // Refill gradually during calmer periods
      m.sprLevel = Math.min(100, m.sprLevel + 4.5);
    } else if (supplyShock < 0.2 && m.sprLevel < 55) {
      m.sprLevel = Math.min(100, m.sprLevel + 2.5);
    }

    // Effective oil price responds to shock, CAFE oil demand, and SPR release
    const shockSpike = supplyShock * (nextQ >= SECOND_SHOCK_QUARTER ? 11.5 : 4.8);
    const demandMultiplier = 0.55 + 0.45 * m.oilDemand;
    const targetOilPrice = (baseOilPrice + shockSpike) * demandMultiplier * (1 - sprMitigation * 0.45);
    m.oilPrice = +(m.oilPrice * 0.28 + targetOilPrice * 0.72).toFixed(2);

    // 3. Lagged Federal Reserve Interest Rate (2-quarter transmission lag)
    this.fedRateQueue.push(p.fedRate);
    const laggedFedRate = this.fedRateQueue.shift() ?? p.fedRate;
    const effectiveRealRate = laggedFedRate - m.inflation;

    // 4. Inflation Dynamics (Cost-push oil shock + expectations + monetary cooling + price controls)
    const oilInflationPush = supplyShock * 4.4 * m.oilDemand * (1 - sprMitigation);
    // Monetary policy cools inflation when real interest rate is positive (> 1.5%)
    const monetaryCooling = (effectiveRealRate - 1.5) * 0.24;
    // Wage-price spiral inertia when inflation is elevated
    const expectationDrift = m.inflation > 6.5 ? (m.inflation - 6.5) * 0.08 : -0.05;
    // High unemployment slightly cools demand-pull inflation (Phillips curve)
    const slackCooling = Math.max(0, m.unemployment - 6.5) * 0.12;

    let rawInflation = m.inflation + oilInflationPush + expectationDrift - monetaryCooling - slackCooling;

    if (p.priceControls) {
      // Emergency price freeze suppresses headline CPI moderately, but stores pent-up pressure
      const suppression = 0.95 + supplyShock * 1.35;
      rawInflation = Math.max(3.2, rawInflation - suppression);
      m.pentUpInflation = Math.min(6.5, m.pentUpInflation + suppression * 0.58);
    } else if (m.pentUpInflation > 0.05) {
      // Releasing price controls lets pent-up inflation rebound over 2-3 quarters
      const release = m.pentUpInflation * 0.48;
      rawInflation += release;
      m.pentUpInflation = Math.max(0, m.pentUpInflation - release);
    }

    m.inflation = +Math.max(1.8, Math.min(22.0, rawInflation)).toFixed(1);

    // 5. Unemployment Dynamics (Oil shock recessionary drag + high real rates + CAFE adjustment)
    const naturalRate = 5.1;
    const rateRecessionPush = effectiveRealRate > 2.0
      ? (effectiveRealRate - 2.0) * 0.22
      : (effectiveRealRate - 2.0) * 0.07;
    const oilRecessionPush = supplyShock * 1.15 * m.oilDemand * (1 - sprMitigation * 0.5);
    const meanReversion = (naturalRate - m.unemployment) * 0.14;
    // Severe gas lines also disrupt commerce & commuting
    const shortageDrag = m.gasLines > 55 ? ((m.gasLines - 55) / 45) * 0.45 : 0;

    const nextUnemp =
      m.unemployment + rateRecessionPush + oilRecessionPush + cafeUnemploymentDrag + shortageDrag + meanReversion;
    m.unemployment = +Math.max(3.4, Math.min(16.5, nextUnemp)).toFixed(1);

    // 6. Gas Station Lines / Fuel Shortage Gauge (0-100%)
    let lineDelta = 0;
    if (p.priceControls) {
      // Price caps during high oil prices or shocks create immediate massive gas lines
      const priceGapPressure = Math.max(0, (m.oilPrice - 5.5) * 0.95);
      lineDelta = 11 + supplyShock * 28 * m.oilDemand + priceGapPressure - (sprActive ? 14 : 0);
    } else {
      // Without price caps, market clears quickly except brief acute embargo panic
      const acutePanic = supplyShock > 0.72 ? 11 * m.oilDemand - (sprActive ? 8 : 0) : 0;
      lineDelta = acutePanic - 22;
    }
    m.gasLines = Math.round(Math.max(0, Math.min(100, m.gasLines + lineDelta)));

    // 7. Misery Index & Critical Failure Streaks
    m.quarterIndex = nextQ;
    m.miseryIndex = +(m.inflation + m.unemployment).toFixed(1);

    if (m.miseryIndex >= 28.0) {
      m.highMiseryStreak += 1;
    } else {
      m.highMiseryStreak = 0;
    }

    if (m.gasLines >= 95) {
      m.highLinesStreak += 1;
    } else {
      m.highLinesStreak = 0;
    }

    this.isShockActive = supplyShock >= 0.45;

    const q = formatQuarter(nextQ);
    const record: QuarterRecord = {
      quarterIndex: nextQ,
      label: q.label,
      year: q.year,
      quarter: q.quarter,
      inflation: m.inflation,
      unemployment: m.unemployment,
      miseryIndex: m.miseryIndex,
      gasLines: m.gasLines,
      oilPrice: m.oilPrice,
      sprLevel: Math.round(m.sprLevel),
      oilDemand: m.oilDemand,
      fedRate: p.fedRate,
      priceControls: p.priceControls,
      cafeLevel: p.cafeLevel,
      sprActive,
      shockEvent: event,
    };
    this.history.push(record);

    // Dynamic Teletype Headline & Advisor Note
    this.latestHeadline = this.buildHeadline(record, supplyShock);
    this.latestAdvisory = this.buildAdvisory(record, supplyShock, effectiveRealRate);

    // Check Failure or Term Completion (1982 Q4 = quarterIndex 39)
    let ended = false;
    if (m.highMiseryStreak >= 2) {
      ended = true;
      this.report = this.buildReport(
        true,
        'Misery Index stayed above 28.0 for two consecutive quarters — economic crisis declared.'
      );
    } else if (m.highLinesStreak >= 2) {
      ended = true;
      this.report = this.buildReport(
        true,
        'Fuel shortages exceeded 95% for two straight quarters — nationwide gas-station gridlock.'
      );
    } else if (nextQ >= TOTAL_QUARTERS - 1) {
      ended = true;
      this.report = this.buildReport(false, null);
    }

    return {
      record,
      headline: this.latestHeadline,
      advisory: this.latestAdvisory,
      isShock: event !== 'none',
      ended,
      report: this.report,
    };
  }

  private buildHeadline(r: QuarterRecord, supplyShock: number): string {
    if (r.shockEvent === 'embargo_1973') {
      return `ALERT ${r.label} — OPEC OIL EMBARGO DECLARED — CRUDE SURGES TO $${r.oilPrice.toFixed(2)}/BBL — STAGFLATION THREAT!`;
    }
    if (r.shockEvent === 'shock_1979') {
      return `ALERT ${r.label} — SECOND OIL SHOCK HITS GLOBAL MARKETS — CRUDE JUMPS TO $${r.oilPrice.toFixed(2)}/BBL!`;
    }
    if (r.gasLines >= 80) {
      return `${r.label} — MILES-LONG GAS STATION LINES UNDER PRICE FREEZE (${r.gasLines}% SHORTAGE) — MOTORISTS RATIONED BY ODD/EVEN PLATES`;
    }
    if (r.gasLines >= 45 && r.priceControls) {
      return `${r.label} — PRICE CONTROLS TRIGGER PUMP SHORTAGES (${r.gasLines}%) AS STATIONS RUN DRY`;
    }
    if (r.sprActive) {
      return `${r.label} — STRATEGIC OIL RESERVE VALVE OPEN (${r.sprLevel}% LEFT) — CRUDE CUSHIONED AT $${r.oilPrice.toFixed(2)}/BBL`;
    }
    if (r.miseryIndex >= 24) {
      return `WARNING ${r.label} — MISERY INDEX HITS ${r.miseryIndex.toFixed(1)} (INFLATION ${r.inflation.toFixed(1)}%, UNEMPLOYMENT ${r.unemployment.toFixed(1)}%)`;
    }
    if (r.fedRate >= 15) {
      return `${r.label} — FEDERAL RESERVE HOLDS VOLCKER-STYLE ${r.fedRate.toFixed(1)}% RATE TO BREAK INFLATION EXPECTATIONS`;
    }
    if (r.quarterIndex === TOTAL_QUARTERS - 1) {
      return `${r.label} — DECADE TERM COMPLETE — FINAL MISERY INDEX ${r.miseryIndex.toFixed(1)} — COMPILING POLICY REPORT CARD`;
    }
    if (supplyShock > 0.35) {
      return `${r.label} — ENERGY SHOCK RIPPLES THROUGH ECONOMY — OIL $${r.oilPrice.toFixed(2)}/BBL · INFLATION ${r.inflation.toFixed(1)}%`;
    }
    if (r.inflation <= 5.5 && r.unemployment <= 6.5) {
      return `${r.label} — PRICE STABILITY HOLDING — INFLATION ${r.inflation.toFixed(1)}% · UNEMPLOYMENT ${r.unemployment.toFixed(1)}%`;
    }
    return `${r.label} — CPI INFLATION ${r.inflation.toFixed(1)}% · UNEMPLOYMENT ${r.unemployment.toFixed(1)}% · OIL $${r.oilPrice.toFixed(2)}/BBL`;
  }

  private buildAdvisory(r: QuarterRecord, supplyShock: number, realRate: number): string {
    if (this.metrics.highLinesStreak === 1) {
      return 'CRITICAL: Gas lines at 95%+! Lift Price Controls immediately or face gridlock.';
    }
    if (this.metrics.highMiseryStreak === 1) {
      return 'CRITICAL: Misery Index above 28! Bring down inflation or ease recession next quarter.';
    }
    if (r.shockEvent === 'embargo_1973') {
      return '1973 Embargo! Consider releasing SPR and lifting Fed rates — avoid long price caps.';
    }
    if (r.shockEvent === 'shock_1979') {
      return '1979 Oil Shock! Firm Fed rates + SPR release tame inflation; CAFE cuts oil pain.';
    }
    if (r.priceControls && r.gasLines >= 40) {
      return `Price caps are creating ${r.gasLines}% pump queues and storing pent-up inflation.`;
    }
    if (r.inflation >= 10 && realRate < 1.5) {
      return 'Real interest rate is too low to cool inflation. Raise the Fed rate above CPI.';
    }
    if (r.unemployment >= 10.5 && r.inflation < 6.5) {
      return 'Inflation is cooling, but tight money is deepening unemployment. Consider easing rates.';
    }
    if (r.quarterIndex >= 16 && r.quarterIndex < SECOND_SHOCK_QUARTER && r.oilDemand > 0.85) {
      return 'Oil markets look calm, but another shock could hit. Enable CAFE mandates now.';
    }
    if (supplyShock > 0.35 && this.canReleaseSpr()) {
      return 'Active supply shock underway — Strategic Oil Reserve is ready to blunt crude prices.';
    }
    return `Fed rate ${r.fedRate.toFixed(1)}% (real ${realRate >= 0 ? '+' : ''}${realRate.toFixed(1)}%). Oil demand at ${Math.round(r.oilDemand * 100)}%.`;
  }

  private buildReport(failed: boolean, failureReason: string | null): ReportSummary {
    const n = this.history.length;
    const avgMisery = +(this.history.reduce((acc, h) => acc + h.miseryIndex, 0) / n).toFixed(1);
    const peakInflation = +Math.max(...this.history.map((h) => h.inflation)).toFixed(1);
    const peakUnemployment = +Math.max(...this.history.map((h) => h.unemployment)).toFixed(1);
    const peakGasLines = Math.max(...this.history.map((h) => h.gasLines));
    const finalOilDemandPct = Math.round(this.metrics.oilDemand * 100);

    // Score out of 1000
    let score = Math.round(
      1000 -
        Math.max(0, avgMisery - 10) * 32 -
        Math.max(0, peakInflation - 8) * 14 -
        Math.max(0, peakGasLines - 20) * 2.4 -
        (failed ? 320 : 0) +
        Math.max(0, 100 - finalOilDemandPct) * 2.5
    );
    score = Math.max(0, Math.min(1000, score));

    let grade: 'A' | 'B' | 'C' | 'D' | 'F';
    let title: string;

    if (failed) {
      grade = 'F';
      title = this.metrics.highLinesStreak >= 2 ? 'Price-Control Gridlock' : 'Stagflation Spiral';
    } else if (avgMisery <= 13.8 && peakGasLines <= 45) {
      grade = 'A';
      title = 'Master Macroeconomic Stabilizer';
    } else if (avgMisery <= 16.5 && peakGasLines <= 70) {
      grade = 'B';
      title = 'Steady Policy Navigator';
    } else if (avgMisery <= 19.5) {
      grade = 'C';
      title = 'Bumpy Landing Advisor';
    } else {
      grade = 'D';
      title = 'Stagflation Survivor';
    }

    const takeaways: string[] = [];
    if (failureReason) {
      takeaways.push(failureReason);
    }

    if (this.usedPriceControlsQuarters >= 4) {
      takeaways.push(
        `Emergency Price Controls were active for ${this.usedPriceControlsQuarters} quarters, driving peak gas-station lines to ${peakGasLines}% — illustrating how price caps create shortages.`
      );
    } else {
      takeaways.push(
        `You avoided prolonged retail price freezes (peak gas lines ${peakGasLines}%), allowing fuel markets to clear without chronic rationing.`
      );
    }

    if (finalOilDemandPct <= 75) {
      takeaways.push(
        `CAFE fuel-economy mandates cut oil intensity to ${finalOilDemandPct}% of 1973 levels, visibly blunting the 1979 second oil shock.`
      );
    } else {
      takeaways.push(
        `Oil intensity remained high (${finalOilDemandPct}%), leaving the economy heavily exposed when the 1979 shock doubled crude prices.`
      );
    }

    if (this.maxFedRateUsed >= 13.5) {
      takeaways.push(
        `Raising the Fed rate up to ${this.maxFedRateUsed.toFixed(1)}% broke inflation momentum (peak ${peakInflation}%) at the cost of a short-term unemployment spike (peak ${peakUnemployment}%).`
      );
    } else if (this.sprReleasesCount > 0) {
      takeaways.push(
        `You deployed the Strategic Oil Reserve ${this.sprReleasesCount} time(s) to soften price spikes, though stronger Fed tightening is needed to anchor inflation long-term.`
      );
    } else {
      takeaways.push(
        `Keeping Fed rates below 13.5% cushioned unemployment (peak ${peakUnemployment}%), but allowed inflation to climb to ${peakInflation}%.`
      );
    }

    return {
      grade,
      title,
      failed,
      failureReason,
      avgMisery,
      peakInflation,
      peakUnemployment,
      peakGasLines,
      finalOilDemandPct,
      quartersCompleted: this.metrics.quarterIndex + 1,
      takeaways: takeaways.slice(0, 3),
      score,
    };
  }
}

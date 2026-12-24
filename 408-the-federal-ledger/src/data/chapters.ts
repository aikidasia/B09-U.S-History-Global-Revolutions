import {
  ChapterId,
  ChapterResolution,
  EndSummary,
  MetricDeltas,
  PolicyValues,
  TreasuryMetrics,
} from '../types';

export interface ChapterMeta {
  id: ChapterId;
  roman: string;
  year: number;
  title: string;
  brief: string;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 1,
    roman: 'I',
    year: 1790,
    title: 'Federal Assumption of War Debts',
    brief:
      'Revolutionary War bonds trade at steep discounts and foreign banks refuse loans. Set bond interest and federal state-debt assumption to restore sovereign credit without draining the vault.',
  },
  {
    id: 2,
    roman: 'II',
    year: 1790,
    title: 'The Capital-City Compromise',
    brief:
      'Southern agrarian leaders—whose states already paid most war debts—are blocking federal assumption in Congress. Negotiate a grand bargain to secure passage.',
  },
  {
    id: 3,
    roman: 'III',
    year: 1791,
    title: 'Chartering the National Bank',
    brief:
      'A central bank can hold federal deposits, issue stable paper currency, and expand credit. Choose your constitutional argument and public subscription capital.',
  },
  {
    id: 4,
    roman: 'IV',
    year: 1792,
    title: 'Revenue Tariffs & Excise Taxes',
    brief:
      'Servicing assumed bonds requires dependable annual revenue. Balance Atlantic customs tariffs against a domestic whiskey excise without igniting western frontier unrest.',
  },
  {
    id: 5,
    roman: 'V',
    year: 1794,
    title: 'The Whiskey Rebellion Crisis',
    brief:
      'Armed resistance has erupted across western Pennsylvania counties! Simultaneously combine fiscal rate relief, state militia deployment, and grain-transport subsidies to preserve the Union.',
  },
];

export function createInitialMetrics(): TreasuryMetrics {
  return {
    creditRating: 28,
    silverReserves: 12.0,
    agrarianSupport: 55,
    frontierStability: 74,
  };
}

export function createDefaultPolicy(): PolicyValues {
  return {
    bondInterestRate: 5,
    assumptionRatio: 70,
    redemptionMode: 'par',

    capitalDeal: 'potomac',
    tempSeatClause: true,

    constructionMode: 'balanced',
    bankCapital: 6,

    customsTariff: 13,
    whiskeyExcise: 12,
    revenueCutters: false,

    exciseRelief: 30,
    militiaPosture: 'defensive_guard',
    grainSubsidy: 2.0,
  };
}

export function getCreditTier(credit: number): string {
  if (credit >= 85) return 'AAA International';
  if (credit >= 70) return 'AA Sovereign';
  if (credit >= 52) return 'Stable Credit';
  if (credit >= 34) return 'Fragile Credit';
  return 'Ruined Credit';
}

export function clampMetrics(m: TreasuryMetrics): TreasuryMetrics {
  return {
    creditRating: Math.round(Math.max(0, Math.min(100, m.creditRating))),
    silverReserves: Math.round(Math.max(0, Math.min(30, m.silverReserves)) * 10) / 10,
    agrarianSupport: Math.round(Math.max(0, Math.min(100, m.agrarianSupport))),
    frontierStability: Math.round(Math.max(0, Math.min(100, m.frontierStability))),
  };
}

export function evaluateChapter(
  chapterId: ChapterId,
  policy: PolicyValues,
  current: TreasuryMetrics
): ChapterResolution {
  let deltas: MetricDeltas = {
    creditRating: 0,
    silverReserves: 0,
    agrarianSupport: 0,
    frontierStability: 0,
  };

  if (chapterId === 1) {
    const rate = policy.bondInterestRate; // 3..8
    const ratio = policy.assumptionRatio; // 0..100
    const par = policy.redemptionMode === 'par';

    const creditGain =
      Math.round((rate - 2.5) * 3.2 + (ratio / 100) * 14 + (par ? 8 : -5));
    const silverCost =
      Math.round((rate * 0.42 + (ratio / 100) * 2.4 + (par ? 1.1 : 0.2)) * 10) / 10;
    const supportDelta =
      Math.round(-(ratio / 100) * 16 + (par ? -5 : 7) + (rate <= 5 ? 3 : -2));
    const stabilityDelta = rate >= 7 ? -4 : 0;

    deltas = {
      creditRating: creditGain,
      silverReserves: -silverCost,
      agrarianSupport: supportDelta,
      frontierStability: stabilityDelta,
    };

    const honored = par && ratio >= 60;
    return {
      chapterId,
      passed: true,
      headline: honored
        ? 'War Bonds Honored at Full Par'
        : 'Partial Debt Restructuring Enacted',
      narrative: honored
        ? `Dutch and London financiers praise the Treasury's pledge to honor war bonds at ${rate}% interest with ${ratio}% state-debt assumption. Bond certificates surge in value across Philadelphia and Amsterdam.`
        : `Your cautious ${ratio}% assumption plan at ${rate}% interest preserves silver bullion, though international lenders remain wary of discounted redemption.`,
      historicalNote:
        'Historical Note: The 1790 Report on Public Credit argued that honoring Revolutionary War bonds at face value would establish enduring national credit.',
      deltas,
      bondAction: 'honor',
    };
  }

  if (chapterId === 2) {
    const deal = policy.capitalDeal;
    const tempClause = policy.tempSeatClause;

    if (deal === 'potomac') {
      deltas = {
        creditRating: 11,
        silverReserves: tempClause ? -1.4 : -0.9,
        agrarianSupport: tempClause ? 22 : 16,
        frontierStability: 4,
      };
      return {
        chapterId,
        passed: true,
        headline: 'The Potomac Residence Act Sealed',
        narrative:
          'Over a famed dinner-table negotiation, agrarian leaders agree to back federal debt assumption in exchange for placing the permanent national capital along the Potomac River.',
        historicalNote:
          'Historical Note: The Residence Act of July 1790 secured Southern votes for debt assumption while establishing the future District of Columbia.',
        deltas,
        bondAction: 'seal',
      };
    }

    if (deal === 'philadelphia_rebate') {
      deltas = {
        creditRating: 8,
        silverReserves: tempClause ? -3.4 : -2.8,
        agrarianSupport: tempClause ? 12 : 8,
        frontierStability: 2,
      };
      return {
        chapterId,
        passed: true,
        headline: 'Philadelphia Seat & Southern Rebates',
        narrative:
          'Direct silver rebates pacify Virginia and Maryland delegations enough to clear the assumption bill, though the Treasury vault feels the heavy bullion payout.',
        historicalNote:
          'Historical Note: States that had already retired their war debts demanded equitable compensation before consenting to federal assumption.',
        deltas,
        bondAction: 'seal',
      };
    }

    // partisan_push
    const narrowPass = current.agrarianSupport >= 35;
    deltas = {
      creditRating: narrowPass ? 6 : -4,
      silverReserves: -0.4,
      agrarianSupport: -18,
      frontierStability: -8,
    };
    return {
      chapterId,
      passed: narrowPass,
      headline: narrowPass
        ? 'Partisan Vote Forces Assumption Bill'
        : 'Congressional Deadlock Rattles Markets',
      narrative: narrowPass
        ? 'Northern merchant delegates force the bill through without a capital concession, saving silver but deepening bitter sectional mistrust in Congress.'
        : 'Without Southern support, the debt bill stalls in bitter acrimony—spooking foreign bondholders and fracturing congressional unity.',
      historicalNote:
        'Historical Note: Early regional divisions over debt and representation laid the groundwork for the nation’s first political parties.',
      deltas,
      bondAction: 'seal',
    };
  }

  if (chapterId === 3) {
    const mode = policy.constructionMode;
    const cap = policy.bankCapital; // 2..10

    if (mode === 'loose') {
      deltas = {
        creditRating: Math.round(12 + cap * 1.1),
        silverReserves: Math.round((cap * 0.45 - 1.5) * 10) / 10,
        agrarianSupport: -14,
        frontierStability: -3,
      };
      return {
        chapterId,
        passed: true,
        headline: 'National Bank Chartered via Implied Powers',
        narrative: `Invoking the Necessary and Proper Clause, you secure a 20-year charter for a $${cap}M National Bank. Public subscriptions sell out in hours, sending international credit soaring despite fierce agrarian objections.`,
        historicalNote:
          'Historical Note: Loose constitutional construction argued that Congress holds implied powers needed to execute enumerated fiscal duties.',
        deltas,
        bondAction: 'charter',
      };
    }

    if (mode === 'balanced') {
      deltas = {
        creditRating: Math.round(9 + cap * 0.85),
        silverReserves: Math.round((cap * 0.35 - 1.2) * 10) / 10,
        agrarianSupport: -4,
        frontierStability: 2,
      };
      return {
        chapterId,
        passed: true,
        headline: 'Chartered Bank with Congressional Oversight',
        narrative: `Your balanced $${cap}M bank charter caps federal equity at 20% and institutes regular Treasury audits. Investors gain reliable currency while moderate agrarians accept the compromise.`,
        historicalNote:
          'Historical Note: The First Bank of the United States operated as a public-private institution holding federal funds and stabilizing banknotes.',
        deltas,
        bondAction: 'charter',
      };
    }

    // strict
    deltas = {
      creditRating: -6,
      silverReserves: Math.round((-0.8 + cap * 0.1) * 10) / 10,
      agrarianSupport: 16,
      frontierStability: 4,
    };
    return {
      chapterId,
      passed: true,
      headline: 'Strict Construction: State Banks Preserved',
      narrative:
        'Yielding to strict constitutionalists, you forego a central national bank and deposit customs receipts in state-chartered banks. Agrarian leaders applaud, but fragmented banknotes weaken foreign credit.',
      historicalNote:
        'Historical Note: Strict constructionists contended that any power not explicitly enumerated in the Constitution belonged to the states.',
      deltas,
      bondAction: 'charter',
    };
  }

  if (chapterId === 4) {
    const tariff = policy.customsTariff;   // 5..25%
    const excise = policy.whiskeyExcise;   // 0..30 cents
    const cutters = policy.revenueCutters;

    const tariffRev = tariff * 0.24;
    const exciseRev = excise * 0.14;
    const cutterBonus = cutters ? 1.4 : 0;
    const silverGain = Math.round((tariffRev + exciseRev + cutterBonus - 1.6) * 10) / 10;

    const creditGain = Math.round((silverGain >= 2.0 ? 8 : silverGain >= 0.5 ? 4 : -4) + (tariff >= 10 ? 2 : 0));
    const supportDelta = Math.round(
      (tariff > 16 ? -(tariff - 16) * 1.3 : 2) + (excise > 14 ? -(excise - 14) * 0.6 : 2)
    );
    // Heavy whiskey excise sparks frontier resistance!
    const excisePain = excise > 10 ? (excise - 10) * 2.1 : 0;
    const stabilityDelta = Math.round(-excisePain - (cutters ? 10 : 0) + (excise <= 8 ? 6 : 0));

    deltas = {
      creditRating: creditGain,
      silverReserves: silverGain,
      agrarianSupport: supportDelta,
      frontierStability: stabilityDelta,
    };

    const harshExcise = excise >= 16 || stabilityDelta <= -18;
    return {
      chapterId,
      passed: true,
      headline: harshExcise
        ? 'Tariff & Steep Whiskey Excise Spark Outrage'
        : 'Balanced Revenue Act Replenishes the Vault',
      narrative: harshExcise
        ? `Customs duties (${tariff}%) and a steep ${excise}¢/gal whiskey excise swell silver reserves by ${silverGain >= 0 ? '+' : ''}$${silverGain.toFixed(1)}M, but western grain farmers denounce the tax as ruinous!`
        : `Your ${tariff}% customs tariff paired with a moderate ${excise}¢/gal excise adds ${silverGain >= 0 ? '+' : ''}$${silverGain.toFixed(1)}M to the vault while keeping frontier discontent manageable.`,
      historicalNote:
        'Historical Note: Because shipping raw grain across the Appalachians was costly, frontier farmers distilled surplus grain into whiskey—making the 1791 excise deeply resented.',
      deltas,
      bondAction: 'tariff',
    };
  }

  // Chapter 5: Whiskey Rebellion Crisis
  const relief = policy.exciseRelief;     // 0..60%
  const militia = policy.militiaPosture;
  const subsidy = policy.grainSubsidy;    // 0..4 ($M)

  // Rebellion severity scales if frontier stability is already low
  const severityPenalty = current.frontierStability < 45 ? 12 : current.frontierStability < 60 ? 6 : 0;

  let militiaCredit = 0;
  let militiaSilver = 0;
  let militiaSupport = 0;
  let militiaStability = 0;

  if (militia === 'stand_down') {
    militiaCredit = -10;
    militiaSilver = 0;
    militiaSupport = 6;
    militiaStability = -12;
  } else if (militia === 'defensive_guard') {
    militiaCredit = 6;
    militiaSilver = -1.6;
    militiaSupport = 0;
    militiaStability = 10;
  } else {
    // federal_march
    militiaCredit = 13;
    militiaSilver = -3.0;
    militiaSupport = subsidy >= 1.5 || relief >= 25 ? -3 : -14;
    militiaStability = subsidy >= 1.5 ? 18 : 6;
  }

  const reliefSilver = -(relief / 60) * 2.2;
  const reliefStability = Math.round((relief / 60) * 18);
  const reliefSupport = Math.round((relief / 60) * 8);

  const subsidySilver = -subsidy;
  const subsidyStability = Math.round(subsidy * 6.5);
  const subsidySupport = Math.round(subsidy * 4.0);

  const totalSilver = Math.round((militiaSilver + reliefSilver + subsidySilver) * 10) / 10;
  const totalStability = militiaStability + reliefStability + subsidyStability - severityPenalty;
  const totalSupport = militiaSupport + reliefSupport + subsidySupport;
  const totalCredit = militiaCredit + (subsidy >= 1.0 && relief >= 20 ? 4 : 0);

  deltas = {
    creditRating: totalCredit,
    silverReserves: totalSilver,
    agrarianSupport: totalSupport,
    frontierStability: totalStability,
  };

  const balanced = militia !== 'stand_down' && (relief >= 20 || subsidy >= 1.5);
  return {
    chapterId,
    passed: balanced,
    headline: balanced
      ? 'Rebellion Quelled Through Resolve & Diplomacy'
      : militia === 'stand_down'
        ? 'Federal Authority Falters on the Frontier'
        : 'Force Restores Order Amid Frontier Resentment',
    narrative: balanced
      ? `Pairing ${militia === 'federal_march' ? 'a federalized militia march' : 'defensive militia guards'} with ${relief}% excise relief and $${subsidy.toFixed(1)}M in grain-transport subsidies persuades frontier envoys to lay down arms without bloodshed.`
      : militia === 'stand_down'
        ? 'With no militia deployed, tax rebels defy federal courts—shaking European confidence in the young Republic’s ability to enforce its laws.'
        : 'Federalized troops disperse the rebels and uphold constitutional law, though harsh terms without grain subsidies leave lingering political wounds.',
    historicalNote:
      'Historical Note: In 1794, the federal government proved it could enforce congressional laws by mobilizing state militias alongside peace commissioners.',
    deltas,
    bondAction: 'crisis',
  };
}

export function buildEndSummary(
  metrics: TreasuryMetrics,
  completedAll: boolean,
  lossReason?: string
): EndSummary {
  if (lossReason) {
    return {
      victory: false,
      grade: 'F',
      title: 'Treasury Collapse',
      tierLabel: getCreditTier(metrics.creditRating),
      subtitle: lossReason,
      lossReason,
      epilogue:
        'Without stable reserves, congressional backing, and domestic peace, the Republic’s first financial architecture faltered. Review the balance between honoring war bonds, securing regional compromises, and moderating excise taxes before opening a fresh ledger.',
    };
  }

  const credit = metrics.creditRating;
  const stab = metrics.frontierStability;
  const supp = metrics.agrarianSupport;
  const silver = metrics.silverReserves;

  if (completedAll && credit >= 85 && stab >= 45 && silver > 0) {
    return {
      victory: true,
      grade: 'S',
      title: 'Triumph of the Federal Ledger',
      tierLabel: 'AAA International Credit',
      subtitle: 'U.S. Treasury bonds now trade above par in Amsterdam & London!',
      epilogue:
        'By 1795, your bold assumption of state war debts, diplomatic Potomac compromise, prudent National Bank charter, and balanced Whiskey Rebellion settlement transformed a bankrupt confederation into a premier sovereign borrower.',
    };
  }

  if (completedAll && credit >= 65 && stab >= 35 && silver > 0) {
    const grade = credit >= 76 && supp >= 45 ? 'A' : 'B';
    return {
      victory: true,
      grade,
      title: 'National Credit Restored',
      tierLabel: getCreditTier(credit),
      subtitle: 'The Early Republic enters 1795 solvent, united, and respected abroad.',
      epilogue:
        'Your Treasury program stabilized public finance, established federal revenue, and preserved constitutional order through the 1794 frontier crisis. European capital now flows steadily into American commerce.',
    };
  }

  return {
    victory: false,
    grade: 'C',
    title: 'A Fragile Republic',
    tierLabel: getCreditTier(credit),
    subtitle: 'You reached 1795, but national credit or frontier peace remains too weak.',
    epilogue:
      'Although the Treasury avoided outright default, hesitant debt policy or lingering frontier unrest prevented the United States from achieving strong international credit (65+ Credit & 35+ Frontier Stability required). Try another term to earn AAA standing!',
  };
}

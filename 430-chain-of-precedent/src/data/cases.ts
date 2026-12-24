import type { CaseId, LegalCaseDef } from '../types';

export const GRADUATE_CASE_IDS: CaseId[] = ['gaines', 'sweatt', 'mclaurin'];

export const LEGAL_CASES: Record<CaseId, LegalCaseDef> = {
  plessy: {
    id: 'plessy',
    stepLabel: 'Entrenched Hurdle • 1896',
    shortName: 'Plessy v. Ferguson',
    fullName: 'Plessy v. Ferguson (1896)',
    year: 1896,
    hurdleLabel: '“Separate but Equal” Doctrine',
    context:
      'In 1896, the Supreme Court upheld Louisiana’s segregation law in a 7–1 decision, ruling that racially separate facilities did not violate the Fourteenth Amendment so long as they were nominally “equal.” For decades, states used Plessy to defend segregated schools across the nation.',
    precedentRule: 'Must be dismantled step by step through graduate-school precedents before bringing Brown.',
    justiceWeight: 0,
    requiredSelections: 0,
    isHurdleOnly: true,
    arguments: [],
    victorySummary: '',
    historicalImpact:
      'Justice John Marshall Harlan’s lone dissent declared: “Our Constitution is color-blind.” Thurgood Marshall’s NAACP Legal Defense team set out to make that dissent the law of the land.',
  },

  gaines: {
    id: 'gaines',
    stepLabel: 'Step I • 1938',
    shortName: 'Gaines v. Canada',
    fullName: 'Missouri ex rel. Gaines v. Canada (1938)',
    year: 1938,
    hurdleLabel: 'Out-of-State Tuition Loophole',
    context:
      'Lloyd Gaines, a qualified Black graduate, was denied admission to the University of Missouri Law School solely because of his race. Missouri argued it satisfied Plessy by offering to pay his tuition at a law school in a neighboring state.',
    precedentRule: 'States must provide equal legal education within their own borders.',
    justiceWeight: 1,
    requiredSelections: 2,
    arguments: [
      {
        id: 'gaines_equal_protection',
        tag: '14th Amendment',
        title: 'In-State Constitutional Duty',
        description:
          'Under the Fourteenth Amendment, Missouri’s duty to provide equal protection applies inside its own borders and cannot be exported to neighboring states.',
        isDecisive: true,
        objectionNote: '',
      },
      {
        id: 'gaines_personal_right',
        tag: 'Equal Protection',
        title: 'Individual Right to Equal Access',
        description:
          'If a state provides a law school for white residents, it must furnish a substantially equal law school for Black residents within the state—or admit them.',
        isDecisive: true,
        objectionNote: '',
      },
      {
        id: 'gaines_stipend_audit',
        tag: 'Funding Proposal',
        title: 'Increase Out-of-State Stipends',
        description:
          'Accept Missouri’s out-of-state tuition voucher program if the legislature adds travel and housing allowances.',
        isDecisive: false,
        objectionNote:
          'Accepting higher out-of-state stipends leaves Missouri’s segregation loophole intact instead of enforcing equal rights within the state.',
      },
      {
        id: 'gaines_immediate_k12',
        tag: 'Premature Leap',
        title: 'Demand Immediate K-12 Overturn',
        description:
          'Bypass graduate-school facts and ask the 1938 Court to immediately strike down Plessy in every elementary school nationwide.',
        isDecisive: false,
        objectionNote:
          'The 1938 Court rejected sweeping challenges to Plessy without incremental legal groundwork in higher education.',
      },
    ],
    victorySummary:
      'The Supreme Court ruled 6–2 for Lloyd Gaines, holding that Missouri could not outsource its Fourteenth Amendment obligations to neighboring states.',
    historicalImpact:
      'Precedent Link Forged (+1 Justice): Forced states to confront the untenable cost of duplicating graduate schools, opening the first crack in Plessy.',
  },

  sweatt: {
    id: 'sweatt',
    stepLabel: 'Step II • 1950',
    shortName: 'Sweatt v. Painter',
    fullName: 'Sweatt v. Painter (1950)',
    year: 1950,
    hurdleLabel: 'Hasty “Separate” Law School',
    context:
      'When Heman Sweatt applied to the University of Texas Law School, Texas hastily created a tiny separate law school for Black students in rented basement rooms and claimed it satisfied Plessy’s “separate but equal” test.',
    precedentRule: 'Intangible factors make separate professional schools inherently unequal.',
    justiceWeight: 2,
    requiredSelections: 2,
    arguments: [
      {
        id: 'sweatt_intangibles',
        tag: 'Intangible Equality',
        title: 'Reputation, Faculty & Alumni Network',
        description:
          'Equal legal education depends on intangible qualities—faculty prestige, library depth, traditions, and alumni influence—that a makeshift segregated school cannot replicate.',
        isDecisive: true,
        objectionNote: '',
      },
      {
        id: 'sweatt_community',
        tag: 'Legal Community',
        title: 'Exclusion from the Legal Profession',
        description:
          'A law school cannot operate in an academic vacuum; isolating Sweatt from 85% of Texas’s future lawyers and judges denies him equal legal training.',
        isDecisive: true,
        objectionNote: '',
      },
      {
        id: 'sweatt_brick_mortar',
        tag: 'Physical Parity',
        title: 'Demand Matching Buildings Only',
        description:
          'Limit the claim to physical square footage, textbooks, and classroom desks at the separate Texas law school.',
        isDecisive: false,
        objectionNote:
          'Focusing only on bricks and mortar invites states to fund separate buildings while keeping segregation legally insulated.',
      },
      {
        id: 'sweatt_tuition_refund',
        tag: 'Tax Remedy',
        title: 'Petition for State Tax Rebates',
        description:
          'Request state tax refunds for Black taxpayers rather than seeking Sweatt’s admission to the University of Texas.',
        isDecisive: false,
        objectionNote:
          'Financial rebates do not dismantle segregated admissions or establish a constitutional precedent on intangible equality.',
      },
    ],
    victorySummary:
      'In a unanimous 9–0 opinion, the Supreme Court ordered Heman Sweatt admitted to the University of Texas Law School, recognizing that intangible factors define true equality.',
    historicalImpact:
      'Precedent Link Forged (+2 Justices): Proved that “separate” facilities fail the Fourteenth Amendment even when states promise physical funding.',
  },

  mclaurin: {
    id: 'mclaurin',
    stepLabel: 'Step III • 1950',
    shortName: 'McLaurin v. Oklahoma',
    fullName: 'McLaurin v. Oklahoma State Regents (1950)',
    year: 1950,
    hurdleLabel: 'In-School Academic Isolation',
    context:
      'Admitted to the University of Oklahoma’s doctoral program under court order, George McLaurin was forced to sit in an alcove outside the classroom, at a roped-off library desk, and at a separate cafeteria table.',
    precedentRule: 'State-enforced separation impairs learning and imposes unconstitutional stigma.',
    justiceWeight: 2,
    requiredSelections: 2,
    arguments: [
      {
        id: 'mclaurin_exchange',
        tag: 'Academic Isolation',
        title: 'Impaired Scholarly Exchange',
        description:
          'Forcing McLaurin into hallway alcoves and separate tables handicaps his ability to study, engage in discussion, and exchange ideas with fellow scholars.',
        isDecisive: true,
        objectionNote: '',
      },
      {
        id: 'mclaurin_stigma',
        tag: '14th Amendment',
        title: 'State-Sanctioned Badge of Inferiority',
        description:
          'Even inside the same building, state-mandated segregation marks a student as inferior, violating the Equal Protection Clause.',
        isDecisive: true,
        objectionNote: '',
      },
      {
        id: 'mclaurin_furniture',
        tag: 'Facility Upgrade',
        title: 'Improve Alcove Seating & Lighting',
        description:
          'Ask the Regents to equip McLaurin’s hallway alcove with an identical desk, lamp, and clearer sightline to the chalkboard.',
        isDecisive: false,
        objectionNote:
          'Upgrading the segregated alcove misses the core constitutional injury: forced separation itself impairs education.',
      },
      {
        id: 'mclaurin_remote',
        tag: 'Administrative Compromise',
        title: 'Complete Degree by Mail',
        description:
          'Offer to finish doctoral seminars via written correspondence to avoid campus conflict.',
        isDecisive: false,
        objectionNote:
          'Correspondence courses sever McLaurin from the classroom dialogue central to graduate study.',
      },
    ],
    victorySummary:
      'Decided the same day as Sweatt, the Court ruled 9–0 that Oklahoma’s in-school restrictions unconstitutionally impaired McLaurin’s right to an equal education.',
    historicalImpact:
      'Precedent Link Forged (+2 Justices): Established that separation itself—even with shared buildings and professors—causes tangible educational harm.',
  },

  brown: {
    id: 'brown',
    stepLabel: 'Consolidated Finale • 1954',
    shortName: 'Brown v. Board',
    fullName: 'Brown v. Board of Education (1954)',
    year: 1954,
    hurdleLabel: 'Overturning Plessy in K-12 Schools',
    context:
      'Consolidating five cases from Kansas, South Carolina, Virginia, Delaware, and D.C., Thurgood Marshall’s NAACP team brings the decisive challenge to segregated K-12 public schools before Chief Justice Earl Warren’s Court.',
    precedentRule: 'Separate educational facilities are inherently unequal under the 14th Amendment.',
    justiceWeight: 4,
    requiredSelections: 3,
    isFinale: true,
    arguments: [
      {
        id: 'brown_doll_test',
        tag: 'Sociological Evidence',
        title: 'Clark Doll Test Psychological Study',
        description:
          'Present Drs. Kenneth and Mamie Clark’s Doll Test findings proving segregated schooling inflicts measurable psychological harm and feelings of inferiority on young children.',
        isDecisive: true,
        objectionNote: '',
      },
      {
        id: 'brown_inherently_unequal',
        tag: '14th Amendment',
        title: 'Separate Is Inherently Unequal',
        description:
          'Bridge social science with the Equal Protection Clause: state-mandated segregation in public education is inherently unequal, regardless of budgets or buildings.',
        isDecisive: true,
        objectionNote: '',
      },
      {
        id: 'brown_graduate_chain',
        tag: 'Precedent Bridge',
        title: 'Extend Graduate Intangible-Harm Rulings to K-12',
        description:
          'Argue that the intangible-equality and academic-isolation principles established in graduate school apply with even greater force to impressionable K-12 children.',
        isDecisive: true,
        objectionNote: '',
      },
      {
        id: 'brown_equalize_funding',
        tag: 'Gradualism Trap',
        title: 'Equalize Budgets Under Plessy',
        description:
          'Leave Plessy standing and ask the Court to order equal funding for segregated Black and white elementary schools over a decade.',
        isDecisive: false,
        objectionNote:
          'Merely equalizing budgets preserves “separate but equal” instead of striking down segregation itself.',
      },
      {
        id: 'brown_state_discretion',
        tag: 'States’ Rights',
        title: 'Defer to Local School Boards',
        description:
          'Allow each state legislature to evaluate whether local school segregation causes educational harm.',
        isDecisive: false,
        objectionNote:
          'Deferring to state segregation laws surrenders the Fourteenth Amendment’s nationwide guarantee of equal protection.',
      },
    ],
    victorySummary:
      'On May 17, 1954, Chief Justice Earl Warren delivered a unanimous 9–0 opinion declaring that “in the field of public education the doctrine of ‘separate but equal’ has no place.”',
    historicalImpact:
      'By methodically winning Gaines, Sweatt, and McLaurin before bringing Brown with sociological Doll Test evidence, Thurgood Marshall’s team achieved the historic 9–0 unanimity needed to overturn Plessy in public schools.',
  },
};

export const CASE_ORDER: CaseId[] = ['plessy', 'gaines', 'sweatt', 'mclaurin', 'brown'];

export function computePrecedentJusticeBonus(wonPrecedents: CaseId[]): number {
  let bonus = 0;
  for (const id of GRADUATE_CASE_IDS) {
    if (wonPrecedents.includes(id)) {
      bonus += LEGAL_CASES[id].justiceWeight;
    }
  }
  return bonus;
}

export function computeProjectedUnanimity(wonPrecedents: CaseId[]): number {
  // Base 4 Justices achievable from a strong Brown brief + up to 5 from graduate precedents = 9
  return Math.min(9, 4 + computePrecedentJusticeBonus(wonPrecedents));
}

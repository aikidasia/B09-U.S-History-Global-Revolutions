import {
  GRADUATE_CASE_IDS,
  LEGAL_CASES,
  computePrecedentJusticeBonus,
  computeProjectedUnanimity,
} from '../data/cases';
import type { CaseId, ScreenState } from '../types';
import { sound } from '../audio';

export interface BriefControllerCallbacks {
  onStartNew: () => void;
  onContinue: () => void;
  onResetCampaign: () => void;
  onCaseWon: (caseId: CaseId, pointsEarned: number) => void;
  onBrownResolved: (unanimity: number, pointsEarned: number, won: boolean) => void;
  onBriefClosed: () => void;
  onAttemptPenalty: (penalty: number) => void;
  getWonPrecedents: () => CaseId[];
  getScore: () => number;
}

export class BriefController {
  private callbacks: BriefControllerCallbacks;
  private activeCaseId: CaseId | null = null;
  private selectedArgs = new Set<string>();

  private hudBar: HTMLElement;
  private deskHint: HTMLElement;
  private hudPrecedents: HTMLElement;
  private hudJustices: HTMLElement;
  private hudScore: HTMLElement;
  private justicePips: HTMLElement;
  private btnMute: HTMLButtonElement;
  private btnRestartHud: HTMLButtonElement;

  private titleOverlay: HTMLElement;
  private btnStart: HTMLButtonElement;
  private btnContinue: HTMLButtonElement;

  private briefOverlay: HTMLElement;
  private briefKicker: HTMLElement;
  private briefTitle: HTMLElement;
  private briefHurdle: HTMLElement;
  private briefContext: HTMLElement;
  private briefWarning: HTMLElement;
  private briefPrecedents: HTMLElement;
  private briefPromptRow: HTMLElement;
  private briefSlotCounter: HTMLElement;
  private argumentGrid: HTMLElement;
  private btnCloseBrief: HTMLButtonElement;
  private btnArgue: HTMLButtonElement;

  private rulingOverlay: HTMLElement;
  private rulingBadge: HTMLElement;
  private rulingHeading: HTMLElement;
  private rulingVoteBar: HTMLElement;
  private rulingVoteText: HTMLElement;
  private rulingPips: HTMLElement;
  private rulingBody: HTMLElement;
  private rulingList: HTMLElement;
  private rulingActions: HTMLElement;

  constructor(callbacks: BriefControllerCallbacks) {
    this.callbacks = callbacks;

    this.hudBar = document.getElementById('hud-bar')!;
    this.deskHint = document.getElementById('desk-hint')!;
    this.hudPrecedents = document.getElementById('hud-precedents')!;
    this.hudJustices = document.getElementById('hud-justices')!;
    this.hudScore = document.getElementById('hud-score')!;
    this.justicePips = document.getElementById('justice-pips')!;
    this.btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
    this.btnRestartHud = document.getElementById('btn-restart-hud') as HTMLButtonElement;

    this.titleOverlay = document.getElementById('title-overlay')!;
    this.btnStart = document.getElementById('btn-start') as HTMLButtonElement;
    this.btnContinue = document.getElementById('btn-continue') as HTMLButtonElement;

    this.briefOverlay = document.getElementById('brief-overlay')!;
    this.briefKicker = document.getElementById('brief-kicker')!;
    this.briefTitle = document.getElementById('brief-case-title')!;
    this.briefHurdle = document.getElementById('brief-hurdle')!;
    this.briefContext = document.getElementById('brief-context')!;
    this.briefWarning = document.getElementById('brief-warning')!;
    this.briefPrecedents = document.getElementById('brief-precedents')!;
    this.briefPromptRow = document.getElementById('brief-prompt-row')!;
    this.briefSlotCounter = document.getElementById('brief-slot-counter')!;
    this.argumentGrid = document.getElementById('argument-grid')!;
    this.btnCloseBrief = document.getElementById('btn-close-brief') as HTMLButtonElement;
    this.btnArgue = document.getElementById('btn-argue') as HTMLButtonElement;

    this.rulingOverlay = document.getElementById('ruling-overlay')!;
    this.rulingBadge = document.getElementById('ruling-badge')!;
    this.rulingHeading = document.getElementById('ruling-heading')!;
    this.rulingVoteBar = document.getElementById('ruling-vote-bar')!;
    this.rulingVoteText = document.getElementById('ruling-vote-text')!;
    this.rulingPips = document.getElementById('ruling-pips')!;
    this.rulingBody = document.getElementById('ruling-body')!;
    this.rulingList = document.getElementById('ruling-list')!;
    this.rulingActions = document.getElementById('ruling-actions')!;

    this.bindEvents();
    this.syncMuteLabel();
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      void sound.unlockAndStartBgm();
      sound.play('paper');
      this.callbacks.onStartNew();
    });

    this.btnContinue.addEventListener('click', () => {
      void sound.unlockAndStartBgm();
      sound.play('paper');
      this.callbacks.onContinue();
    });

    this.btnMute.addEventListener('click', () => {
      void sound.unlockAndStartBgm();
      sound.toggleMute();
      this.syncMuteLabel();
    });

    this.btnRestartHud.addEventListener('click', () => {
      sound.play('click');
      this.closeAllModals();
      this.callbacks.onResetCampaign();
    });

    this.btnCloseBrief.addEventListener('click', () => {
      sound.play('paper');
      this.closeBrief();
    });

    this.btnArgue.addEventListener('click', () => {
      this.submitBrief();
    });

    // Escape closes active brief modal cleanly
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.briefOverlay.classList.contains('visible')) {
        sound.play('paper');
        this.closeBrief();
      }
    });
  }

  private syncMuteLabel(): void {
    this.btnMute.textContent = sound.isMuted() ? 'Sound: Off' : 'Sound: On';
  }

  setContinueVisible(visible: boolean): void {
    this.btnContinue.style.display = visible ? 'inline-block' : 'none';
  }

  setScreen(screen: ScreenState): void {
    const isTitle = screen === 'title';
    this.titleOverlay.classList.toggle('visible', isTitle);
    this.hudBar.classList.toggle('visible', !isTitle);
    this.deskHint.classList.toggle('visible', screen === 'playing' && !this.isModalOpen());
    if (isTitle) {
      this.closeAllModals();
    }
  }

  isModalOpen(): boolean {
    return (
      this.briefOverlay.classList.contains('visible') ||
      this.rulingOverlay.classList.contains('visible') ||
      this.titleOverlay.classList.contains('visible')
    );
  }

  getActiveCaseId(): CaseId | null {
    return this.activeCaseId;
  }

  updateHud(): void {
    const won = this.callbacks.getWonPrecedents();
    const gradCount = GRADUATE_CASE_IDS.filter((id) => won.includes(id)).length;
    const projected = computeProjectedUnanimity(won);
    const brownWon = won.includes('brown');

    this.hudPrecedents.textContent = `${gradCount} / 3 Precedents`;
    this.hudJustices.textContent = brownWon
      ? '9 / 9 Unanimous'
      : `${projected} / 9 Projected`;
    this.hudScore.textContent = String(this.callbacks.getScore());

    this.renderJusticePips(this.justicePips, brownWon ? 9 : computePrecedentJusticeBonus(won), projected);

    // Update contextual bottom guidance hint
    if (brownWon) {
      this.deskHint.innerHTML =
        '<strong>9–0 Unanimous Victory!</strong> Plessy v. Ferguson overturned in public education. Inspect any volume or click Reset to replay.';
    } else if (gradCount === 0) {
      this.deskHint.innerHTML =
        'Tap a case volume on the desk. Start with <strong>Gaines (1938)</strong>—or jump straight to <strong>Brown (1954)</strong> to test Court skepticism.';
    } else if (gradCount < 3) {
      const nextId = GRADUATE_CASE_IDS.find((id) => !won.includes(id))!;
      const nextCase = LEGAL_CASES[nextId];
      this.deskHint.innerHTML = `Precedent chain growing! Next recommended step: <strong>${nextCase.shortName} (${nextCase.year})</strong> — or challenge <strong>Brown</strong> early (${projected}–${9 - projected} forecast).`;
    } else {
      this.deskHint.innerHTML =
        'All 3 graduate precedents secured! Select <strong>Brown v. Board of Education (1954)</strong> to pursue a <strong>9–0 unanimous ruling</strong>.';
    }
  }

  private renderJusticePips(container: HTMLElement, committed: number, projected: number): void {
    container.innerHTML = '';
    for (let i = 1; i <= 9; i++) {
      const pip = document.createElement('span');
      pip.className = 'justice-pip';
      if (i <= committed) {
        pip.classList.add('committed');
        pip.textContent = '★';
      } else if (i <= projected) {
        pip.classList.add('projected');
        pip.textContent = '•';
      } else {
        pip.textContent = '·';
      }
      pip.title =
        i <= committed
          ? `Justice ${i}: Secured by precedent`
          : i <= projected
            ? `Justice ${i}: Persuadable in Brown`
            : `Justice ${i}: Skeptical without graduate precedents`;
      container.appendChild(pip);
    }
  }

  openCase(caseId: CaseId): void {
    const def = LEGAL_CASES[caseId];
    const won = this.callbacks.getWonPrecedents();
    const alreadyWon = won.includes(caseId);
    this.activeCaseId = caseId;
    this.selectedArgs.clear();

    sound.play('paper');

    this.briefKicker.textContent = def.stepLabel;
    this.briefTitle.textContent = def.fullName;
    this.briefHurdle.textContent = def.hurdleLabel;
    this.briefContext.textContent = def.context;

    // Show precedent citations & strategic warning for Brown or subsequent cases
    this.briefWarning.style.display = 'none';
    this.briefPrecedents.style.display = 'none';
    this.briefPrecedents.innerHTML = '';

    if (def.isHurdleOnly) {
      this.briefPromptRow.style.display = 'none';
      this.argumentGrid.innerHTML = `
        <div class="arg-card" style="cursor:default; grid-column: 1 / -1;">
          <div class="arg-tag">Historical Dossier</div>
          <div class="arg-title">Why Plessy Must Be Dismantled Step by Step</div>
          <div class="arg-desc">${def.historicalImpact}</div>
        </div>
      `;
      this.btnArgue.style.display = 'none';
      this.briefOverlay.classList.add('visible');
      this.hudBar.classList.remove('visible');
      this.deskHint.classList.remove('visible');
      return;
    }

    if (alreadyWon) {
      this.briefPromptRow.style.display = 'none';
      this.argumentGrid.innerHTML = `
        <div class="arg-card selected" style="cursor:default; grid-column: 1 / -1;">
          <div class="arg-tag">Precedent Established</div>
          <div class="arg-title">${def.precedentRule}</div>
          <div class="arg-desc">${def.victorySummary} ${def.historicalImpact}</div>
        </div>
      `;
      this.btnArgue.style.display = 'none';
      this.briefOverlay.classList.add('visible');
      this.hudBar.classList.remove('visible');
      this.deskHint.classList.remove('visible');
      return;
    }

    this.briefPromptRow.style.display = 'flex';
    this.btnArgue.style.display = 'inline-block';

    if (def.isFinale) {
      const missingGrads = GRADUATE_CASE_IDS.filter((id) => !won.includes(id));
      const projected = computeProjectedUnanimity(won);
      this.briefPrecedents.style.display = 'flex';
      for (const gid of GRADUATE_CASE_IDS) {
        const gdef = LEGAL_CASES[gid];
        const chip = document.createElement('span');
        const hasIt = won.includes(gid);
        chip.className = hasIt ? 'precedent-chip' : 'precedent-chip missing';
        chip.textContent = hasIt
          ? `✓ ${gdef.shortName} (+${gdef.justiceWeight} Justices)`
          : `✕ Missing: ${gdef.shortName} (-${gdef.justiceWeight})`;
        this.briefPrecedents.appendChild(chip);
      }

      if (missingGrads.length > 0) {
        this.briefWarning.style.display = 'block';
        this.briefWarning.textContent =
          `Strategic Risk: Advancing straight to K-12 without all 3 graduate-school precedents caps Court support at ${projected} / 9 Justices. You may proceed now or return to the desk to strengthen the chain first.`;
      }
    } else if (won.length > 0) {
      this.briefPrecedents.style.display = 'flex';
      for (const wid of won) {
        if (wid === 'brown') continue;
        const wdef = LEGAL_CASES[wid];
        const chip = document.createElement('span');
        chip.className = 'precedent-chip';
        chip.textContent = `✓ Cited Precedent: ${wdef.shortName} (${wdef.year})`;
        this.briefPrecedents.appendChild(chip);
      }
    }

    this.argumentGrid.classList.toggle('cols-2', def.arguments.length === 4);
    this.argumentGrid.innerHTML = '';
    for (const arg of def.arguments) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'arg-card';
      btn.dataset.argId = arg.id;
      btn.innerHTML = `
        <div class="arg-card-top">
          <span class="arg-tag">${arg.tag}</span>
          <span class="arg-check" aria-hidden="true"></span>
        </div>
        <div class="arg-title">${arg.title}</div>
        <div class="arg-desc">${arg.description}</div>
      `;
      btn.addEventListener('click', () => {
        this.toggleArgument(arg.id, def.requiredSelections, btn);
      });
      this.argumentGrid.appendChild(btn);
    }

    this.syncBriefSelectionState(def.requiredSelections);
    this.briefOverlay.classList.add('visible');
    this.hudBar.classList.remove('visible');
    this.deskHint.classList.remove('visible');
  }

  private toggleArgument(argId: string, maxRequired: number, el: HTMLButtonElement): void {
    sound.play('click');
    if (this.selectedArgs.has(argId)) {
      this.selectedArgs.delete(argId);
      el.classList.remove('selected');
      const check = el.querySelector('.arg-check');
      if (check) check.textContent = '';
    } else {
      if (this.selectedArgs.size >= maxRequired) {
        // Deselect the oldest selected card so mobile/desktop users can swap effortlessly
        const firstId = this.selectedArgs.values().next().value as string | undefined;
        if (firstId) {
          this.selectedArgs.delete(firstId);
          const oldEl = this.argumentGrid.querySelector(`[data-arg-id="${firstId}"]`);
          if (oldEl) {
            oldEl.classList.remove('selected');
            const oldCheck = oldEl.querySelector('.arg-check');
            if (oldCheck) oldCheck.textContent = '';
          }
        }
      }
      this.selectedArgs.add(argId);
      el.classList.add('selected');
      const check = el.querySelector('.arg-check');
      if (check) check.textContent = '✓';
    }
    this.syncBriefSelectionState(maxRequired);
  }

  private syncBriefSelectionState(required: number): void {
    const count = this.selectedArgs.size;
    this.briefSlotCounter.textContent = `${count} / ${required} Selected`;
    this.btnArgue.disabled = count !== required;
  }

  private submitBrief(): void {
    if (!this.activeCaseId) return;
    const def = LEGAL_CASES[this.activeCaseId];
    const chosen = def.arguments.filter((a) => this.selectedArgs.has(a.id));
    const decisiveChosen = chosen.filter((a) => a.isDecisive);
    const weakChosen = chosen.filter((a) => !a.isDecisive);

    this.briefOverlay.classList.remove('visible');
    sound.play('gavel');

    if (def.isFinale) {
      this.resolveBrownArgument(decisiveChosen.length, weakChosen);
      return;
    }

    if (weakChosen.length === 0 && decisiveChosen.length === def.requiredSelections) {
      sound.play('stamp');
      setTimeout(() => sound.play('link'), 180);
      const points = 250;
      this.callbacks.onCaseWon(def.id, points);
      this.showRulingModal({
        victory: true,
        badge: `Precedent Established • ${def.year}`,
        heading: `${def.fullName} — Victory!`,
        voteText: `+${def.justiceWeight} Justice${def.justiceWeight > 1 ? 's' : ''} Added to Precedent Chain`,
        committed: computePrecedentJusticeBonus(this.callbacks.getWonPrecedents()),
        projected: computeProjectedUnanimity(this.callbacks.getWonPrecedents()),
        body: def.victorySummary,
        bullets: [
          `<strong>Legal Rule Forged:</strong> ${def.precedentRule}`,
          `<strong>Strategic Impact:</strong> ${def.historicalImpact}`,
        ],
        actions: [
          {
            label: 'Return to Desk',
            primary: true,
            onClick: () => this.closeRuling(),
          },
        ],
      });
    } else {
      sound.play('objection');
      this.callbacks.onAttemptPenalty(40);
      this.showRulingModal({
        victory: false,
        badge: 'Judicial Objection',
        heading: `The Court Skeptically Questions Your ${def.shortName} Brief`,
        voteText: 'Brief Needs Revision',
        committed: computePrecedentJusticeBonus(this.callbacks.getWonPrecedents()),
        projected: computeProjectedUnanimity(this.callbacks.getWonPrecedents()),
        body:
          'Several Justices pushed back during oral argument. Review the objections below and strengthen your constitutional brief:',
        bullets: weakChosen.map(
          (w) => `<strong>${w.title}:</strong> ${w.objectionNote}`,
        ),
        actions: [
          {
            label: 'Return to Desk',
            primary: false,
            onClick: () => this.closeRuling(),
          },
          {
            label: 'Revise Brief',
            primary: true,
            onClick: () => {
              this.rulingOverlay.classList.remove('visible');
              this.openCase(def.id);
            },
          },
        ],
      });
    }
  }

  private resolveBrownArgument(
    decisiveCount: number,
    weakChosen: Array<{ title: string; objectionNote: string }>,
  ): void {
    const won = this.callbacks.getWonPrecedents();
    const precedentBonus = computePrecedentJusticeBonus(won);
    const missingGrads = GRADUATE_CASE_IDS.filter((id) => !won.includes(id));

    // Perfect Brown brief (3/3 decisive) contributes 4 Justices; partial brief contributes 1 per decisive card
    const briefJustices = decisiveCount === 3 ? 4 : decisiveCount;
    const totalJustices = Math.min(9, briefJustices + precedentBonus);

    if (totalJustices === 9) {
      sound.play('stamp');
      setTimeout(() => sound.play('victory'), 220);
      const points = 600;
      this.callbacks.onBrownResolved(9, points, true);
      this.showRulingModal({
        victory: true,
        badge: 'Historic Unanimous Ruling • May 17, 1954',
        heading: 'Brown v. Board of Education — 9–0 Unanimous!',
        voteText: '9–0 Unanimous Supreme Court Ruling',
        committed: 9,
        projected: 9,
        body: LEGAL_CASES.brown.victorySummary,
        bullets: [
          '<strong>Missouri ex rel. Gaines (1938):</strong> Established states cannot outsource Fourteenth Amendment equality across state lines.',
          '<strong>Sweatt v. Painter (1950):</strong> Proved intangible factors—prestige, faculty, and alumni networks—make separate schools inherently unequal.',
          '<strong>McLaurin v. Oklahoma (1950):</strong> Established that state-enforced isolation inside a school causes academic and constitutional harm.',
          '<strong>Brown v. Board (1954):</strong> Bridged Kenneth & Mamie Clark’s Doll Test psychological evidence with the Fourteenth Amendment to overturn Plessy in public schools.',
        ],
        actions: [
          {
            label: 'Inspect Completed Desk',
            primary: false,
            onClick: () => this.closeRuling(),
          },
          {
            label: 'Play Again',
            primary: true,
            onClick: () => {
              this.closeAllModals();
              this.callbacks.onResetCampaign();
            },
          },
        ],
      });
      return;
    }

    // Fractured or Failed Ruling!
    sound.play('objection');
    this.callbacks.onBrownResolved(totalJustices, 0, false);

    const bullets: string[] = [];
    for (const gid of missingGrads) {
      const g = LEGAL_CASES[gid];
      bullets.push(
        `<strong>Missing Link — ${g.fullName} (-${g.justiceWeight} Justice${g.justiceWeight > 1 ? 's' : ''}):</strong> Without this precedent, skeptical Justices questioned whether ${g.precedentRule.toLowerCase()}`,
      );
    }
    for (const w of weakChosen) {
      bullets.push(`<strong>Weak Brief Argument (${w.title}):</strong> ${w.objectionNote}`);
    }

    const isMajority = totalJustices >= 5;
    const headline = isMajority
      ? `Fractured ${totalJustices}–${9 - totalJustices} Ruling — Unanimity Lost`
      : `Failed ${totalJustices}–${9 - totalJustices} Vote — Plessy Survives`;

    const summary = isMajority
      ? `You won a narrow ${totalJustices}–${9 - totalJustices} majority, but Chief Justice Warren warned that a split Court on K-12 desegregation would invite massive defiance. Backtrack to build the full graduate-school precedent chain for a unanimous 9–0 decision!`
      : `Jumping to K-12 without the full appellate foundation left the Court unconvinced (${totalJustices}–${9 - totalJustices}). Backtrack to the desk to win the missing graduate-school precedents first.`;

    this.showRulingModal({
      victory: false,
      badge: isMajority ? 'Fractured Opinion' : 'Appeal Rejected',
      heading: headline,
      voteText: `${totalJustices}–${9 - totalJustices} Supreme Court Vote (9–0 Needed)`,
      committed: totalJustices,
      projected: totalJustices,
      body: summary,
      bullets,
      actions: [
        {
          label: 'Restart Campaign',
          primary: false,
          onClick: () => {
            this.closeAllModals();
            this.callbacks.onResetCampaign();
          },
        },
        {
          label: 'Backtrack & Strengthen Chain',
          primary: true,
          onClick: () => this.closeRuling(),
        },
      ],
    });
  }

  private showRulingModal(opts: {
    victory: boolean;
    badge: string;
    heading: string;
    voteText: string;
    committed: number;
    projected: number;
    body: string;
    bullets: string[];
    actions: Array<{ label: string; primary: boolean; onClick: () => void }>;
  }): void {
    this.rulingBadge.textContent = opts.badge;
    this.rulingBadge.className = `ruling-badge ${opts.victory ? 'victory' : 'fractured'}`;
    this.rulingHeading.textContent = opts.heading;
    this.rulingVoteBar.style.display = 'flex';
    this.rulingVoteText.textContent = opts.voteText;
    this.renderJusticePips(this.rulingPips, opts.committed, opts.projected);
    this.rulingBody.textContent = opts.body;

    this.rulingList.innerHTML = '';
    for (const html of opts.bullets) {
      const li = document.createElement('li');
      li.innerHTML = html;
      this.rulingList.appendChild(li);
    }

    this.rulingActions.innerHTML = '';
    for (const act of opts.actions) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = act.primary ? 'brass-btn' : 'secondary-btn';
      btn.textContent = act.label;
      btn.addEventListener('click', () => {
        sound.play('click');
        act.onClick();
      });
      this.rulingActions.appendChild(btn);
    }

    this.rulingOverlay.classList.add('visible');
    this.hudBar.classList.remove('visible');
    this.deskHint.classList.remove('visible');
  }

  closeBrief(): void {
    this.activeCaseId = null;
    this.briefOverlay.classList.remove('visible');
    this.callbacks.onBriefClosed();
    this.hudBar.classList.add('visible');
    this.deskHint.classList.add('visible');
  }

  closeRuling(): void {
    this.activeCaseId = null;
    this.rulingOverlay.classList.remove('visible');
    this.callbacks.onBriefClosed();
    this.hudBar.classList.add('visible');
    this.deskHint.classList.add('visible');
  }

  closeAllModals(): void {
    this.activeCaseId = null;
    this.briefOverlay.classList.remove('visible');
    this.rulingOverlay.classList.remove('visible');
  }
}

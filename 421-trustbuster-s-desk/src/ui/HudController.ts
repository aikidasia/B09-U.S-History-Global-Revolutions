import { CaseDefinition, EvidenceNode, GameStateSnapshot } from '../types';

export interface HudCallbacks {
  onStartGame: () => void;
  onDismissTutorial: () => void;
  onSelectPriceOption: (optionId: string) => void;
  onPublishClick: () => void;
  onLibelChoice: (choiceId: string) => void;
  onLibelTimeout: () => void;
  onPressCleared: () => void;
  onPressTimeout: () => void;
  onGearClick: () => void;
  onNextCase: () => void;
  onRetry: () => void;
  onToggleMute: () => boolean;
}

export class HudController {
  private callbacks: HudCallbacks;

  private titleOverlay = document.getElementById('title-overlay')!;
  private hudTop = document.getElementById('hud-top')!;
  private deskPanel = document.getElementById('desk-panel')!;
  private tutorialModal = document.getElementById('tutorial-modal')!;
  private libelModal = document.getElementById('libel-modal')!;
  private pressModal = document.getElementById('press-modal')!;
  private newspaperModal = document.getElementById('newspaper-modal')!;
  private gameoverModal = document.getElementById('gameover-modal')!;
  private newsTicker = document.getElementById('news-ticker')!;

  private hudCaseNum = document.getElementById('hud-case-num')!;
  private hudCaseName = document.getElementById('hud-case-name')!;
  private hudSharePct = document.getElementById('hud-share-pct')!;
  private hudShareSub = document.getElementById('hud-share-sub')!;
  private meterNeedle = document.getElementById('meter-needle')!;
  private hudCredSeals = document.getElementById('hud-cred-seals')!;
  private hudScore = document.getElementById('hud-score')!;
  private btnMute = document.getElementById('btn-mute')!;

  private tabDossier = document.getElementById('tab-dossier')!;
  private tabPrices = document.getElementById('tab-prices')!;
  private panelDossierView = document.getElementById('panel-dossier-view')!;
  private panelPricesView = document.getElementById('panel-prices-view')!;

  private dossierTag = document.getElementById('dossier-tag')!;
  private dossierTitle = document.getElementById('dossier-title')!;
  private dossierRole = document.getElementById('dossier-role')!;
  private dossierNote = document.getElementById('dossier-note')!;
  private dossierClue = document.getElementById('dossier-clue')!;
  private chkLinks = document.getElementById('chk-links')!;
  private chkPrice = document.getElementById('chk-price')!;
  private chkShare = document.getElementById('chk-share')!;

  private priceGoodName = document.getElementById('price-good-name')!;
  private priceCompVal = document.getElementById('price-comp-val')!;
  private priceMonoVal = document.getElementById('price-mono-val')!;
  private priceCompBar = document.getElementById('price-comp-bar')!;
  private priceMonoBar = document.getElementById('price-mono-bar')!;
  private priceQuestion = document.getElementById('price-question')!;
  private priceOptions = document.getElementById('price-options')!;
  private priceCertifiedBanner = document.getElementById('price-certified-banner')!;
  private btnPublish = document.getElementById('btn-publish') as HTMLButtonElement;

  private libelTitle = document.getElementById('libel-title')!;
  private libelClaim = document.getElementById('libel-claim')!;
  private libelChoices = document.getElementById('libel-choices')!;
  private libelTimerFill = document.getElementById('libel-timer-fill')!;

  private pressGrid = document.getElementById('press-grid')!;
  private pressTimerFill = document.getElementById('press-timer-fill')!;

  private paperHeadline = document.getElementById('paper-headline')!;
  private paperAct = document.getElementById('paper-act')!;
  private paperSummary = document.getElementById('paper-summary')!;
  private btnNextCase = document.getElementById('btn-next-case')!;

  private tickerTimer = 0;
  private activeTimerKind: 'none' | 'libel' | 'press' = 'none';
  private timerRemaining = 0;
  private timerDuration = 1;
  private jammedGears = new Set<number>();

  constructor(callbacks: HudCallbacks) {
    this.callbacks = callbacks;
    this.bindEvents();
  }

  private bindEvents(): void {
    const triggerStart = () => {
      if (!this.titleOverlay.classList.contains('hidden')) {
        this.callbacks.onStartGame();
      }
    };
    document.getElementById('btn-start')?.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerStart();
    });
    this.titleOverlay.addEventListener('click', triggerStart);
    window.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && !this.titleOverlay.classList.contains('hidden')) {
        e.preventDefault();
        triggerStart();
      }
    });

    document.getElementById('btn-tutorial-ok')?.addEventListener('click', () => {
      this.tutorialModal.classList.add('hidden');
      this.callbacks.onDismissTutorial();
    });

    document.getElementById('btn-help')?.addEventListener('click', () => {
      this.tutorialModal.classList.remove('hidden');
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.callbacks.onToggleMute();
      this.btnMute.textContent = muted ? 'MUTE' : 'SFX';
    });

    this.tabDossier.addEventListener('click', () => this.switchTab('dossier'));
    this.tabPrices.addEventListener('click', () => this.switchTab('prices'));

    this.btnPublish.addEventListener('click', () => {
      if (!this.btnPublish.disabled) {
        this.callbacks.onPublishClick();
      }
    });

    this.btnNextCase.addEventListener('click', () => {
      this.newspaperModal.classList.add('hidden');
      this.callbacks.onNextCase();
    });

    document.getElementById('btn-retry')?.addEventListener('click', () => {
      this.gameoverModal.classList.add('hidden');
      this.callbacks.onRetry();
    });
  }

  switchTab(tab: 'dossier' | 'prices'): void {
    const isDossier = tab === 'dossier';
    this.tabDossier.classList.toggle('active', isDossier);
    this.tabPrices.classList.toggle('active', !isDossier);
    this.panelDossierView.classList.toggle('hidden', !isDossier);
    this.panelPricesView.classList.toggle('hidden', isDossier);
  }

  showTitle(): void {
    this.titleOverlay.classList.remove('hidden');
    this.hudTop.classList.add('hidden');
    this.deskPanel.classList.add('hidden');
    this.hideAllModals();
  }

  showGameplay(showBriefing: boolean): void {
    this.titleOverlay.classList.add('hidden');
    this.hudTop.classList.remove('hidden');
    this.deskPanel.classList.remove('hidden');
    this.hideAllModals();
    if (showBriefing) {
      this.tutorialModal.classList.remove('hidden');
    }
  }

  hideAllModals(): void {
    this.tutorialModal.classList.add('hidden');
    this.libelModal.classList.add('hidden');
    this.pressModal.classList.add('hidden');
    this.newspaperModal.classList.add('hidden');
    this.gameoverModal.classList.add('hidden');
    this.activeTimerKind = 'none';
  }

  renderCase(caseDef: CaseDefinition, state: GameStateSnapshot): void {
    this.hudCaseNum.textContent = `CASE ${caseDef.index + 1} / 3`;
    this.hudCaseName.textContent = caseDef.shortTitle;
    this.switchTab('dossier');

    // Render Price Audit panel
    const pa = caseDef.priceAudit;
    this.priceGoodName.textContent = pa.goodName;
    this.priceCompVal.textContent = pa.competitivePriceLabel;
    this.priceMonoVal.textContent = pa.monopolyPriceLabel;
    this.priceCompBar.style.width = `${pa.competitiveBarPct}%`;
    this.priceMonoBar.style.width = `${pa.monopolyBarPct}%`;
    this.priceQuestion.textContent = pa.question;

    this.priceOptions.innerHTML = '';
    for (const opt of pa.options) {
      const btn = document.createElement('button');
      btn.className = 'audit-opt-btn';
      btn.textContent = opt.label;
      btn.dataset.optId = opt.id;
      btn.addEventListener('click', () => this.callbacks.onSelectPriceOption(opt.id));
      this.priceOptions.appendChild(btn);
    }

    this.updateState(caseDef, state);
  }

  updateState(caseDef: CaseDefinition, state: GameStateSnapshot): void {
    // Brass Market-Share Meter needle (-82deg at 0%, +82deg at 100%)
    const clampedPct = Math.max(0, Math.min(100, state.marketSharePct));
    const angle = -82 + (clampedPct / 100) * 164;
    this.meterNeedle.setAttribute('transform', `rotate(${angle.toFixed(1)} 40 40)`);
    this.hudSharePct.textContent = `${clampedPct}%`;
    const isMonopoly = clampedPct >= caseDef.monopolyThresholdPct;
    this.hudSharePct.classList.toggle('monopoly', isMonopoly);
    this.hudShareSub.textContent = isMonopoly ? 'MONOPOLY PROVEN!' : `SHARE (${caseDef.monopolyThresholdPct}% LIMIT)`;

    // Credibility seals
    const dots = this.hudCredSeals.querySelectorAll('.seal-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('lost', idx >= state.lives);
    });

    this.hudScore.textContent = String(state.score);

    // Checklist statuses
    this.chkLinks.textContent = `${state.linkedIds.length} / ${state.requiredLinkCount}`;
    this.chkLinks.classList.toggle('done', state.linkedIds.length >= state.requiredLinkCount);

    this.chkPrice.textContent = state.priceAuditCertified ? 'CERTIFIED' : 'PENDING';
    this.chkPrice.classList.toggle('done', state.priceAuditCertified);

    this.chkShare.textContent = `${clampedPct}% / ${caseDef.monopolyThresholdPct}%`;
    this.chkShare.classList.toggle('done', isMonopoly);

    // Price Audit certified banner
    this.priceCertifiedBanner.classList.toggle('hidden', !state.priceAuditCertified);
    const optButtons = this.priceOptions.querySelectorAll<HTMLButtonElement>('.audit-opt-btn');
    optButtons.forEach((btn) => {
      btn.disabled = state.priceAuditCertified;
      if (state.priceAuditCertified) {
        const opt = caseDef.priceAudit.options.find((o) => o.id === btn.dataset.optId);
        if (opt?.correct) btn.classList.add('selected');
      }
    });

    // Publish Exposé button
    this.btnPublish.disabled = !state.canPublish;
    this.btnPublish.classList.toggle('ready', state.canPublish);
    if (state.canPublish) {
      this.btnPublish.textContent = '★ PUBLISH EXPOSÉ ★';
    } else if (state.linkedIds.length >= state.requiredLinkCount && !state.priceAuditCertified) {
      this.btnPublish.textContent = 'CERTIFY PRICE AUDIT TAB';
    } else {
      this.btnPublish.textContent = 'COMPLETE AUDIT TO PUBLISH';
    }
  }

  showNodeDossier(node: EvidenceNode, isLinked: boolean): void {
    this.dossierTag.className = 'dossier-tag';
    if (isLinked) {
      this.dossierTag.classList.add('linked');
      this.dossierTag.textContent = `LINKED • ${node.linkBadge}`;
    } else if (node.kind === 'decoy') {
      this.dossierTag.classList.add('decoy');
      this.dossierTag.textContent = 'VERIFY CAREFULLY';
    } else if (node.kind === 'parent') {
      this.dossierTag.textContent = 'PARENT TRUST TARGET';
    } else {
      this.dossierTag.textContent = 'UNAUDITED LEAD';
    }

    this.dossierTitle.textContent = node.name;
    this.dossierRole.textContent = node.role;
    this.dossierNote.textContent = node.ledgerExcerpt;
    this.dossierClue.textContent = node.ownershipClue;
  }

  showTicker(message: string, tone: 'info' | 'success' | 'error' = 'info'): void {
    this.newsTicker.textContent = message;
    this.newsTicker.className = `visible ${tone}`;
    this.tickerTimer = 3.8;
  }

  openLibelModal(caseDef: CaseDefinition): void {
    const libel = caseDef.libel;
    this.libelTitle.textContent = libel.title;
    this.libelClaim.textContent = libel.claim;
    this.libelChoices.innerHTML = '';

    for (const choice of libel.choices) {
      const btn = document.createElement('button');
      btn.className = 'libel-btn';
      btn.textContent = choice.label;
      btn.addEventListener('click', () => {
        this.libelModal.classList.add('hidden');
        this.activeTimerKind = 'none';
        this.callbacks.onLibelChoice(choice.id);
      });
      this.libelChoices.appendChild(btn);
    }

    this.activeTimerKind = 'libel';
    this.timerDuration = libel.timeLimitSec;
    this.timerRemaining = libel.timeLimitSec;
    this.libelTimerFill.style.width = '100%';
    this.libelModal.classList.remove('hidden');
  }

  openPressSabotageModal(timeLimitSec: number): void {
    this.pressGrid.innerHTML = '';
    this.jammedGears = new Set([0, 1, 2, 3]);
    const labels = ['INK ROLLER A', 'FEED GEAR B', 'TYPE DRUM C', 'FOLDING GEAR D'];

    labels.forEach((label, idx) => {
      const slot = document.createElement('button');
      slot.className = 'gear-slot jammed';
      slot.type = 'button';
      slot.innerHTML = `
        <img class="gear-img" src="assets/sprites/brass_gear.png" alt="${label}">
        <span class="gear-label">JAMMED — TAP TO CLEAR</span>
      `;
      slot.addEventListener('click', () => {
        if (!this.jammedGears.has(idx)) return;
        this.jammedGears.delete(idx);
        slot.classList.remove('jammed');
        slot.classList.add('cleared');
        const lbl = slot.querySelector('.gear-label');
        if (lbl) lbl.textContent = '✓ ROLLER CLEAR';
        this.callbacks.onGearClick();

        if (this.jammedGears.size === 0) {
          this.activeTimerKind = 'none';
          this.pressModal.classList.add('hidden');
          this.callbacks.onPressCleared();
        }
      });
      this.pressGrid.appendChild(slot);
    });

    this.activeTimerKind = 'press';
    this.timerDuration = timeLimitSec;
    this.timerRemaining = timeLimitSec;
    this.pressTimerFill.style.width = '100%';
    this.pressModal.classList.remove('hidden');
  }

  closeActiveObstacle(): void {
    this.activeTimerKind = 'none';
    this.libelModal.classList.add('hidden');
    this.pressModal.classList.add('hidden');
  }

  showNewspaperVictory(caseDef: CaseDefinition, isFinalCase: boolean, totalScore: number): void {
    this.paperHeadline.textContent = caseDef.headline;
    this.paperAct.textContent = caseDef.unlockedAct;
    this.paperSummary.textContent = isFinalCase
      ? `${caseDef.newspaperSummary} Final Muckraker Edition Score: ${totalScore} pts.`
      : caseDef.newspaperSummary;
    this.btnNextCase.textContent = isFinalCase ? 'PLAY AGAIN (NEW EDITION)' : 'OPEN NEXT CASE FILE';
    this.newspaperModal.classList.remove('hidden');
  }

  showGameOver(score: number): void {
    this.hideAllModals();
    const desc = document.getElementById('gameover-desc');
    if (desc) {
      desc.textContent = `False accusations and unanswered corporate challenges cost your press its credibility (Score: ${score}). Re-open the ledgers and expose the trust!`;
    }
    this.gameoverModal.classList.remove('hidden');
  }

  stepTimers(dt: number): void {
    if (this.tickerTimer > 0) {
      this.tickerTimer -= dt;
      if (this.tickerTimer <= 0) {
        this.newsTicker.classList.remove('visible');
      }
    }

    if (this.activeTimerKind !== 'none') {
      this.timerRemaining = Math.max(0, this.timerRemaining - dt);
      const pct = (this.timerRemaining / Math.max(0.01, this.timerDuration)) * 100;
      if (this.activeTimerKind === 'libel') {
        this.libelTimerFill.style.width = `${pct.toFixed(1)}%`;
        if (this.timerRemaining <= 0) {
          this.activeTimerKind = 'none';
          this.libelModal.classList.add('hidden');
          this.callbacks.onLibelTimeout();
        }
      } else if (this.activeTimerKind === 'press') {
        this.pressTimerFill.style.width = `${pct.toFixed(1)}%`;
        if (this.timerRemaining <= 0) {
          this.activeTimerKind = 'none';
          this.pressModal.classList.add('hidden');
          this.callbacks.onPressTimeout();
        }
      }
    }
  }
}

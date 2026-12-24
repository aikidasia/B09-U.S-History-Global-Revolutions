import { ActiveTask, CivicCase, FoodCase, ForestryCase, GameSnapshot } from '../types';

export interface HudCallbacks {
  onStart: () => void;
  onRestart: () => void;
  onToggleMute: () => boolean;
  onInteractClick: () => void;
  onModalChoice: (taskUid: string, choice: string) => void;
  onModalClose: () => void;
}

export class HudOverlay {
  private cb: HudCallbacks;

  private titleOverlay: HTMLElement;
  private btnStart: HTMLButtonElement;
  private controlsCopy: HTMLElement;

  private hudTop: HTMLElement;
  private hudBottom: HTMLElement;
  private valHealth: HTMLElement;
  private valForestry: HTMLElement;
  private valCivic: HTMLElement;
  private valTrust: HTMLElement;
  private barHealth: HTMLElement;
  private barForestry: HTMLElement;
  private barCivic: HTMLElement;
  private barTrust: HTMLElement;
  private valStamps: HTMLElement;
  private valScore: HTMLElement;
  private btnMute: HTMLButtonElement;

  private toastBanner: HTMLElement;
  private interactPrompt: HTMLButtonElement;

  private policyModal: HTMLElement;
  private modalDistrict: HTMLElement;
  private modalTitle: HTMLElement;
  private modalEvidence: HTMLElement;
  private modalActions: HTMLElement;
  private modalClose: HTMLButtonElement;
  private inkStampFx: HTMLElement;

  private endOverlay: HTMLElement;
  private endKicker: HTMLElement;
  private endTitle: HTMLElement;
  private endSummary: HTMLElement;
  private endStats: HTMLElement;
  private btnRestart: HTMLButtonElement;

  private toastTimer: number | null = null;
  private stampTimer: number | null = null;
  private modalLocked = false;
  private activeTaskUid: string | null = null;

  constructor(cb: HudCallbacks) {
    this.cb = cb;

    this.titleOverlay = this.el('title-overlay');
    this.btnStart = this.el('btn-start') as HTMLButtonElement;
    this.controlsCopy = this.el('controls-copy');

    this.hudTop = this.el('hud-top');
    this.hudBottom = this.el('hud-bottom');
    this.valHealth = this.el('val-health');
    this.valForestry = this.el('val-forestry');
    this.valCivic = this.el('val-civic');
    this.valTrust = this.el('val-trust');
    this.barHealth = this.el('bar-health');
    this.barForestry = this.el('bar-forestry');
    this.barCivic = this.el('bar-civic');
    this.barTrust = this.el('bar-trust');
    this.valStamps = this.el('val-stamps');
    this.valScore = this.el('val-score');
    this.btnMute = this.el('btn-mute') as HTMLButtonElement;

    this.toastBanner = this.el('toast-banner');
    this.interactPrompt = this.el('interact-prompt') as HTMLButtonElement;

    this.policyModal = this.el('policy-modal');
    this.modalDistrict = this.el('modal-district');
    this.modalTitle = this.el('modal-title');
    this.modalEvidence = this.el('modal-evidence');
    this.modalActions = this.el('modal-actions');
    this.modalClose = this.el('modal-close') as HTMLButtonElement;
    this.inkStampFx = this.el('ink-stamp-fx');

    this.endOverlay = this.el('end-overlay');
    this.endKicker = this.el('end-kicker');
    this.endTitle = this.el('end-title');
    this.endSummary = this.el('end-summary');
    this.endStats = this.el('end-stats');
    this.btnRestart = this.el('btn-restart') as HTMLButtonElement;

    this.updateDeviceCopy();
    this.bindEvents();
  }

  private el(id: string): HTMLElement {
    const node = document.getElementById(id);
    if (!node) throw new Error(`Missing DOM element #${id}`);
    return node;
  }

  private updateDeviceCopy(): void {
    const isCoarse = window.matchMedia?.('(pointer: coarse)')?.matches;
    if (isCoarse) {
      this.controlsCopy.innerHTML =
        '<strong>Controls:</strong> <strong>Tap ground</strong> to patrol trails and <strong>tap glowing markers</strong> (or the bottom prompt) to inspect. Complete <strong>10 reforms</strong> before Public Trust collapses!';
    }
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      if (this.btnStart.disabled) return;
      this.cb.onStart();
    });

    this.btnRestart.addEventListener('click', () => {
      this.cb.onRestart();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.cb.onToggleMute();
      this.btnMute.textContent = muted ? 'MUTE' : 'SFX';
    });

    this.interactPrompt.addEventListener('click', () => {
      this.cb.onInteractClick();
    });

    this.modalClose.addEventListener('click', () => {
      if (this.modalLocked) return;
      this.hideModal();
      this.cb.onModalClose();
    });
  }

  public setReady(ready: boolean): void {
    this.btnStart.disabled = !ready;
    this.btnStart.textContent = ready ? 'START PATROL' : 'LOADING PATROL...';
  }

  public syncMuteLabel(muted: boolean): void {
    this.btnMute.textContent = muted ? 'MUTE' : 'SFX';
  }

  public renderState(snap: GameSnapshot): void {
    if (snap.screen === 'title') {
      this.titleOverlay.classList.remove('hidden');
      this.hudTop.classList.add('hidden');
      this.hudBottom.classList.add('hidden');
      this.endOverlay.classList.add('hidden');
      this.hideModal();
      return;
    }

    this.titleOverlay.classList.add('hidden');

    if (snap.screen === 'gameover') {
      this.hudTop.classList.remove('hidden');
      this.hudBottom.classList.add('hidden');
      this.hideModal();
      this.showEndScreen(snap);
      return;
    }

    // Playing
    this.endOverlay.classList.add('hidden');
    this.hudTop.classList.remove('hidden');
    this.hudBottom.classList.remove('hidden');

    this.setMeter(this.barHealth, this.valHealth, snap.metrics.health);
    this.setMeter(this.barForestry, this.valForestry, snap.metrics.forestry);
    this.setMeter(this.barCivic, this.valCivic, snap.metrics.civic);
    this.setMeter(this.barTrust, this.valTrust, snap.metrics.trust);

    this.valStamps.textContent = `Reforms: ${snap.reformsCompleted} / ${snap.reformsTarget}`;
    this.valScore.textContent = `Score: ${snap.score}`;
  }

  private setMeter(bar: HTMLElement, label: HTMLElement, value: number): void {
    const pct = Math.max(0, Math.min(100, Math.round(value)));
    bar.style.width = `${pct}%`;
    label.textContent = `${pct}%`;
    if (pct <= 30) {
      bar.classList.add('fill-danger');
    } else {
      bar.classList.remove('fill-danger');
    }
  }

  public setInteractPrompt(text: string | null): void {
    if (!text) {
      this.interactPrompt.classList.add('hidden');
    } else {
      this.interactPrompt.textContent = text;
      this.interactPrompt.classList.remove('hidden');
    }
  }

  public showToast(message: string, isAlert = false, durationMs = 3400): void {
    this.toastBanner.textContent = message;
    this.toastBanner.classList.toggle('alert', isAlert);
    this.toastBanner.classList.add('visible');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.classList.remove('visible');
      this.toastTimer = null;
    }, durationMs);
  }

  public openTaskModal(task: ActiveTask): void {
    this.activeTaskUid = task.uid;
    this.modalLocked = false;
    this.inkStampFx.classList.remove('show', 'stamp-red');
    this.modalActions.innerHTML = '';

    if (task.kind === 'food') {
      const c = task.caseData as FoodCase;
      this.modalDistrict.textContent = '1906 PURE FOOD & DRUG INSPECTION';
      this.modalTitle.textContent = c.productName;
      this.modalEvidence.innerHTML = `
        <div class="evidence-row"><span class="evidence-label">Producer:</span> ${c.producer}</div>
        <div class="evidence-row"><span class="evidence-label">Package Label Claims:</span> ${c.labelClaim}</div>
        <div class="evidence-row"><span class="evidence-label">Chemist Lab Analysis:</span> ${c.labResult}</div>
      `;
      this.addChoiceButton('STAMP APPROVED', 'approve', 'btn-green');
      this.addChoiceButton('STAMP CONDEMNED', 'condemn', 'btn-red');
    } else if (task.kind === 'forestry') {
      const c = task.caseData as ForestryCase;
      this.modalDistrict.textContent = 'U.S. FORESTRY & PARK SURVEY';
      this.modalTitle.textContent = c.parcelName;
      this.modalEvidence.innerHTML = `
        <div class="evidence-row"><span class="evidence-label">Terrain Survey:</span> ${c.terrain}</div>
        <div class="evidence-row"><span class="evidence-label">Watershed Report:</span> ${c.hydrology}</div>
      `;
      this.addChoiceButton('PROTECTED WATERSHED', 'watershed', 'btn-green');
      this.addChoiceButton('MANAGED TIMBER', 'timber', 'btn-ochre');
    } else {
      const c = task.caseData as CivicCase;
      this.modalDistrict.textContent = 'TOWN HALL DIRECT-DEMOCRACY CHARTER';
      this.modalTitle.textContent = c.charterName;
      this.modalEvidence.innerHTML = `
        <div class="evidence-row"><span class="evidence-label">Citizen Petition:</span> ${c.scenario}</div>
        <div class="evidence-row"><span class="evidence-label">Action Required:</span> Certify the proper Progressive Era reform mechanism.</div>
      `;
      this.addChoiceButton('INITIATIVE', 'initiative', 'btn-blue');
      this.addChoiceButton('REFERENDUM', 'referendum', 'btn-green');
      this.addChoiceButton('RECALL', 'recall', 'btn-red');
    }

    this.policyModal.classList.remove('hidden');
  }

  private addChoiceButton(label: string, value: string, cls: string): void {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `stamp-btn ${cls}`;
    btn.textContent = label;
    btn.addEventListener('click', () => {
      if (this.modalLocked || !this.activeTaskUid) return;
      this.modalLocked = true;
      this.cb.onModalChoice(this.activeTaskUid, value);
    });
    this.modalActions.appendChild(btn);
  }

  public showStampAndClose(stampText: string, isRed: boolean, onDone: () => void): void {
    this.inkStampFx.textContent = stampText;
    this.inkStampFx.classList.toggle('stamp-red', isRed);
    this.inkStampFx.classList.add('show');

    if (this.stampTimer !== null) window.clearTimeout(this.stampTimer);
    this.stampTimer = window.setTimeout(() => {
      this.hideModal();
      this.stampTimer = null;
      onDone();
    }, 620);
  }

  public hideModal(): void {
    this.policyModal.classList.add('hidden');
    this.inkStampFx.classList.remove('show', 'stamp-red');
    this.modalLocked = false;
    this.activeTaskUid = null;
  }

  public isModalOpen(): boolean {
    return !this.policyModal.classList.contains('hidden');
  }

  private showEndScreen(snap: GameSnapshot): void {
    if (snap.victory) {
      this.endKicker.textContent = 'NATIONAL REFORM SERVICE • COMMENDATION';
      this.endTitle.textContent = 'PROGRESSIVE TRIUMPH!';
      this.endSummary.textContent =
        'Your vigilant inspections, watershed preservation, and direct-democracy charters curbed industrial trusts and safeguarded the valley.';
    } else {
      this.endKicker.textContent = 'THE VALLEY GAZETTE • SPECIAL EDITION';
      this.endTitle.textContent = 'ELECTORAL RECALL!';
      this.endSummary.textContent = snap.endReason || 'Public outcry overwhelmed the reform office.';
    }

    this.endStats.innerHTML = `
      <div class="stat-chip">Final Score: ${snap.score}</div>
      <div class="stat-chip">Reforms Enacted: ${snap.reformsCompleted} / ${snap.reformsTarget}</div>
      <div class="stat-chip">Public Health: ${Math.round(snap.metrics.health)}%</div>
      <div class="stat-chip">Forestry &amp; Parks: ${Math.round(snap.metrics.forestry)}%</div>
      <div class="stat-chip">Civic Reform: ${Math.round(snap.metrics.civic)}%</div>
      <div class="stat-chip">Accuracy: ${snap.correctDecisions} right / ${snap.mistakes} missed</div>
    `;

    this.endOverlay.classList.remove('hidden');
  }
}

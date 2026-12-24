import type { GameSimulation } from '../state/simulation';
import type { SoundManager } from '../audio/soundManager';
import type { GameStateSnapshot, Province } from '../types';

export class BroadsheetUI {
  private sim: GameSimulation;
  private sound: SoundManager;

  private topHud = document.getElementById('top-hud')!;
  private bottomBar = document.getElementById('bottom-bar')!;
  private provinceCard = document.getElementById('province-card')!;
  private dispatchToast = document.getElementById('dispatch-toast')!;
  private toastTitle = document.getElementById('toast-title')!;
  private toastBody = document.getElementById('toast-body')!;
  private tooltip = document.getElementById('map-tooltip')!;

  private titleModal = document.getElementById('title-modal')!;
  private eventModal = document.getElementById('event-modal')!;
  private helpModal = document.getElementById('help-modal')!;
  private summaryModal = document.getElementById('summary-modal')!;

  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnEndTurn = document.getElementById('btn-end-turn') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnHelpHud = document.getElementById('btn-help-hud') as HTMLButtonElement;
  private btnCloseHelp = document.getElementById('btn-close-help') as HTMLButtonElement;
  private btnPlayAgain = document.getElementById('btn-play-again') as HTMLButtonElement;

  private hudDate = document.getElementById('hud-date')!;
  private hudTurn = document.getElementById('hud-turn')!;
  private valTax = document.getElementById('val-tax')!;
  private barTax = document.getElementById('bar-tax')!;
  private valLit = document.getElementById('val-lit')!;
  private barLit = document.getElementById('bar-lit')!;
  private valUnity = document.getElementById('val-unity')!;
  private barUnity = document.getElementById('bar-unity')!;
  private valEnth = document.getElementById('val-enth')!;
  private barEnth = document.getElementById('bar-enth')!;
  private valFrag = document.getElementById('val-frag')!;
  private barFrag = document.getElementById('bar-frag')!;
  private valTreasury = document.getElementById('val-treasury')!;
  private valAp = document.getElementById('val-ap')!;

  private showEditorialPicker = false;
  private lastSelectedId: string | null = null;

  constructor(sim: GameSimulation, sound: SoundManager) {
    this.sim = sim;
    this.sound = sound;
    this.bindControls();
    this.sim.on('stateChanged', (snap) => this.render(snap));
    this.render(this.sim.getSnapshot());
  }

  private bindControls(): void {
    this.btnStart.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sim.startGame();
    });

    this.btnEndTurn.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.showEditorialPicker = false;
      this.sim.endTurn();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.sound.toggleMute();
      this.btnMute.textContent = muted ? 'Muted' : 'Audio';
    });

    this.btnHelpHud.addEventListener('click', () => {
      this.sound.play('click');
      this.helpModal.classList.remove('hidden');
    });

    this.btnCloseHelp.addEventListener('click', () => {
      this.sound.play('click');
      this.helpModal.classList.add('hidden');
    });

    this.btnPlayAgain.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.showEditorialPicker = false;
      this.sim.reset(true);
    });

    // Keyboard shortcuts (Space/Enter on title, E for End Quarter, Escape to close help)
    window.addEventListener('keydown', (e) => {
      const snap = this.sim.getSnapshot();
      if (snap.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this.sound.unlockAndStartBgm();
        this.sim.startGame();
      } else if (e.key === 'Escape' && !this.helpModal.classList.contains('hidden')) {
        this.helpModal.classList.add('hidden');
      } else if (snap.screen === 'playing' && !snap.activeEvent && e.key.toLowerCase() === 'e') {
        this.showEditorialPicker = false;
        this.sim.endTurn();
      }
    });
  }

  public showHoverTooltip(prov: Province | null, clientX: number, clientY: number): void {
    const isCoarse = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;
    if (isCoarse || !prov || this.sim.getSnapshot().screen !== 'playing') {
      this.tooltip.classList.add('hidden');
      return;
    }
    const statusLabel =
      prov.status === 'loyal'
        ? 'Constitutional'
        : prov.status === 'contested'
          ? 'Contested'
          : 'Warlord-Splintered';
    const tags: string[] = [];
    if (prov.hasPress) tags.push('Student Press');
    if (prov.hasUniversity) tags.push('University Steps');
    if (prov.safePassageTurns > 0) tags.push(`Safe Passage (${prov.safePassageTurns}T)`);

    this.tooltip.innerHTML = `<strong>${prov.name}</strong> • ${statusLabel}<br/>Tax Base: ¥${prov.taxYield}${
      tags.length ? `<br/>${tags.join(' · ')}` : ''
    }`;
    this.tooltip.classList.remove('hidden');

    const pad = 14;
    const rect = this.tooltip.getBoundingClientRect();
    let x = clientX + pad;
    let y = clientY + pad;
    if (x + rect.width > window.innerWidth - 10) x = clientX - rect.width - pad;
    if (y + rect.height > window.innerHeight - 10) y = clientY - rect.height - pad;
    this.tooltip.style.left = `${Math.max(8, x)}px`;
    this.tooltip.style.top = `${Math.max(8, y)}px`;
  }

  public render(snap: GameStateSnapshot): void {
    if (snap.selectedProvinceId !== this.lastSelectedId) {
      this.showEditorialPicker = false;
      this.lastSelectedId = snap.selectedProvinceId;
    }

    this.btnMute.textContent = this.sound.isMuted() ? 'Muted' : 'Audio';

    // Screen visibility
    const isPlaying = snap.screen === 'playing';
    this.titleModal.classList.toggle('hidden', snap.screen !== 'title');
    this.topHud.classList.toggle('hidden', snap.screen === 'title');
    this.bottomBar.classList.toggle('hidden', snap.screen === 'title');

    // Update National Meters
    this.hudDate.textContent = snap.dateLabel;
    this.hudTurn.textContent = `Term ${Math.min(snap.turnIndex + 1, snap.totalTurns)} / ${snap.totalTurns}`;
    this.valTax.textContent = String(snap.taxAuthority);
    this.barTax.style.width = `${snap.taxAuthority}%`;
    this.valLit.textContent = String(snap.literacy);
    this.barLit.style.width = `${snap.literacy}%`;
    this.valUnity.textContent = String(snap.unity);
    this.barUnity.style.width = `${snap.unity}%`;
    this.valEnth.textContent = String(snap.enthusiasm);
    this.barEnth.style.width = `${snap.enthusiasm}%`;
    this.valFrag.textContent = `${snap.fragmentation}%`;
    this.barFrag.style.width = `${snap.fragmentation}%`;
    this.valTreasury.textContent = `¥${snap.treasury}`;
    this.valAp.textContent = `${snap.actionPoints}/${snap.maxActionPoints}`;
    this.btnEndTurn.disabled = !isPlaying || Boolean(snap.activeEvent);

    // Dispatch toast
    if (isPlaying && snap.lastDispatch) {
      this.dispatchToast.classList.remove('hidden');
      this.dispatchToast.classList.toggle('alert', snap.lastDispatch.isAlert);
      this.toastTitle.textContent = snap.lastDispatch.title;
      this.toastBody.textContent = snap.lastDispatch.body;
    } else {
      this.dispatchToast.classList.add('hidden');
    }

    // Province Ledger Card
    if (isPlaying && snap.selectedProvinceId) {
      const prov = snap.provinces.find((p) => p.id === snap.selectedProvinceId);
      if (prov) {
        this.provinceCard.classList.remove('hidden');
        this.renderProvinceCard(snap, prov);
      } else {
        this.provinceCard.classList.add('hidden');
      }
    } else {
      this.provinceCard.classList.add('hidden');
    }

    // Event Broadsheet Modal
    if (isPlaying && snap.activeEvent) {
      this.renderEventModal(snap);
      this.eventModal.classList.remove('hidden');
    } else {
      this.eventModal.classList.add('hidden');
    }

    // End-of-Era Summary Modal
    if (snap.screen === 'gameover') {
      this.renderSummaryModal(snap);
      this.summaryModal.classList.remove('hidden');
    } else {
      this.summaryModal.classList.add('hidden');
    }
  }

  private renderProvinceCard(snap: GameStateSnapshot, prov: Province): void {
    const statusText =
      prov.status === 'loyal'
        ? 'Constitutional'
        : prov.status === 'contested'
          ? 'Contested'
          : 'Warlord-Splintered';
    const statusClass =
      prov.status === 'loyal'
        ? 'status-loyal'
        : prov.status === 'contested'
          ? 'status-contested'
          : 'status-warlord';

    const chips: string[] = [`<span class="feature-chip">Tax Base: ¥${prov.taxYield}</span>`];
    if (prov.hasPress) chips.push('<span class="feature-chip press">Student Press</span>');
    if (prov.hasUniversity) chips.push('<span class="feature-chip uni">University Steps</span>');
    if (prov.safePassageTurns > 0) {
      chips.push(`<span class="feature-chip permit">Safe Passage (${prov.safePassageTurns}T)</span>`);
    }

    const noAp = snap.actionPoints <= 0 || Boolean(snap.activeEvent);
    const connectedRails = this.sim.getConnectedRails(prov.id);
    const unbuiltRails = connectedRails.filter((r) => !r.built);

    const railButtonsHtml = unbuiltRails
      .map((r) => {
        const otherId = r.from === prov.id ? r.to : r.from;
        const otherName = snap.provinces.find((p) => p.id === otherId)?.name ?? otherId;
        const disabled = noAp || snap.treasury < r.cost;
        return `
          <button class="action-btn" data-action="rail" data-rail-id="${r.id}" ${disabled ? 'disabled' : ''}>
            <div class="action-top">
              <span>Build Rail → ${otherName.replace(' (Wuchang)', '').replace(' (Canton)', '')}</span>
              <span class="action-cost">1 AP · ¥${r.cost}</span>
            </div>
            <div class="action-desc">${r.name}: +6 Tax Auth, +5 Unity, +2 Literacy &amp; rail tolls.</div>
          </button>
        `;
      })
      .join('');

    const canPublish = !noAp && snap.treasury >= 20;
    const canPermit = !noAp && snap.treasury >= 15 && snap.taxAuthority > 5;
    const canDebate = !noAp && prov.hasUniversity && snap.treasury >= 10;
    const canAssembly = !noAp && prov.status !== 'loyal' && snap.treasury >= 35;

    const editorialHtml = this.showEditorialPicker
      ? `
        <div class="editorial-box">
          <div class="editorial-title">Editorial Stance for ${prov.name} (1 AP · ¥20)</div>
          <button class="action-btn" data-action="publish-bold" ${canPublish ? '' : 'disabled'}>
            <div class="action-top">
              <span>Bold Critique</span>
              <span class="action-cost">+9 Lit · +8 Enth</span>
            </div>
            <div class="action-desc">High impact, but risks warlord press raid if unprotected.</div>
          </button>
          <button class="action-btn" data-action="publish-moderate" ${canPublish ? '' : 'disabled'}>
            <div class="action-top">
              <span>Editorial Compromise</span>
              <span class="action-cost">+5 Lit · +4 Unity</span>
            </div>
            <div class="action-desc">Measured reform essays—safe from raids, builds steady press hub.</div>
          </button>
        </div>
      `
      : `
        <button class="action-btn" data-action="open-editorial" ${canPublish ? '' : 'disabled'}>
          <div class="action-top">
            <span>Publish Vernacular Journal</span>
            <span class="action-cost">1 AP · ¥20</span>
          </div>
          <div class="action-desc">Print baihua reform editions (choose Bold Critique or Editorial Compromise).</div>
        </button>
      `;

    this.provinceCard.innerHTML = `
      <div class="card-header">
        <div>
          <div class="prov-title">${prov.name}</div>
          <div class="prov-region">${prov.region}</div>
        </div>
        <div style="display:flex; align-items:center; gap:6px;">
          <span class="status-badge ${statusClass}">${statusText}</span>
          <button class="btn btn-icon" data-action="close-card" type="button" style="min-height:28px; padding:2px 8px;" title="Close">×</button>
        </div>
      </div>

      <div class="prov-badges">${chips.join('')}</div>
      <div class="prov-flavor">${prov.flavor}</div>

      <div class="section-label">Civic &amp; Press Actions</div>
      <div class="action-list">
        ${editorialHtml}

        ${
          prov.hasUniversity
            ? `
          <button class="action-btn" data-action="debate" ${canDebate ? '' : 'disabled'}>
            <div class="action-top">
              <span>Host Open-Air Public Debate</span>
              <span class="action-cost">1 AP · ¥10</span>
            </div>
            <div class="action-desc">Rally students on university steps: +10 Enthusiasm, +7 Unity, +4 Literacy.</div>
          </button>
        `
            : ''
        }

        <button class="action-btn" data-action="permit" ${canPermit ? '' : 'disabled'}>
          <div class="action-top">
            <span>Trade Tax Share for Safe Passage</span>
            <span class="action-cost">1 AP · -5 Tax · ¥15</span>
          </div>
          <div class="action-desc">Governor permit shields presses &amp; rails here from raids for 3 turns (+3 Unity).</div>
        </button>

        ${
          prov.status !== 'loyal'
            ? `
          <button class="action-btn" data-action="assembly" ${canAssembly ? '' : 'disabled'}>
            <div class="action-top">
              <span>Convene Provincial Assembly</span>
              <span class="action-cost">1 AP · ¥35</span>
            </div>
            <div class="action-desc">Shift ${prov.status === 'warlord' ? 'Warlord → Contested' : 'Contested → Constitutional'} (+6 Unity, +4 Tax).</div>
          </button>
        `
            : ''
        }
      </div>

      ${
        unbuiltRails.length > 0
          ? `<div class="section-label">Provincial Rail Corridors</div><div class="action-list">${railButtonsHtml}</div>`
          : `<div class="section-label">Provincial Rail Corridors</div><div class="action-desc">All rail corridors connected to ${prov.name} are complete!</div>`
      }
    `;

    // Wire button clicks
    this.provinceCard.querySelectorAll<HTMLButtonElement>('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        if (action === 'close-card') {
          this.sim.selectProvince(null);
        } else if (action === 'open-editorial') {
          this.sound.play('click');
          this.showEditorialPicker = true;
          this.renderProvinceCard(this.sim.getSnapshot(), prov);
        } else if (action === 'publish-bold') {
          this.showEditorialPicker = false;
          this.sim.publishJournal(prov.id, 'bold');
        } else if (action === 'publish-moderate') {
          this.showEditorialPicker = false;
          this.sim.publishJournal(prov.id, 'moderate');
        } else if (action === 'permit') {
          this.sim.negotiateSafePassage(prov.id);
        } else if (action === 'debate') {
          this.sim.hostPublicDebate(prov.id);
        } else if (action === 'assembly') {
          this.sim.conveneAssembly(prov.id);
        } else if (action === 'rail' && btn.dataset.railId) {
          this.sim.buildRail(btn.dataset.railId);
        }
      });
    });
  }

  private renderEventModal(snap: GameStateSnapshot): void {
    const ev = snap.activeEvent;
    if (!ev) return;

    document.getElementById('event-kicker')!.textContent = ev.kicker;
    document.getElementById('event-title')!.textContent = ev.title;
    document.getElementById('event-date')!.textContent = ev.dateLabel || snap.dateLabel;
    document.getElementById('event-body')!.textContent = ev.body;

    const choicesEl = document.getElementById('event-choices')!;
    choicesEl.innerHTML = '';
    ev.choices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.innerHTML = `<span class="choice-label">${choice.label}</span><span class="choice-effects">${choice.effectsText}</span>`;
      btn.addEventListener('click', () => {
        this.sim.resolveEventChoice(idx);
      });
      choicesEl.appendChild(btn);
    });
  }

  private renderSummaryModal(snap: GameStateSnapshot): void {
    const kicker = document.getElementById('summary-kicker')!;
    const title = document.getElementById('summary-title')!;
    const sub = document.getElementById('summary-sub')!;
    const body = document.getElementById('summary-body')!;
    const stats = document.getElementById('summary-stats')!;

    if (snap.outcome === 'victory') {
      kicker.textContent = 'HISTORICAL VICTORY • 1920 Q1';
      title.textContent = 'A Modern Republic Awakens';
      sub.textContent = 'Ink, Steel, and Constitutional Unity Prevail';
      body.textContent =
        'From the 1911 Xinhai Revolution to the 1919 May Fourth Movement, your rail corridors, vernacular baihua presses, and open-air university debates forged an enduring civic consciousness across China.';
    } else if (snap.outcome === 'defeat_tax') {
      kicker.textContent = `FISCAL COLLAPSE • ${snap.dateLabel}`;
      title.textContent = 'The Central Treasury Falls Silent';
      sub.textContent = 'Central Tax Authority Dropped to Zero';
      body.textContent =
        'Without central tax authority, provincial railways fell into arrears and regional military governors divided customs revenues among rival cliques.';
    } else if (snap.outcome === 'defeat_warlord') {
      kicker.textContent = `FRAGMENTATION • ${snap.dateLabel}`;
      title.textContent = 'Splintered by Regional Warlords';
      sub.textContent = 'Warlord Fragmentation Reached 100%';
      body.textContent =
        'Unchecked military cliques seized rail corridors and shuttered student presses across the provinces, fracturing the constitutional Republic.';
    } else {
      kicker.textContent = 'ERA ASSESSMENT • 1920 Q1';
      title.textContent = 'An Unfinished Republic';
      sub.textContent = 'Constitutional or Literacy Goals Unmet';
      body.textContent =
        'The Republic survived to 1920, yet Constitutional Unity or Vernacular Literacy remained below 60. Expand rail links and vernacular presses earlier to rally the provinces!';
    }

    stats.innerHTML = `
      <div class="summary-stat"><span>Constitutional Unity</span><strong>${snap.unity} / 60</strong></div>
      <div class="summary-stat"><span>Baihua Literacy</span><strong>${snap.literacy} / 60</strong></div>
      <div class="summary-stat"><span>Central Tax Authority</span><strong>${snap.taxAuthority}</strong></div>
      <div class="summary-stat"><span>May Fourth Enthusiasm</span><strong>${snap.enthusiasm}</strong></div>
      <div class="summary-stat"><span>Rail Corridors Built</span><strong>${snap.railsBuilt} / ${snap.rails.length}</strong></div>
      <div class="summary-stat"><span>Republic Score</span><strong>${snap.score}</strong></div>
    `;
  }
}

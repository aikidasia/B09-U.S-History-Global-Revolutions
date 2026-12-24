import type { ConfederationSim } from '../game/simulation';
import { estimateBillSupport, NATIONAL_BILLS } from '../game/data';
import { gameAudio } from '../game/audio';
import type { BillId, GameState, StateData, TacticalActionId } from '../types';

export class HudController {
  private root: HTMLElement;
  private sim: ConfederationSim;
  private dossierOpen = false;

  constructor(root: HTMLElement, sim: ConfederationSim) {
    this.root = root;
    this.sim = sim;

    this.sim.events.on('stateChanged', (state) => {
      if (state.screen === 'gameover') {
        this.dossierOpen = true;
      }
      this.render(state);
    });

    this.render(this.sim.state);
  }

  public toggleDossier(force?: boolean): void {
    this.dossierOpen = typeof force === 'boolean' ? force : !this.dossierOpen;
    gameAudio.playSfx('paper');
    this.render(this.sim.state);
  }

  private render(state: GameState): void {
    if (state.screen === 'title') {
      this.root.innerHTML = this.renderTitleScreen();
      this.bindTitleEvents();
      return;
    }

    const leftStates = state.states.slice(0, 7);
    const rightStates = state.states.slice(7, 13);
    const selectedState =
      state.states.find((s) => s.id === state.selectedStateId) ?? state.states[0];
    const hasActiveTariff = state.states.some((s) => s.tariffRival !== null);
    const muted = gameAudio.isMuted();

    this.root.innerHTML = `
      <!-- Top Ledger HUD -->
      <header class="top-hud interactive">
        <div class="hud-group">
          <div class="hud-date">
            <span class="quarter">${state.quarterLabel}</span>
            <span class="sub">Confederation Congress</span>
          </div>
          <div class="hud-stat">
            <span class="label">War Debt</span>
            <span class="val debt">$${state.warDebt.toFixed(1)}M</span>
          </div>
          <div class="hud-stat">
            <span class="label">Treasury Specie</span>
            <span class="val gold">$${state.treasury.toFixed(1)}M</span>
          </div>
          <div class="meter-box">
            <div class="meter-header">
              <span>Frontier Unrest</span>
              <span>${state.frontierUnrest}%</span>
            </div>
            <div class="meter-track">
              <div class="meter-fill unrest" style="width:${state.frontierUnrest}%"></div>
            </div>
          </div>
          <div class="meter-box">
            <div class="meter-header">
              <span>Gridlock Warning</span>
              <span>${state.gridlock}%</span>
            </div>
            <div class="meter-track">
              <div class="meter-fill gridlock" style="width:${state.gridlock}%"></div>
            </div>
          </div>
        </div>
        <div class="hud-controls">
          <button class="dossier-btn" id="btn-open-dossier" title="View Need for Constitutional Reform Dossier">
            <span>Reform Dossier</span>
            <span class="dossier-badge">${state.dossier.length}</span>
          </button>
          <button class="icon-btn" id="btn-mute" title="Toggle Chamber Music & SFX">${muted ? '🔇 Muted' : '🔊 Audio'}</button>
        </div>
      </header>

      <!-- Middle Area: 13 State Seal Cards flanking the live animated Phaser Desk -->
      <main class="workspace-middle">
        <section class="states-column interactive" aria-label="Northern and Mid-Atlantic States">
          ${leftStates.map((s) => this.renderStateCard(s, s.id === state.selectedStateId)).join('')}
        </section>

        <section class="center-stage">
          <div class="dispatch-banner interactive">
            <div class="dispatch-title">${state.activeEvent.title}</div>
            <div class="dispatch-body">${state.activeEvent.description}</div>
          </div>
          <div class="outcome-toast interactive">${state.lastOutcomeBanner}</div>
        </section>

        <section class="states-column interactive" aria-label="Southern States">
          ${rightStates.map((s) => this.renderStateCard(s, s.id === state.selectedStateId)).join('')}
        </section>
      </main>

      <!-- Bottom Congress Command Desk -->
      <footer class="bottom-desk interactive">
        <!-- Zone 1: Voluntary Requisition & Creditors -->
        <div class="desk-section">
          <div class="section-hdr">
            <span>Treasury (Zero Tax Power)</span>
            <span>Target: ${selectedState.id}</span>
          </div>
          <div class="btn-grid-2">
            <button class="cmd-btn primary" id="btn-requisition" ${state.requisitionSentThisQuarter ? 'disabled' : ''}>
              <span class="btn-title">${state.requisitionSentThisQuarter ? 'Requisition Sent' : 'Send Requisition'}</span>
              <span class="btn-sub">Ask 13 states for funds</span>
            </button>
            <button class="cmd-btn gold-btn" id="btn-pay-debt" ${state.treasury < 1.0 || state.warDebt <= 0 ? 'disabled' : ''}>
              <span class="btn-title">Pay War Debt</span>
              <span class="btn-sub">Up to $6M Specie</span>
            </button>
          </div>
          <button class="cmd-btn end-qtr" id="btn-next-quarter">
            <span class="btn-title">${state.quarterIndex >= 9 ? 'Conclude 1787 Congress →' : 'End Quarter & Advance →'}</span>
            <span class="btn-sub">Accrue interest & next dispatch</span>
          </button>
        </div>

        <!-- Zone 2: 9-of-13 Supermajority Bills -->
        <div class="desk-section">
          <div class="section-hdr">
            <span>9-of-13 National Bills</span>
            <span>${state.billVotedThisQuarter ? 'Voted' : '1 Vote / Qtr'}</span>
          </div>
          <div class="btn-grid-2">
            ${NATIONAL_BILLS.map((bill) => {
              const est = estimateBillSupport(state.states, bill.id);
              const estColor = est >= 9 ? '#2c6236' : '#8f2424';
              return `
                <button class="cmd-btn" data-bill="${bill.id}" ${state.billVotedThisQuarter ? 'disabled' : ''} title="${bill.summary}">
                  <span class="btn-title">${bill.shortTitle}</span>
                  <span class="btn-sub" style="color:${estColor};font-weight:700;">Est. ${est}/13 Aye</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Zone 3: Clerk's Tactical Actions -->
        <div class="desk-section">
          <div class="section-hdr">
            <span>Clerk Actions (${selectedState.name})</span>
            <span>AP: ${state.actionsLeft}</span>
          </div>
          <div class="btn-grid-3">
            <button class="cmd-btn" data-action="moral_appeal" ${state.actionsLeft <= 0 ? 'disabled' : ''} title="Boost selected state compliance (+18%)">
              <span class="btn-title">Moral Appeal</span>
              <span class="btn-sub">${selectedState.id} +18% Comp.</span>
            </button>
            <button class="cmd-btn" data-action="public_shaming" ${state.actionsLeft <= 0 ? 'disabled' : ''} title="Force partial Specie next requisition, but lowers compliance">
              <span class="btn-title">Public Shame</span>
              <span class="btn-sub">Force ${selectedState.id} Pay</span>
            </button>
            <button class="cmd-btn" data-action="compromise_summit" ${state.actionsLeft <= 0 ? 'disabled' : ''} title="Mediate active interstate border tariff dispute">
              <span class="btn-title">Tariff Summit</span>
              <span class="btn-sub">${hasActiveTariff ? 'Ease Tariff War' : 'Boost Goodwill'}</span>
            </button>
            <button class="cmd-btn" data-action="debt_moratorium" ${state.actionsLeft <= 0 ? 'disabled' : ''} title="Pause War Debt interest & calm frontier unrest (-14), +8 Gridlock">
              <span class="btn-title">Moratorium</span>
              <span class="btn-sub">-14 Unrest, +8 Grid</span>
            </button>
            <button class="cmd-btn" data-action="emergency_militia" ${state.actionsLeft <= 0 ? 'disabled' : ''} title="Request voluntary state militias to quell Shays' Rebellion unrest">
              <span class="btn-title">Militia Req.</span>
              <span class="btn-sub">Quell Unrest</span>
            </button>
            <button class="cmd-btn" data-action="stall_adjourn" ${state.actionsLeft <= 0 ? 'disabled' : ''} title="Gain +1 Action next quarter, +7 Gridlock">
              <span class="btn-title">Stall Debate</span>
              <span class="btn-sub">+1 AP Next Qtr</span>
            </button>
          </div>
        </div>
      </footer>

      ${this.dossierOpen || state.screen === 'gameover' ? this.renderDossierModal(state) : ''}
    `;

    this.bindPlayingEvents();
  }

  private renderStateCard(s: StateData, selected: boolean): string {
    const compColor = s.compliance >= 62 ? '#2c6236' : s.compliance >= 38 ? '#b8761d' : '#9b2222';

    const tags: string[] = [];
    if (s.lastVote === 'aye') tags.push(`<span class="tag-pill tag-aye">AYE</span>`);
    if (s.lastVote === 'nay') tags.push(`<span class="tag-pill tag-nay">NAY</span>`);
    if (s.lastContribution === 'specie') tags.push(`<span class="tag-pill tag-specie">SPECIE</span>`);
    if (s.lastContribution === 'paper') tags.push(`<span class="tag-pill tag-paper">SCRIP</span>`);
    if (s.lastContribution === 'refused') tags.push(`<span class="tag-pill tag-refused">IGNORED</span>`);

    const tariffBadge = s.tariffRival
      ? `<span class="tag-pill tag-tariff" title="Tariff dispute with ${s.tariffRival}">⚔ ${s.tariffRival}</span>`
      : '';

    return `
      <div class="state-card ${selected ? 'selected' : ''}" data-state="${s.id}" role="button" tabindex="0">
        <div class="state-seal" style="background:${s.sealColor}">${s.id}</div>
        <div class="state-info">
          <div class="state-top-row">
            <span class="state-name">${s.name}</span>
            <div class="state-tags">${tags.join('')}</div>
          </div>
          <div class="state-meta-row">
            <span style="display:flex;align-items:center;gap:4px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
              ${tariffBadge}
              <span>${s.currencyName}</span>
            </span>
            <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
              <span>${s.compliance}%</span>
              <div class="compliance-bar">
                <div class="compliance-fill" style="width:${s.compliance}%;background:${compColor}"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderTitleScreen(): string {
    return `
      <div class="overlay-backdrop" id="title-overlay">
        <div class="title-card">
          <img class="title-seal-img" src="assets/sprites/wax_seal.png" alt="Confederation Wax Seal" />
          <div class="title-eyebrow">New York City · 1785 — 1787</div>
          <h1 class="title-main">Confederation Gridlock</h1>
          <p class="title-desc">
            You are President of the Confederation Congress—a weary clerk juggling 13 rival state currency chests under the Articles of Confederation.
          </p>
          <div class="title-rules">
            <div class="rule-pill">
              <strong>Zero Taxing Power</strong>
              <span>Send voluntary requisitions. States may pay gold, worthless paper, or ignore you.</span>
            </div>
            <div class="rule-pill">
              <strong>9-of-13 Supermajority</strong>
              <span>Every national bill requires 9 state votes—or triggers legislative Gridlock.</span>
            </div>
            <div class="rule-pill">
              <strong>Shays’ Rebellion</strong>
              <span>Unpaid war debt & tariff wars spark frontier unrest with no standing army.</span>
            </div>
          </div>
          <button class="start-cta" id="btn-start-game">Convene Congress</button>
        </div>
      </div>
    `;
  }

  private renderDossierModal(state: GameState): string {
    const isGameOver = state.screen === 'gameover';
    const entriesHtml =
      state.dossier.length === 0
        ? `<div class="dossier-entry">
             <div class="dossier-entry-title">No Structural Failures Logged Yet</div>
             <div class="dossier-entry-detail">As states ignore requisitions, block 9-of-13 bills, or wage interstate tariff wars, each structural flaw of the Articles of Confederation will be recorded here.</div>
           </div>`
        : state.dossier
            .map(
              (entry) => `
          <div class="dossier-entry">
            <div class="dossier-entry-head">
              <span class="dossier-entry-title">${entry.title}</span>
              <span class="dossier-entry-qtr">${entry.quarterLabel}</span>
            </div>
            <div class="dossier-entry-detail">${entry.detail}</div>
            <div class="dossier-entry-1787">${entry.philadelphiaLink}</div>
          </div>
        `
            )
            .join('');

    return `
      <div class="overlay-backdrop" id="dossier-backdrop">
        <div class="dossier-modal">
          <div class="dossier-header">
            <div>
              <h2>${isGameOver ? '1787 Philadelphia Reform Dossier' : 'Need for Constitutional Reform Dossier'}</h2>
              <p>${
                isGameOver
                  ? state.endingReason
                  : 'Structural weaknesses of the Articles of Confederation logged during your tenure.'
              }</p>
            </div>
            ${
              isGameOver
                ? ''
                : `<button class="icon-btn" id="btn-close-dossier">✕ Close</button>`
            }
          </div>

          <div class="dossier-body">
            <div class="summary-grid">
              <div class="summary-cell">
                <div class="s-lbl">Reached</div>
                <div class="s-val">${state.quarterLabel}</div>
              </div>
              <div class="summary-cell">
                <div class="s-lbl">Bills Passed / Failed</div>
                <div class="s-val">${state.billsPassed} / ${state.billsFailed}</div>
              </div>
              <div class="summary-cell">
                <div class="s-lbl">Ignored Requisitions</div>
                <div class="s-val">${state.requisitionsIgnored}</div>
              </div>
              <div class="summary-cell">
                <div class="s-lbl">Failures Logged</div>
                <div class="s-val">${state.dossier.length}</div>
              </div>
            </div>

            ${entriesHtml}
          </div>

          <div class="dossier-footer">
            <span style="font-size:12px;color:var(--ink-muted);">
              Historical Note: These exact weaknesses led 55 delegates to draft the U.S. Constitution in Philadelphia (May 1787).
            </span>
            ${
              isGameOver
                ? `<button class="start-cta" id="btn-restart" style="padding:8px 20px;font-size:15px;min-height:40px;">Convene Again</button>`
                : `<button class="dossier-btn" id="btn-close-dossier-foot">Return to Congress</button>`
            }
          </div>
        </div>
      </div>
    `;
  }

  private bindTitleEvents(): void {
    const startBtn = this.root.querySelector('#btn-start-game');
    startBtn?.addEventListener('click', () => {
      this.sim.startNewGame();
    });
  }

  private bindPlayingEvents(): void {
    this.root.querySelectorAll<HTMLElement>('.state-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.dataset.state as StateData['id'] | undefined;
        if (id) this.sim.selectState(id);
      });
    });

    this.root.querySelector('#btn-requisition')?.addEventListener('click', () => {
      this.sim.sendRequisition();
    });

    this.root.querySelector('#btn-pay-debt')?.addEventListener('click', () => {
      this.sim.payWarDebt();
    });

    this.root.querySelector('#btn-next-quarter')?.addEventListener('click', () => {
      this.sim.advanceQuarter();
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-bill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const billId = btn.dataset.bill as BillId | undefined;
        if (billId) this.sim.proposeBill(billId);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const actionId = btn.dataset.action as TacticalActionId | undefined;
        if (actionId) this.sim.performAction(actionId);
      });
    });

    this.root.querySelector('#btn-open-dossier')?.addEventListener('click', () => {
      this.toggleDossier(true);
    });

    this.root.querySelector('#btn-close-dossier')?.addEventListener('click', () => {
      this.toggleDossier(false);
    });

    this.root.querySelector('#btn-close-dossier-foot')?.addEventListener('click', () => {
      this.toggleDossier(false);
    });

    this.root.querySelector('#btn-restart')?.addEventListener('click', () => {
      this.dossierOpen = false;
      this.sim.startNewGame();
    });

    this.root.querySelector('#btn-mute')?.addEventListener('click', () => {
      gameAudio.toggleMute();
      this.render(this.sim.state);
    });
  }
}

import { POWER_META } from '../data/conventionData';
import { ConstitutionSim } from '../sim/constitutionSim';
import { SoundController } from '../audio/soundController';
import { ModalType, PowerKey, PowerOwner, SeparationChecks } from '../types';

export class OverlayUI {
  private root: HTMLElement;
  private sim: ConstitutionSim;
  private sound: SoundController;
  public currentModal: ModalType = null;
  private sceneReady = false;

  constructor(root: HTMLElement, sim: ConstitutionSim, sound: SoundController) {
    this.root = root;
    this.sim = sim;
    this.sound = sound;
    this.render();
  }

  public setSceneReady(ready: boolean): void {
    this.sceneReady = ready;
    this.render();
  }

  public openModal(modal: ModalType): void {
    this.currentModal = modal;
    this.sim.setPaused(modal !== null);
    this.render();
  }

  public closeModal(): void {
    this.currentModal = null;
    this.sim.setPaused(false);
    this.render();
  }

  public render(): void {
    const snap = this.sim.getSnapshot();

    if (snap.screen === 'title') {
      this.renderTitleScreen();
      return;
    }

    if (snap.screen === 'gameover') {
      this.renderGameOverScreen();
      return;
    }

    const m = snap.metrics;
    const isTouch = window.matchMedia?.('(pointer: coarse)').matches;
    const recessReady = snap.recessCooldown <= 0;
    const supportClass = m.supportingStates >= 9 ? 'good' : m.supportingStates >= 6 ? 'warn' : 'danger';
    const workClass = m.workability >= 70 ? 'good' : m.workability >= 50 ? 'warn' : 'danger';
    const quorumClass = snap.lives <= 1 ? 'danger' : snap.lives <= 2 ? 'warn' : 'good';

    if (this.currentModal) {
      this.root.innerHTML = this.renderModal();
      this.bindEvents();
      return;
    }

    let html = `
      <div class="hud-top">
        <div class="hud-group">
          <div class="hud-pill" title="9+ supporting states required for ratification">
            <div>
              <span class="hud-pill-label">Ratification Tally</span>
              <span class="hud-pill-value ${supportClass}">${m.supportingStates} / 9 States</span>
            </div>
          </div>
          <div class="hud-pill" title="Structural soundness of Federalism & Separation of Powers (70%+ required)">
            <div>
              <span class="hud-pill-label">Workability</span>
              <span class="hud-pill-value ${workClass}">${m.workability}%</span>
            </div>
          </div>
          <div class="hud-pill" title="Walkouts dissolve the Union if 4+ states leave">
            <div>
              <span class="hud-pill-label">Delegations</span>
              <span class="hud-pill-value ${quorumClass}">${m.activeStates}/12 Active</span>
            </div>
          </div>
          <div class="hud-pill">
            <div>
              <span class="hud-pill-label">Summer 1787</span>
              <span class="hud-pill-value">Day ${snap.day}/${snap.maxDays}</span>
            </div>
          </div>
        </div>

        <div class="hud-group">
          <button class="hud-icon-btn" data-action="open-draft">Draft Table</button>
          <button class="hud-icon-btn" data-action="open-podium">Roll Call</button>
          <button class="hud-icon-btn" data-action="trigger-recess" ${recessReady ? '' : 'disabled'}>
            ${recessReady ? 'Call Recess' : `Recess (${Math.ceil(snap.recessCooldown)}s)`}
          </button>
          ${
            m.canRatify
              ? `<button class="hud-icon-btn ready-glow" data-action="ratify-now">Ratify Constitution</button>`
              : ''
          }
          <button class="hud-icon-btn" data-action="toggle-mute" aria-label="Toggle Audio">
            ${this.sound.isMuted() ? 'Unmute' : 'Sound On'}
          </button>
        </div>
      </div>

      <div class="hud-mid-alerts">
        ${this.renderCrisisBanner()}
        ${snap.toast ? `<div class="toast-bar">${this.escapeHtml(snap.toast)}</div>` : ''}
      </div>

      <div class="hud-bottom">
        <div class="floor-hint">
          ${
            isTouch
              ? 'Tap any State Desk, Draft Committee Table, or Speaker\'s Podium to walk and negotiate.'
              : 'Move with WASD / Arrows or click any State Desk, Draft Table, or Speaker\'s Podium. Press E nearby to interact.'
          }
        </div>
        <div class="floor-actions"></div>
      </div>
    `;

    this.root.innerHTML = html;
    this.bindEvents();
  }

  private renderTitleScreen(): void {
    this.root.innerHTML = `
      <div class="title-backdrop" data-action="start-game">
        <div class="title-plaque">
          <div class="title-kicker">Independence Hall &bull; Philadelphia, Summer 1787</div>
          <h1 class="title-heading">1787: Forge the Union</h1>
          <p class="title-subtitle">
            Behind locked doors, populous and small states are on the brink of walking out.
            Walk the assembly floor, broker the Great Compromise, balance federal and state powers, and secure 9+ states to ratify the Constitution.
          </p>
          <div class="title-pillars">
            <div class="title-pillar">
              <strong>Great Compromise</strong>
              Blend population weight (House) with equal state votes (Senate).
            </div>
            <div class="title-pillar">
              <strong>Federalism &amp; Checks</strong>
              Allocate enumerated vs. reserved powers and balance 3 branches.
            </div>
            <div class="title-pillar">
              <strong>Floor Mediation</strong>
              Call recesses, break deadlocks, and stop outside lobbyists.
            </div>
          </div>
          <button class="btn-primary" id="start-btn" data-action="start-game">Start Convention</button>
        </div>
      </div>
    `;
    this.bindEvents();
  }

  private renderGameOverScreen(): void {
    const snap = this.sim.getSnapshot();
    const won = snap.outcome === 'ratified';
    const title = won ? 'Constitution Ratified!' : 'The Union Dissolved';
    const subtitle = won
      ? `By securing ${snap.metrics.supportingStates} states behind a workable bicameral framework on Day ${snap.day}, you forged a lasting federal republic.`
      : snap.outcome === 'dissolved_walkout'
        ? 'Too many rival delegations walked out of Independence Hall, breaking quorum before 9 states could ratify.'
        : 'The sweltering summer of 1787 ended in deadlock before a workable Constitution could be ratified.';

    this.root.innerHTML = `
      <div class="title-backdrop">
        <div class="title-plaque end-plaque">
          <div class="title-kicker">${won ? 'Philadelphia Convention Triumph' : 'Convention Adjourned Without Union'}</div>
          <h1 class="title-heading">${title}</h1>
          <p class="title-subtitle">${subtitle}</p>
          <div class="end-stats">
            <div class="end-stat">
              <strong>${snap.metrics.supportingStates} / 12</strong>
              <span>States Supporting</span>
            </div>
            <div class="end-stat">
              <strong>${snap.metrics.workability}%</strong>
              <span>Workability</span>
            </div>
            <div class="end-stat">
              <strong>${snap.score}</strong>
              <span>Convention Score</span>
            </div>
          </div>
          <button class="btn-primary" data-action="restart-game">Convene Again</button>
        </div>
      </div>
    `;
    this.bindEvents();
  }

  private renderCrisisBanner(): string {
    const crisis = this.sim.activeCrisis;
    if (!crisis) return '';
    const secs = Math.max(0, Math.ceil(crisis.timeRemaining));
    if (crisis.type === 'deadlock') {
      return `
        <div class="crisis-banner">
          <div class="crisis-text">
            <strong>${this.escapeHtml(crisis.title)} (${secs}s)</strong>
            ${this.escapeHtml(crisis.description)}
          </div>
          <div class="crisis-actions">
            <button class="btn-brass btn-crimson" data-action="deadlock-leak">Leak Elite Interference</button>
            <button class="btn-brass" data-action="deadlock-trade">Trade Minor Power</button>
          </div>
        </div>
      `;
    }
    return `
      <div class="crisis-banner lobbyist">
        <div class="crisis-text">
          <strong>${this.escapeHtml(crisis.title)} (${secs}s)</strong>
          ${this.escapeHtml(crisis.description)}
        </div>
        <div class="crisis-actions">
          <button class="btn-brass btn-forest" data-action="lobbyist-bar">Bar Outside Visitors</button>
          <button class="btn-brass" data-action="lobbyist-favor">Grant Economic Favor</button>
        </div>
      </div>
    `;
  }

  private renderModal(): string {
    if (!this.currentModal) return '';
    if (this.currentModal.kind === 'draft') {
      return this.renderDraftModal(this.currentModal.tab);
    }
    if (this.currentModal.kind === 'caucus') {
      return this.renderCaucusModal(this.currentModal.stateId);
    }
    return this.renderPodiumModal();
  }

  private renderDraftModal(tab: 'representation' | 'powers' | 'separation'): string {
    const m = this.sim.getMetrics();
    let body = '';

    if (tab === 'representation') {
      const d = this.sim.draft;
      body = `
        <p style="margin:0 0 12px 0;font-size:14px;color:var(--ink-muted);">
          Populous states (VA, PA, MA, NY, NC, SC) demand population-based seats. Small states (NJ, DE, CT, MD, NH, GA) demand equal state votes. Blend both into a Bicameral Congress!
        </p>
        <div class="option-grid">
          <button class="choice-card ${d.chamberMode === 'virginia' ? 'selected' : ''}" data-chamber="virginia">
            <strong>Virginia Plan (Unicameral)</strong>
            <span>Representation strictly by population. Pleases large states; risks small-state walkouts.</span>
          </button>
          <button class="choice-card ${d.chamberMode === 'new_jersey' ? 'selected' : ''}" data-chamber="new_jersey">
            <strong>New Jersey Plan (Unicameral)</strong>
            <span>Equal vote per state. Protects small states; angers populous delegations.</span>
          </button>
          <button class="choice-card ${d.chamberMode === 'bicameral' ? 'selected' : ''}" data-chamber="bicameral">
            <strong>Bicameral Great Compromise</strong>
            <span>Two chambers: House weighted by population + Senate with equal state votes.</span>
          </button>
        </div>

        <div class="slider-row">
          <div class="slider-header">
            <strong>House of Representatives Formula</strong>
            <span>${d.housePopWeight}% Population / ${100 - d.housePopWeight}% State Quota</span>
          </div>
          <input type="range" min="0" max="100" step="5" value="${d.housePopWeight}" data-slider="house" />
        </div>

        ${
          d.chamberMode === 'bicameral'
            ? `
          <div class="slider-row">
            <div class="slider-header">
              <strong>Senate Formula</strong>
              <span>${d.senateEqualWeight}% Equal per State / ${100 - d.senateEqualWeight}% Population</span>
            </div>
            <input type="range" min="0" max="100" step="5" value="${d.senateEqualWeight}" data-slider="senate" />
          </div>
        `
            : ''
        }
      `;
    } else if (tab === 'powers') {
      const keys = Object.keys(POWER_META) as PowerKey[];
      const rows = keys
        .map((k) => {
          const meta = POWER_META[k];
          const cur = this.sim.draft.powers[k];
          return `
            <div class="power-row">
              <div class="power-info">
                <strong>${meta.label}</strong>
                <small>${meta.shortDesc}</small>
              </div>
              <div class="seg-group">
                <button class="seg-btn ${cur === 'federal' ? 'active' : ''}" data-power="${k}" data-owner="federal">Federal</button>
                <button class="seg-btn ${cur === 'shared' ? 'active' : ''}" data-power="${k}" data-owner="shared">Shared</button>
                <button class="seg-btn ${cur === 'state' ? 'active' : ''}" data-power="${k}" data-owner="state">State</button>
              </div>
            </div>
          `;
        })
        .join('');

      body = `
        <p style="margin:0 0 10px 0;font-size:14px;color:var(--ink-muted);">
          Allocate enumerated national powers vs. reserved state powers. Federalism Balance: <strong>${m.federalBalance}% Federal</strong> &bull; Workability: <strong>${m.workability}%</strong>.
        </p>
        <div class="power-list">${rows}</div>
      `;
    } else {
      const c = this.sim.draft.checks;
      body = `
        <div class="diagram-wrap">
          ${this.renderArchitectureSvg()}
        </div>
        <div class="checks-grid">
          <button class="check-toggle ${c.presidentialVeto ? 'on' : ''}" data-check="presidentialVeto">
            <span class="check-box">${c.presidentialVeto ? '✓' : ''}</span>
            <div><strong>Presidential Veto &amp; 2/3 Override</strong><br/><small>Executive checks Congress; supermajority checks Executive.</small></div>
          </button>
          <button class="check-toggle ${c.judicialReview ? 'on' : ''}" data-check="judicialReview">
            <span class="check-box">${c.judicialReview ? '✓' : ''}</span>
            <div><strong>Independent Judiciary &amp; Review</strong><br/><small>Supreme Court enforces constitutional limits across branches.</small></div>
          </button>
          <button class="check-toggle ${c.senateConfirmation ? 'on' : ''}" data-check="senateConfirmation">
            <span class="check-box">${c.senateConfirmation ? '✓' : ''}</span>
            <div><strong>Senate Advice &amp; Impeachment</strong><br/><small>Senate confirms treaties/judges and tries impeachments.</small></div>
          </button>
          <button class="check-toggle ${c.houseRevenueOrigin ? 'on' : ''}" data-check="houseRevenueOrigin">
            <span class="check-box">${c.houseRevenueOrigin ? '✓' : ''}</span>
            <div><strong>House Revenue Origination</strong><br/><small>Tax bills originate in the population-elected House.</small></div>
          </button>
        </div>
      `;
    }

    return `
      <div class="modal-overlay" data-overlay="backdrop">
        <div class="parchment-modal">
          <div class="modal-header">
            <div>
              <h2 class="modal-title">Draft Committee Workbench</h2>
              <div class="modal-subtitle">Supporting States: ${m.supportingStates}/9 &bull; Workability: ${m.workability}% (70%+ needed)</div>
            </div>
            <button class="modal-close" data-action="close-modal" aria-label="Close">✕</button>
          </div>
          <div class="modal-tabs">
            <button class="tab-btn ${tab === 'representation' ? 'active' : ''}" data-tab="representation">1. Representation</button>
            <button class="tab-btn ${tab === 'powers' ? 'active' : ''}" data-tab="powers">2. Federal vs. State Powers</button>
            <button class="tab-btn ${tab === 'separation' ? 'active' : ''}" data-tab="separation">3. Separation of Powers</button>
          </div>
          <div class="modal-body">${body}</div>
          <div class="modal-footer">
            <span style="font-size:13px;color:var(--ink-muted);">Changes update delegate approval immediately on the hall floor.</span>
            <div style="display:flex;gap:8px;">
              ${m.canRatify ? `<button class="btn-brass btn-forest" data-action="ratify-now">Call Ratification Vote</button>` : ''}
              <button class="btn-brass" data-action="close-modal">Return to Floor</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderArchitectureSvg(): string {
    const d = this.sim.draft;
    const c = d.checks;
    const activeStroke = '#24583a';
    const inactiveStroke = '#bba88a';
    const chamberLabel =
      d.chamberMode === 'bicameral'
        ? `House (${d.housePopWeight}% Pop) + Senate (${d.senateEqualWeight}% Eq)`
        : d.chamberMode === 'virginia'
          ? 'Unicameral (Virginia Pop)'
          : 'Unicameral (NJ Equal)';

    return `
      <svg viewBox="0 0 760 215" role="img" aria-label="Constitutional Separation of Powers Architecture Diagram">
        <defs>
          <marker id="arrOn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="${activeStroke}" />
          </marker>
          <marker id="arrOff" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="${inactiveStroke}" />
          </marker>
        </defs>

        <!-- Branch Boxes -->
        <rect x="20" y="24" width="215" height="82" rx="8" fill="#efe0bc" stroke="#3b2014" stroke-width="2" />
        <text x="127" y="48" text-anchor="middle" font-weight="700" font-size="15" fill="#22130c">LEGISLATIVE (Congress)</text>
        <text x="127" y="68" text-anchor="middle" font-size="11.5" fill="#4f3928">${chamberLabel}</text>
        <text x="127" y="88" text-anchor="middle" font-size="11" fill="${c.houseRevenueOrigin ? activeStroke : '#8c735b'}">${c.houseRevenueOrigin ? '✓ House Revenue Origin' : '○ Open Revenue Bills'}</text>

        <rect x="272" y="24" width="215" height="82" rx="8" fill="#efe0bc" stroke="#3b2014" stroke-width="2" />
        <text x="379" y="48" text-anchor="middle" font-weight="700" font-size="15" fill="#22130c">EXECUTIVE (President)</text>
        <text x="379" y="68" text-anchor="middle" font-size="11.5" fill="#4f3928">Enforces Laws &amp; Defense</text>
        <text x="379" y="88" text-anchor="middle" font-size="11" fill="${c.presidentialVeto ? activeStroke : '#8c735b'}">${c.presidentialVeto ? '✓ Veto &amp; 2/3 Override' : '○ No Veto Check'}</text>

        <rect x="524" y="24" width="215" height="82" rx="8" fill="#efe0bc" stroke="#3b2014" stroke-width="2" />
        <text x="631" y="48" text-anchor="middle" font-weight="700" font-size="15" fill="#22130c">JUDICIAL (Courts)</text>
        <text x="631" y="68" text-anchor="middle" font-size="11.5" fill="#4f3928">Supreme Court &amp; Tribunals</text>
        <text x="631" y="88" text-anchor="middle" font-size="11" fill="${c.judicialReview ? activeStroke : '#8c735b'}">${c.judicialReview ? '✓ Judicial Review Active' : '○ Advisory Courts Only'}</text>

        <!-- Check Arrows -->
        <line x1="236" y1="52" x2="270" y2="52" stroke="${c.senateConfirmation ? activeStroke : inactiveStroke}" stroke-width="2.5" marker-end="url(#${c.senateConfirmation ? 'arrOn' : 'arrOff'})" />
        <line x1="270" y1="78" x2="236" y2="78" stroke="${c.presidentialVeto ? activeStroke : inactiveStroke}" stroke-width="2.5" marker-end="url(#${c.presidentialVeto ? 'arrOn' : 'arrOff'})" />
        <line x1="488" y1="65" x2="522" y2="65" stroke="${c.judicialReview ? activeStroke : inactiveStroke}" stroke-width="2.5" marker-start="url(#${c.judicialReview ? 'arrOn' : 'arrOff'})" marker-end="url(#${c.judicialReview ? 'arrOn' : 'arrOff'})" />

        <!-- Federalism Foundation Bar -->
        <rect x="20" y="138" width="719" height="58" rx="8" fill="#e5d2ab" stroke="#8a622a" stroke-width="1.8" />
        <text x="380" y="160" text-anchor="middle" font-weight="700" font-size="13.5" fill="#22130c">
          FEDERALISM DIVISION: Enumerated National Powers vs. Reserved State Powers
        </text>
        <text x="380" y="182" text-anchor="middle" font-size="12" fill="#473322">
          Tax: ${d.powers.taxation.toUpperCase()} &bull; Commerce: ${d.powers.commerce.toUpperCase()} &bull; Defense: ${d.powers.defense.toUpperCase()} &bull; Courts: ${d.powers.courts.toUpperCase()} &bull; Elections: ${d.powers.elections.toUpperCase()}
        </text>
      </svg>
    `;
  }

  private renderCaucusModal(stateId: string): string {
    const st = this.sim.states.find((s) => s.id === stateId);
    if (!st) return '';
    const { reasons } = this.sim.evaluateStateTarget(st);
    const supports = !st.walkedOut && st.approval >= 62;
    const canCaucus = !st.walkedOut && st.caucusCooldown <= 0;

    return `
      <div class="modal-overlay" data-overlay="backdrop">
        <div class="parchment-modal compact">
          <div class="modal-header">
            <div>
              <h2 class="modal-title">${st.name} Delegation (${st.abbr})</h2>
              <div class="modal-subtitle">${st.bloc === 'populous' ? 'Populous State Bloc' : 'Small / Equal-State Bloc'} &bull; ${st.walkedOut ? 'WALKED OUT' : supports ? 'Supports Ratification' : 'Undecided / Opposed'}</div>
            </div>
            <button class="modal-close" data-action="close-modal" aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            <p style="margin:0 0 12px 0;font-size:14px;color:var(--ink-muted);">${st.preferences.profileNote}</p>
            <div class="caucus-stat-row">
              <div class="caucus-box">
                <strong>Approval: ${Math.round(st.approval)}%</strong>
                <div class="meter-track"><div class="meter-fill approval" style="width:${Math.round(st.approval)}%"></div></div>
                <small>Needs 62%+ to vote YES</small>
              </div>
              <div class="caucus-box">
                <strong>Tension: ${Math.round(st.tension)}%</strong>
                <div class="meter-track"><div class="meter-fill tension" style="width:${Math.round(st.tension)}%"></div></div>
                <small>Walks out at 100% tension</small>
              </div>
            </div>
            <strong style="display:block;margin-bottom:6px;font-size:14px;">Delegation Position on Current Draft:</strong>
            <ul class="reason-list">
              ${reasons.map((r) => `<li>${this.escapeHtml(r)}</li>`).join('')}
            </ul>
          </div>
          <div class="modal-footer">
            <button class="btn-brass" data-action="open-draft">Edit Draft Clauses</button>
            <button class="btn-primary" data-action="caucus-pitch" data-state="${st.id}" ${canCaucus ? '' : 'disabled'}>
              ${st.walkedOut ? 'Delegation Absent' : canCaucus ? 'Pitch Draft Notes (+7%)' : `Cooldown (${Math.ceil(st.caucusCooldown)}s)`}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  private renderPodiumModal(): string {
    const m = this.sim.getMetrics();
    const cards = this.sim.states
      .map((st) => {
        const yes = !st.walkedOut && st.approval >= 62;
        const cls = st.walkedOut ? 'walked' : yes ? 'yes' : '';
        return `
          <div class="tally-card ${cls}">
            <div class="tally-head">
              <span>${st.name}</span>
              <span class="badge ${st.bloc === 'populous' ? 'badge-pop' : 'badge-small'}">${st.bloc === 'populous' ? 'Large' : 'Small'}</span>
            </div>
            <div style="font-size:12.5px;margin-bottom:2px;">
              ${st.walkedOut ? '<strong style="color:var(--crimson);">WALKED OUT</strong>' : `Support: <strong>${Math.round(st.approval)}%</strong> ${yes ? '(YES)' : '(NO)'}`}
            </div>
            <div class="meter-track"><div class="meter-fill approval" style="width:${st.walkedOut ? 0 : Math.round(st.approval)}%"></div></div>
            <div style="font-size:11.5px;color:var(--ink-muted);">Tension: ${Math.round(st.tension)}%</div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="modal-overlay" data-overlay="backdrop">
        <div class="parchment-modal">
          <div class="modal-header">
            <div>
              <h2 class="modal-title">Speaker's Podium &mdash; State Roll-Call Tally</h2>
              <div class="modal-subtitle">${m.supportingStates} / 9 States Supporting &bull; Workability ${m.workability}% &bull; ${m.activeStates} Active Delegations</div>
            </div>
            <button class="modal-close" data-action="close-modal" aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            <div class="tally-grid">${cards}</div>
          </div>
          <div class="modal-footer">
            <button class="btn-brass" data-action="trigger-recess" ${this.sim.recessCooldown <= 0 ? '' : 'disabled'}>
              ${this.sim.recessCooldown <= 0 ? 'Gavel Temporary Recess' : `Recess (${Math.ceil(this.sim.recessCooldown)}s)`}
            </button>
            <div style="display:flex;gap:8px;">
              <button class="btn-brass" data-action="close-modal">Close</button>
              <button class="btn-primary" data-action="ratify-now" ${m.canRatify ? '' : 'disabled'}>
                ${m.canRatify ? 'Gavel Ratification Vote!' : 'Need 9 States & 70% Workability'}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private bindEvents(): void {
    this.root.querySelectorAll<HTMLElement>('[data-action]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        this.sound.unlockAndStartBgm();
        const act = el.dataset.action;

        if (act === 'start-game' || act === 'restart-game') {
          this.sound.play('gavel');
          this.currentModal = null;
          this.sim.reset(true);
          this.render();
        } else if (act === 'open-draft') {
          this.sound.play('quill');
          this.openModal({ kind: 'draft', tab: 'representation' });
        } else if (act === 'open-podium') {
          this.sound.play('gavel');
          this.openModal({ kind: 'podium' });
        } else if (act === 'close-modal') {
          this.sound.play('click');
          this.closeModal();
        } else if (act === 'toggle-mute') {
          this.sound.toggleMute();
          this.render();
        } else if (act === 'trigger-recess') {
          const res = this.sim.triggerRecess();
          if (res.ok) this.sound.play('recess_bell');
          this.render();
        } else if (act === 'ratify-now') {
          const res = this.sim.callRatificationVote();
          if (res.ok) {
            this.currentModal = null;
            this.sound.play('fanfare');
          } else {
            this.sound.play('warning');
          }
          this.render();
        } else if (act === 'caucus-pitch' && el.dataset.state) {
          const res = this.sim.caucusWithState(el.dataset.state);
          this.sound.play(res.ok ? 'quill' : 'click');
          this.render();
        } else if (act === 'deadlock-leak') {
          this.sim.resolveDeadlock('leak_press');
          this.sound.play('murmur');
          this.render();
        } else if (act === 'deadlock-trade') {
          this.sim.resolveDeadlock('trade_power');
          this.sound.play('quill');
          this.render();
        } else if (act === 'lobbyist-bar') {
          this.sim.resolveLobbyist('bar_visitors');
          this.sound.play('gavel');
          this.render();
        } else if (act === 'lobbyist-favor') {
          this.sim.resolveLobbyist('grant_favor');
          this.sound.play('quill');
          this.render();
        }
      });
    });

    // Backdrop click closes modal
    const backdrop = this.root.querySelector<HTMLElement>('[data-overlay="backdrop"]');
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        this.sound.play('click');
        this.closeModal();
      }
    });

    // Draft modal tabs
    this.root.querySelectorAll<HTMLElement>('[data-tab]').forEach((el) => {
      el.addEventListener('click', () => {
        this.sound.play('click');
        const tab = el.dataset.tab as 'representation' | 'powers' | 'separation';
        this.currentModal = { kind: 'draft', tab };
        this.render();
      });
    });

    // Chamber selection
    this.root.querySelectorAll<HTMLElement>('[data-chamber]').forEach((el) => {
      el.addEventListener('click', () => {
        this.sound.play('quill');
        this.sim.setChamberMode(el.dataset.chamber as 'virginia' | 'new_jersey' | 'bicameral');
        this.render();
      });
    });

    // Sliders
    this.root.querySelectorAll<HTMLInputElement>('[data-slider]').forEach((input) => {
      input.addEventListener('input', () => {
        const val = Number(input.value);
        if (input.dataset.slider === 'house') this.sim.setHousePopWeight(val);
        else this.sim.setSenateEqualWeight(val);
        this.render();
      });
    });

    // Power toggles
    this.root.querySelectorAll<HTMLElement>('[data-power]').forEach((el) => {
      el.addEventListener('click', () => {
        this.sound.play('quill');
        this.sim.setPowerOwner(el.dataset.power as PowerKey, el.dataset.owner as PowerOwner);
        this.render();
      });
    });

    // Separation checks
    this.root.querySelectorAll<HTMLElement>('[data-check]').forEach((el) => {
      el.addEventListener('click', () => {
        this.sound.play('click');
        this.sim.toggleCheck(el.dataset.check as keyof SeparationChecks);
        this.render();
      });
    });
  }

  private escapeHtml(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}

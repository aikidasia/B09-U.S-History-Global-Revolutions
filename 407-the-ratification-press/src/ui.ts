import { AudioManager } from '@pillowfort/web-kit/audio';
import { CONCERNS } from './data';
import { RatificationEngine } from './engine';
import { BroadsideCard, EngineState } from './types';

export class PressUI {
  private engine: RatificationEngine;
  private audio: AudioManager;
  private root: HTMLElement;
  private guideOpen = false;
  private isCoarsePointer = false;
  private draggingUid: string | null = null;
  private bgmStarted = false;

  // Cached DOM references
  private titleOverlay!: HTMLElement;
  private gameHud!: HTMLElement;
  private gameoverOverlay!: HTMLElement;
  private guideOverlay!: HTMLElement;

  private tallyCountEl!: HTMLElement;
  private stateStripEl!: HTMLElement;
  private subsEl!: HTMLElement;
  private inkPipsEl!: HTMLElement;
  private typePipsEl!: HTMLElement;
  private scoreEl!: HTMLElement;
  private muteBtn!: HTMLButtonElement;

  private stateTitleEl!: HTMLElement;
  private stateDateEl!: HTMLElement;
  private stateFlavorEl!: HTMLElement;
  private supportBarEl!: HTMLElement;
  private supportPctEl!: HTMLElement;
  private roundsEl!: HTMLElement;
  private concernLabelEl!: HTMLElement;
  private concernQuoteEl!: HTMLElement;
  private libertyBadgeEl!: HTMLElement;
  private libertyAlertEl!: HTMLElement;

  private pressBedEl!: HTMLElement;
  private pressSlotEl!: HTMLElement;
  private borBtn!: HTMLButtonElement;
  private publishBtn!: HTMLButtonElement;
  private courierBtn!: HTMLButtonElement;
  private subDriveBtn!: HTMLButtonElement;
  private shortageBannerEl!: HTMLElement;

  private feedbackBannerEl!: HTMLElement;
  private feedbackHeadlineEl!: HTMLElement;
  private feedbackDetailEl!: HTMLElement;
  private hintBarEl!: HTMLElement;
  private handTrayEl!: HTMLElement;

  private titleBestEl!: HTMLElement;
  private gameoverHeadingEl!: HTMLElement;
  private gameoverSubEl!: HTMLElement;
  private gameoverStatsEl!: HTMLElement;
  private gameoverNoteEl!: HTMLElement;

  constructor(engine: RatificationEngine, audio: AudioManager, root: HTMLElement) {
    this.engine = engine;
    this.audio = audio;
    this.root = root;
    this.isCoarsePointer =
      typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;

    this.buildDOM();
    this.bindEvents();
    this.render(this.engine.state);
  }

  private ensureAudioStarted(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('theme', { loop: true, volume: 0.28, fadeMs: 600 });
    }
  }

  private buildDOM(): void {
    const interactWord = this.isCoarsePointer ? 'Tap' : 'Click or drag';
    this.root.innerHTML = `
      <!-- LIVE GAMEPLAY HUD -->
      <div id="game-hud" class="hud-shell hidden">
        <!-- TOP LEDGER BAR -->
        <header class="top-ledger" aria-label="Ratification Ledger">
          <div class="ledger-group tally-group">
            <div class="ledger-title">RATIFICATION TALLY</div>
            <div class="tally-row">
              <span id="tally-count" class="tally-count">0 / 9</span>
              <div id="state-strip" class="state-strip" aria-label="State conventions"></div>
            </div>
          </div>

          <div class="ledger-group resources-group">
            <div class="stat-pill" title="Newspaper Subscriptions (0 = Bankruptcy)">
              <span class="stat-label">SUBS</span>
              <span id="subs-val" class="stat-value">100</span>
            </div>
            <div class="stat-pill" title="Printing Ink Supply">
              <span class="stat-label">INK</span>
              <span id="ink-pips" class="pip-row"></span>
            </div>
            <div class="stat-pill" title="Lead Printing Type Supply">
              <span class="stat-label">TYPE</span>
              <span id="type-pips" class="pip-row"></span>
            </div>
            <div class="stat-pill score-pill">
              <span class="stat-label">SCORE</span>
              <span id="score-val" class="stat-value">0</span>
            </div>
          </div>

          <div class="ledger-actions">
            <button id="btn-guide" class="icon-btn" type="button" aria-label="How to Play">? Guide</button>
            <button id="btn-mute" class="icon-btn" type="button" aria-label="Toggle Sound">Sound: On</button>
          </div>
        </header>

        <!-- DIEGETIC FEEDBACK / GAZETTE BANNER -->
        <div id="feedback-banner" class="feedback-banner hidden" role="status" aria-live="polite">
          <strong id="feedback-headline"></strong>
          <span id="feedback-detail"></span>
        </div>

        <!-- CENTER WOODEN COUNTER WORKSPACE -->
        <main class="counter-workspace">
          <!-- LEFT: ACTIVE STATE CONVENTION DISPATCH -->
          <section class="parchment-panel convention-panel" aria-label="State Ratifying Convention">
            <div class="panel-header-row">
              <div>
                <div class="kicker">ACTIVE RATIFYING CONVENTION</div>
                <h2 id="state-title" class="state-title">Delaware</h2>
              </div>
              <div class="meta-right">
                <span id="state-date" class="date-stamp">Dec 1787</span>
                <span id="rounds-left" class="rounds-badge">2 Editions Left</span>
              </div>
            </div>

            <p id="state-flavor" class="state-flavor"></p>

            <div class="meter-block">
              <div class="meter-label-row">
                <span>RATIFICATION SUPPORT</span>
                <strong id="support-pct">65% / 100%</strong>
              </div>
              <div class="meter-track">
                <div id="support-bar" class="meter-fill" style="width: 65%"></div>
              </div>
            </div>

            <div class="concern-box">
              <div class="concern-header">
                <span class="concern-kicker">CONSTITUTIONAL CONCERN</span>
                <span id="concern-label" class="concern-pill">Taxation &amp; Commerce</span>
              </div>
              <p id="concern-quote" class="concern-quote"></p>
            </div>

            <div class="liberty-row">
              <div class="liberty-status">
                <span class="liberty-kicker">ANTI-FEDERALIST LIBERTY OBJECTIONS:</span>
                <span id="liberty-badge" class="liberty-badge">LOW</span>
              </div>
              <div id="liberty-alert" class="liberty-alert hidden">
                Liberty Stall Risk! Stamp the Bill of Rights or print a Liberty Critique.
              </div>
            </div>
          </section>

          <!-- RIGHT: THE WOODEN PRESS BED -->
          <section class="parchment-panel press-panel" aria-label="Printing Press Bed">
            <div class="panel-header-row">
              <div>
                <div class="kicker">WOODEN PRESS BED</div>
                <h2 class="press-title">Compose Next Edition</h2>
              </div>
              <div id="shortage-banner" class="shortage-badge hidden">SHORTAGE</div>
            </div>

            <div id="press-bed" class="press-bed" tabindex="0" aria-label="Press bed drop zone">
              <div id="press-slot" class="press-slot-empty">
                ${interactWord} a broadside below to place it on the press bed.
              </div>
            </div>

            <div class="press-controls">
              <button id="btn-bor" class="bor-btn" type="button">
                <img src="assets/sprites/wax_seal.png" alt="" class="btn-sprite-icon" />
                <span class="bor-btn-text">
                  <strong>Bill of Rights Seal</strong>
                  <small>+Compromise · Clears Objections (-1 Ink)</small>
                </span>
              </button>

              <button id="btn-publish" class="publish-btn" type="button" disabled>
                PRINT &amp; PUBLISH
              </button>
            </div>

            <div class="supply-actions">
              <button id="btn-courier" class="supply-btn" type="button">
                <img src="assets/sprites/courier_pouch.png" alt="" class="mini-icon" />
                <span>Courier (+2 Ink/Type · -15 Subs)</span>
              </button>
              <button id="btn-subdrive" class="supply-btn" type="button">
                <img src="assets/sprites/inkwell_quill.png" alt="" class="mini-icon" />
                <span>Almanac Drive (+30 Subs · -1 Ink)</span>
              </button>
            </div>
          </section>
        </main>

        <!-- CONCISE HINT RIBBON -->
        <div id="hint-bar" class="hint-bar"></div>

        <!-- BOTTOM: BROADSIDE COUNTER TRAY -->
        <section class="broadside-tray" aria-label="Available Broadsides">
          <div id="hand-tray" class="hand-grid"></div>
        </section>
      </div>

      <!-- TITLE SCREEN OVERLAY -->
      <div id="title-overlay" class="modal-backdrop">
        <div class="broadsheet-modal title-modal">
          <div class="masthead-rule">PHILADELPHIA · 1787–1788 · SPECIAL GAZETTE EDITION</div>
          <h1 class="masthead-title">THE RATIFICATION PRESS</h1>
          <p class="masthead-subtitle">
            Arrange Federalist essays, Anti-Federalist critiques, and the Bill of Rights compromise on your wooden counter to secure <strong>9 ratified states</strong>.
          </p>

          <div class="primer-grid">
            <div class="primer-card">
              <span class="primer-num">I</span>
              <strong>Match the Concern</strong>
              <p>Read each state convention’s Constitutional Concern and place a matching broadside on the Press Bed.</p>
            </div>
            <div class="primer-card">
              <span class="primer-num">II</span>
              <strong>Break Liberty Stalls</strong>
              <p>When Liberty Objections run High, stamp the <em>Bill of Rights Seal</em> or publish a Critique to prevent deadlock.</p>
            </div>
            <div class="primer-card">
              <span class="primer-num">III</span>
              <strong>Avoid Public Backlash</strong>
              <p>Mismatched essays spark protests, subscription drops, and ink/type shortages. Dispatch Couriers to restock!</p>
            </div>
          </div>

          <div class="title-footer">
            <button id="btn-start" class="primary-cta" type="button">OPEN THE PRESS</button>
            <div id="title-best" class="best-score-note hidden"></div>
          </div>
        </div>
      </div>

      <!-- HOW TO PLAY MODAL -->
      <div id="guide-overlay" class="modal-backdrop hidden">
        <div class="broadsheet-modal guide-modal">
          <div class="masthead-rule">PUBLISHER’S HANDBOOK · 1787–1788</div>
          <h2 class="modal-heading">How to Run The Ratification Press</h2>
          <ul class="guide-list">
            <li><strong>Win Condition:</strong> Ratify <strong>9 of 11 states</strong> before subscriptions drop to 0 or too many pivotal conventions deadlock.</li>
            <li><strong>Match Concerns:</strong> Each state debates a Constitutional Concern (e.g., <em>Standing Armies</em>, <em>Federal Supremacy</em>, <em>Press Freedom</em>). ${interactWord} a broadside matching that concern onto the Press Bed, then click <strong>PRINT &amp; PUBLISH</strong>.</li>
            <li><strong>Federalist vs. Anti-Federalist:</strong> Federalist essays deliver strong Ratification swings; Anti-Federalist critiques ease Liberty Objections and grow subscriptions.</li>
            <li><strong>Bill of Rights Compromise:</strong> When a state’s Liberty Objections are <strong>HIGH</strong> or <strong>CRITICAL</strong>, pure Federalist essays stall. Click the <strong>Bill of Rights Seal</strong> to add explicit liberty amendments and sweep the vote!</li>
            <li><strong>Manage Backlash &amp; Supplies:</strong> Mismatched essays trigger protests, subscription loss, and Ink/Type shortages. Use <strong>Courier</strong> to restock supplies or <strong>Almanac Drive</strong> to rally subscriptions.</li>
          </ul>
          <div class="modal-actions">
            <button id="btn-close-guide" class="primary-cta" type="button">BACK TO COUNTER</button>
          </div>
        </div>
      </div>

      <!-- GAME OVER / VICTORY MODAL -->
      <div id="gameover-overlay" class="modal-backdrop hidden">
        <div class="broadsheet-modal gameover-modal">
          <div class="masthead-rule">CONVENTION FINAL DISPATCH · 1788</div>
          <h2 id="gameover-heading" class="modal-heading">THE CONSTITUTION IS RATIFIED!</h2>
          <p id="gameover-sub" class="gameover-sub"></p>
          <div id="gameover-stats" class="gameover-stats"></div>
          <p id="gameover-note" class="gameover-note"></p>
          <div class="modal-actions">
            <button id="btn-play-again" class="primary-cta" type="button">PRINT NEW EDITION</button>
          </div>
        </div>
      </div>
    `;

    this.titleOverlay = this.q('#title-overlay');
    this.gameHud = this.q('#game-hud');
    this.gameoverOverlay = this.q('#gameover-overlay');
    this.guideOverlay = this.q('#guide-overlay');

    this.tallyCountEl = this.q('#tally-count');
    this.stateStripEl = this.q('#state-strip');
    this.subsEl = this.q('#subs-val');
    this.inkPipsEl = this.q('#ink-pips');
    this.typePipsEl = this.q('#type-pips');
    this.scoreEl = this.q('#score-val');
    this.muteBtn = this.q('#btn-mute') as HTMLButtonElement;

    this.stateTitleEl = this.q('#state-title');
    this.stateDateEl = this.q('#state-date');
    this.stateFlavorEl = this.q('#state-flavor');
    this.supportBarEl = this.q('#support-bar');
    this.supportPctEl = this.q('#support-pct');
    this.roundsEl = this.q('#rounds-left');
    this.concernLabelEl = this.q('#concern-label');
    this.concernQuoteEl = this.q('#concern-quote');
    this.libertyBadgeEl = this.q('#liberty-badge');
    this.libertyAlertEl = this.q('#liberty-alert');

    this.pressBedEl = this.q('#press-bed');
    this.pressSlotEl = this.q('#press-slot');
    this.borBtn = this.q('#btn-bor') as HTMLButtonElement;
    this.publishBtn = this.q('#btn-publish') as HTMLButtonElement;
    this.courierBtn = this.q('#btn-courier') as HTMLButtonElement;
    this.subDriveBtn = this.q('#btn-subdrive') as HTMLButtonElement;
    this.shortageBannerEl = this.q('#shortage-banner');

    this.feedbackBannerEl = this.q('#feedback-banner');
    this.feedbackHeadlineEl = this.q('#feedback-headline');
    this.feedbackDetailEl = this.q('#feedback-detail');
    this.hintBarEl = this.q('#hint-bar');
    this.handTrayEl = this.q('#hand-tray');

    this.titleBestEl = this.q('#title-best');
    this.gameoverHeadingEl = this.q('#gameover-heading');
    this.gameoverSubEl = this.q('#gameover-sub');
    this.gameoverStatsEl = this.q('#gameover-stats');
    this.gameoverNoteEl = this.q('#gameover-note');
  }

  private q(selector: string): HTMLElement {
    const el = this.root.querySelector(selector);
    if (!el) throw new Error(`Missing UI element: ${selector}`);
    return el as HTMLElement;
  }

  private bindEvents(): void {
    // First user gesture unlocks audio everywhere
    const unlockOnce = () => this.ensureAudioStarted();
    window.addEventListener('pointerdown', unlockOnce, { passive: true });
    window.addEventListener('keydown', unlockOnce, { passive: true });

    this.q('#btn-start').addEventListener('click', () => {
      this.ensureAudioStarted();
      this.audio.playSfx('paper', { volume: 0.65 });
      this.engine.startNewGame();
    });

    this.q('#btn-play-again').addEventListener('click', () => {
      this.ensureAudioStarted();
      this.audio.playSfx('paper', { volume: 0.65 });
      this.engine.startNewGame();
    });

    this.q('#btn-guide').addEventListener('click', () => {
      this.ensureAudioStarted();
      this.audio.playSfx('quill', { volume: 0.5 });
      this.guideOpen = true;
      this.guideOverlay.classList.remove('hidden');
    });

    this.q('#btn-close-guide').addEventListener('click', () => {
      this.audio.playSfx('paper', { volume: 0.5 });
      this.guideOpen = false;
      this.guideOverlay.classList.add('hidden');
    });

    this.muteBtn.addEventListener('click', () => {
      this.ensureAudioStarted();
      const muted = this.audio.toggleMute();
      this.muteBtn.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    this.borBtn.addEventListener('click', () => {
      this.ensureAudioStarted();
      const toggled = this.engine.toggleBillOfRights();
      if (toggled) {
        this.audio.playSfx('wax', { volume: 0.7 });
      }
    });

    this.publishBtn.addEventListener('click', () => {
      this.ensureAudioStarted();
      this.engine.publishPlacedCard();
    });

    this.courierBtn.addEventListener('click', () => {
      this.ensureAudioStarted();
      if (this.engine.dispatchCourier()) {
        this.audio.playSfx('courier', { volume: 0.7 });
      }
    });

    this.subDriveBtn.addEventListener('click', () => {
      this.ensureAudioStarted();
      if (this.engine.runSubscriptionDrive()) {
        this.audio.playSfx('quill', { volume: 0.7 });
      }
    });

    // Drag-and-drop support onto Press Bed
    this.pressBedEl.addEventListener('dragover', (e) => {
      e.preventDefault();
      this.pressBedEl.classList.add('drag-over');
    });
    this.pressBedEl.addEventListener('dragleave', () => {
      this.pressBedEl.classList.remove('drag-over');
    });
    this.pressBedEl.addEventListener('drop', (e) => {
      e.preventDefault();
      this.pressBedEl.classList.remove('drag-over');
      const uid = e.dataTransfer?.getData('text/plain') || this.draggingUid;
      if (uid) {
        this.ensureAudioStarted();
        this.engine.placeCard(uid);
      }
    });

    // Clicking placed card in press bed removes it
    this.pressBedEl.addEventListener('click', () => {
      if (this.engine.state.placedCardUid) {
        this.audio.playSfx('paper', { volume: 0.45 });
        this.engine.placeCard(null);
      }
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (this.guideOpen) {
        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.guideOpen = false;
          this.guideOverlay.classList.add('hidden');
        }
        return;
      }

      if (this.engine.state.screen === 'title') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.ensureAudioStarted();
          this.engine.startNewGame();
        }
        return;
      }

      if (this.engine.state.screen === 'gameover') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.ensureAudioStarted();
          this.engine.startNewGame();
        }
        return;
      }

      if (this.engine.state.screen === 'playing') {
        if (e.key >= '1' && e.key <= '4') {
          const idx = Number(e.key) - 1;
          const card = this.engine.state.hand[idx];
          if (card) {
            this.engine.placeCard(card.uid);
          }
        } else if (e.key.toLowerCase() === 'b') {
          if (this.engine.toggleBillOfRights()) {
            this.audio.playSfx('wax', { volume: 0.7 });
          }
        } else if (e.key === 'Enter' || e.key === ' ') {
          if (this.engine.canPublish().ok) {
            e.preventDefault();
            this.engine.publishPlacedCard();
          }
        } else if (e.key.toLowerCase() === 'c') {
          if (this.engine.dispatchCourier()) {
            this.audio.playSfx('courier', { volume: 0.7 });
          }
        } else if (e.key.toLowerCase() === 'm') {
          const muted = this.audio.toggleMute();
          this.muteBtn.textContent = muted ? 'Sound: Off' : 'Sound: On';
        }
      }
    });

    // Subscribe to engine state & audio events
    this.engine.on('change', (state) => this.render(state));
    this.engine.on('card_placed', () => {
      this.audio.playSfx('paper', { volume: 0.65, jitter: 0.08 });
    });
    this.engine.on('published', (result) => {
      this.audio.playSfx('stamp', { volume: 0.8 });
      if (result.outcome === 'backlash') {
        setTimeout(() => this.audio.playSfx('backlash', { volume: 0.7 }), 140);
      }
    });
    this.engine.on('state_ratified', () => {
      setTimeout(() => this.audio.playSfx('gavel', { volume: 0.85 }), 180);
    });
    this.engine.on('gameover', (victory) => {
      if (victory) {
        setTimeout(() => this.audio.playSfx('victory', { volume: 0.8 }), 250);
      } else {
        setTimeout(() => this.audio.playSfx('backlash', { volume: 0.8 }), 200);
      }
    });
  }

  private renderPips(el: HTMLElement, current: number, max: number, kind: 'ink' | 'type'): void {
    let html = '';
    for (let i = 0; i < max; i++) {
      const filled = i < current;
      html += `<span class="pip ${kind} ${filled ? 'filled' : 'empty'}"></span>`;
    }
    el.innerHTML = html;
  }

  private renderCardInner(card: BroadsideCard, idx?: number): string {
    const concern = CONCERNS[card.concernId];
    const typeClass = card.type === 'federalist' ? 'fed' : 'anti';
    const effectLine =
      card.type === 'federalist'
        ? `+${card.baseSwing}% Ratify · +${card.subBonus} Subs`
        : `+${card.baseSwing}% Ratify · -${card.libertyRelief} Objection`;

    return `
      <div class="card-top-row">
        <span class="edition-stamp ${typeClass}">${card.editionTag}</span>
        ${idx !== undefined ? `<span class="card-key">${idx + 1}</span>` : ''}
      </div>
      <div class="card-title">${card.title}</div>
      <div class="card-concern-tag">Topic: ${concern.shortLabel}</div>
      <p class="card-summary">${card.summary}</p>
      <div class="card-footer ${typeClass}">${effectLine}</div>
    `;
  }

  public render(state: EngineState): void {
    // Screen visibility
    this.titleOverlay.classList.toggle('hidden', state.screen !== 'title');
    this.gameHud.classList.toggle('hidden', state.screen === 'title');
    this.gameoverOverlay.classList.toggle('hidden', state.screen !== 'gameover');

    if (state.bestScore > 0) {
      this.titleBestEl.textContent = `Highest Publisher Score: ${state.bestScore}`;
      this.titleBestEl.classList.remove('hidden');
    } else {
      this.titleBestEl.classList.add('hidden');
    }

    this.muteBtn.textContent = this.audio.isMuted() ? 'Sound: Off' : 'Sound: On';

    if (state.screen === 'gameover') {
      this.renderGameOver(state);
    }

    if (state.screen === 'title') return;

    // Top Ledger
    this.tallyCountEl.textContent = `${state.ratifiedCount} / ${state.ratificationTarget}`;
    this.subsEl.textContent = String(state.subscriptions);
    this.subsEl.classList.toggle('danger-text', state.subscriptions <= 30);
    this.scoreEl.textContent = String(state.score);
    this.renderPips(this.inkPipsEl, state.ink, state.maxInk, 'ink');
    this.renderPips(this.typePipsEl, state.typeMetal, state.maxTypeMetal, 'type');

    this.stateStripEl.innerHTML = state.states
      .map((s) => {
        const mark = s.status === 'ratified' ? '✓' : s.status === 'deadlocked' ? '✕' : '';
        return `<span class="state-chip ${s.status}" title="${s.name} (${s.status})">${s.abbr}${mark}</span>`;
      })
      .join('');

    // Active State Convention
    const activeState = this.engine.getActiveState();
    const activeConcernId = this.engine.getActiveConcern();
    if (activeState && activeConcernId) {
      const concern = CONCERNS[activeConcernId];
      this.stateTitleEl.textContent = activeState.name;
      this.stateDateEl.textContent = activeState.date;
      this.stateFlavorEl.textContent = activeState.flavor;
      this.supportPctEl.textContent = `${activeState.support}% / 100%`;
      this.supportBarEl.style.width = `${activeState.support}%`;
      this.roundsEl.textContent = `${activeState.roundsLeft} ${activeState.roundsLeft === 1 ? 'Edition' : 'Editions'} Left`;
      this.roundsEl.classList.toggle('urgent', activeState.roundsLeft === 1);

      this.concernLabelEl.textContent = concern.label;
      this.concernQuoteEl.textContent = concern.delegateQuote;

      const libLevel = activeState.libertyObjections;
      const libLabels = ['NONE', 'MODERATE', 'HIGH (STALL RISK)', 'CRITICAL (STALL)'];
      const libClasses = ['low', 'mod', 'high', 'crit'];
      this.libertyBadgeEl.textContent = libLabels[Math.min(3, libLevel)];
      this.libertyBadgeEl.className = `liberty-badge ${libClasses[Math.min(3, libLevel)]}`;
      this.libertyAlertEl.classList.toggle('hidden', libLevel < 2);

      // Contextual single-line hint
      if (state.ink < 1 || state.typeMetal < 1) {
        this.hintBarEl.textContent = 'Out of printing supplies! Click "Courier" to restock Ink & Lead Type.';
        this.hintBarEl.classList.add('warn');
      } else if (libLevel >= 2 && !state.billOfRightsAttached) {
        this.hintBarEl.textContent = `Tip: ${activeState.name} has high Liberty Objections—stamp the Bill of Rights Seal or publish a matching Anti-Federalist Critique!`;
        this.hintBarEl.classList.add('warn');
      } else {
        this.hintBarEl.textContent = `Match "${concern.label}" with a broadside below, then click PRINT & PUBLISH.`;
        this.hintBarEl.classList.remove('warn');
      }
    }

    // Shortage indicator
    if (state.shortage) {
      this.shortageBannerEl.textContent =
        state.shortage === 'ink' ? 'INK SHORTAGE' : 'TYPE SHORTAGE';
      this.shortageBannerEl.classList.remove('hidden');
    } else {
      this.shortageBannerEl.classList.add('hidden');
    }

    // Press Bed
    const placed = this.engine.getPlacedCard();
    if (placed) {
      this.pressBedEl.classList.add('has-card');
      this.pressSlotEl.className = `placed-card ${placed.type === 'federalist' ? 'fed' : 'anti'}`;
      this.pressSlotEl.innerHTML = `
        ${this.renderCardInner(placed)}
        ${
          state.billOfRightsAttached
            ? `<div class="bor-stamp-overlay"><img src="assets/sprites/wax_seal.png" alt="" /><span>BILL OF RIGHTS ATTACHED</span></div>`
            : ''
        }
        <div class="remove-note">Click to return to tray</div>
      `;
    } else {
      this.pressBedEl.classList.remove('has-card');
      this.pressSlotEl.className = 'press-slot-empty';
      this.pressSlotEl.textContent = this.isCoarsePointer
        ? 'Tap a broadside below to set it on the press bed.'
        : 'Click or drag a broadside below onto the press bed.';
    }

    // Bill of Rights button
    this.borBtn.classList.toggle('active', state.billOfRightsAttached);
    this.borBtn.disabled = !state.billOfRightsAttached && !this.engine.canAffordBillOfRights();

    // Publish button
    const pubCheck = this.engine.canPublish();
    this.publishBtn.disabled = !pubCheck.ok;
    this.publishBtn.textContent = state.billOfRightsAttached
      ? 'STAMP & PUBLISH COMPROMISE'
      : 'PRINT & PUBLISH';

    // Supply action buttons
    const canCourier =
      state.subscriptions >= 15 &&
      (state.ink < state.maxInk || state.typeMetal < state.maxTypeMetal || state.shortage !== null);
    this.courierBtn.disabled = !canCourier;

    const canSubDrive = Boolean(activeState && !activeState.subDriveUsed && state.ink >= 1);
    this.subDriveBtn.disabled = !canSubDrive;

    // Feedback Banner
    if (state.lastResult) {
      this.feedbackBannerEl.classList.remove('hidden', 'triumph', 'solid', 'stall', 'backlash');
      this.feedbackBannerEl.classList.add(state.lastResult.outcome);
      this.feedbackHeadlineEl.textContent = state.lastResult.headline;
      this.feedbackDetailEl.textContent = state.lastResult.detail;
    } else {
      this.feedbackBannerEl.classList.add('hidden');
    }

    // Broadside Hand Tray
    this.handTrayEl.innerHTML = '';
    state.hand.forEach((card, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.draggable = true;
      btn.className = `broadside-card ${card.type === 'federalist' ? 'fed' : 'anti'} ${
        state.placedCardUid === card.uid ? 'selected' : ''
      }`;
      btn.innerHTML = this.renderCardInner(card, idx);

      btn.addEventListener('click', () => {
        this.ensureAudioStarted();
        if (state.placedCardUid === card.uid) {
          this.engine.placeCard(null);
        } else {
          this.engine.placeCard(card.uid);
        }
      });

      btn.addEventListener('dragstart', (e) => {
        this.draggingUid = card.uid;
        e.dataTransfer?.setData('text/plain', card.uid);
        btn.classList.add('dragging');
      });
      btn.addEventListener('dragend', () => {
        this.draggingUid = null;
        btn.classList.remove('dragging');
      });

      this.handTrayEl.appendChild(btn);
    });
  }

  private renderGameOver(state: EngineState): void {
    if (state.victory) {
      this.gameoverHeadingEl.textContent = 'THE CONSTITUTION IS RATIFIED!';
      this.gameoverSubEl.textContent =
        'Your colonial press navigated the fierce 1787–1788 ratification debates and secured the 9-state threshold.';
      this.gameoverNoteEl.textContent =
        'Historical Note: Pairing Federalist arguments for a stronger union with the Anti-Federalist demand for a Bill of Rights broke the deadlock in pivotal conventions like Massachusetts, Virginia, and New York.';
    } else {
      this.gameoverHeadingEl.textContent = 'RATIFICATION STALLED';
      this.gameoverSubEl.textContent = state.lossReason || 'The ratification campaign fell short.';
      this.gameoverNoteEl.textContent =
        'Tip: Match each state’s Constitutional Concern to avoid backlash, and use the Bill of Rights Compromise Seal whenever Liberty Objections are High or Critical.';
    }

    this.gameoverStatsEl.innerHTML = `
      <div class="go-stat"><span>States Ratified</span><strong>${state.ratifiedCount} / ${state.ratificationTarget}</strong></div>
      <div class="go-stat"><span>Subscriptions</span><strong>${state.subscriptions}</strong></div>
      <div class="go-stat"><span>Editions Printed</span><strong>${state.editionsPublished}</strong></div>
      <div class="go-stat"><span>Final Score</span><strong>${state.score}</strong></div>
    `;
  }
}

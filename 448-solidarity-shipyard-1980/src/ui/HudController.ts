import { TWENTY_ONE_DEMANDS } from '../data/demands';
import { ROUND_TABLE_ROUNDS, SMUGGLE_ROUTES } from '../data/scenarios';
import { shipyardAudio } from '../systems/audioSystem';
import { gameStore } from '../systems/gameStore';
import { DemandCategory, GameStateSnapshot, StationId } from '../types';

export class HudController {
  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private endingOverlay = document.getElementById('ending-overlay')!;
  private modalBackdrop = document.getElementById('modal-backdrop')!;
  private modalSheet = document.getElementById('modal-sheet')!;
  private modalSubtitle = document.getElementById('modal-subtitle')!;
  private modalTitle = document.getElementById('modal-title')!;
  private modalBody = document.getElementById('modal-body')!;
  private toastBanner = document.getElementById('toast-banner')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnHelp = document.getElementById('btn-help') as HTMLButtonElement;
  private btnCloseModal = document.getElementById('modal-close') as HTMLButtonElement;
  private btnRoundTable = document.getElementById('btn-round-table') as HTMLButtonElement;

  private toastTimer: number | null = null;
  private demandFilter: 'all' | DemandCategory = 'all';
  private onStationJump: (station: StationId) => void;

  constructor(onStationJump: (station: StationId) => void) {
    this.onStationJump = onStationJump;
    this.bindEvents();
  }

  markSceneReady(): void {
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Enter Shipyard (Aug 1980)';
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      void shipyardAudio.initAndUnlock();
      shipyardAudio.play('wood', 0.65);
      gameStore.startNewGame();
    });

    this.btnRestart.addEventListener('click', () => {
      void shipyardAudio.initAndUnlock();
      shipyardAudio.play('wood', 0.65);
      gameStore.startNewGame();
    });

    this.btnMute.addEventListener('click', () => {
      void shipyardAudio.initAndUnlock();
      const muted = shipyardAudio.toggleMute();
      this.btnMute.textContent = muted ? 'MUTE' : 'SFX';
    });

    this.btnHelp.addEventListener('click', () => {
      gameStore.openModal('help');
    });

    this.btnCloseModal.addEventListener('click', () => {
      if (gameStore.getSnapshot().activeModal === 'event') return; // Must choose event option
      gameStore.openModal(null);
    });

    this.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === this.modalBackdrop && gameStore.getSnapshot().activeModal !== 'event') {
        gameStore.openModal(null);
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const active = gameStore.getSnapshot().activeModal;
        if (active && active !== 'event') {
          gameStore.openModal(null);
        }
      }
    });

    // Bottom station buttons
    document.querySelectorAll<HTMLButtonElement>('.station-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const station = btn.dataset.station as StationId | undefined;
        if (!station) return;
        if (station === 'roundtable') {
          gameStore.openModal('roundtable');
        } else {
          this.onStationJump(station);
        }
      });
    });

    gameStore.on('stateChanged', (snap: GameStateSnapshot) => this.renderState(snap));
    gameStore.on('modalChanged', () => this.renderModal(gameStore.getSnapshot()));
    gameStore.on('toast', (msg: string) => this.showToast(msg));
  }

  private showToast(msg: string): void {
    this.toastBanner.textContent = msg;
    this.toastBanner.classList.add('visible');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.classList.remove('visible');
    }, 4200);
  }

  private renderState(snap: GameStateSnapshot): void {
    const isPlaying = snap.screen === 'playing';
    this.titleOverlay.classList.toggle('hidden', snap.screen !== 'title');
    this.hudTop.classList.toggle('hidden', !isPlaying);
    this.hudBottom.classList.toggle('hidden', !isPlaying);
    this.endingOverlay.classList.toggle('hidden', snap.screen !== 'gameover');

    if (snap.screen === 'gameover' && snap.ending) {
      this.renderEnding(snap);
      return;
    }

    if (!isPlaying) return;

    // Top HUD values
    (document.getElementById('hud-date') as HTMLElement).textContent = snap.dateLabel;
    (document.getElementById('hud-era') as HTMLElement).textContent = snap.eraName;
    (document.getElementById('hud-solidarity-val') as HTMLElement).textContent = `${snap.solidarity}%`;
    (document.getElementById('hud-solidarity-bar') as HTMLElement).style.width = `${snap.solidarity}%`;

    const provVal = document.getElementById('hud-provocation-val') as HTMLElement;
    const provBar = document.getElementById('hud-provocation-bar') as HTMLElement;
    provVal.textContent = `${snap.provocation}%`;
    provBar.style.width = `${snap.provocation}%`;
    provBar.classList.toggle('danger', snap.provocation >= 70);

    (document.getElementById('hud-funds') as HTMLElement).textContent = `${snap.funds}zl`;
    (document.getElementById('hud-ink') as HTMLElement).textContent = `${snap.ink}`;
    (document.getElementById('hud-leaflets') as HTMLElement).textContent = `${snap.leaflets}`;
    (document.getElementById('hud-demands') as HTMLElement).textContent = `${snap.ratifiedDemandIds.length}/21`;

    // Gate alert dot
    const gateBtn = document.querySelector<HTMLButtonElement>('[data-station="gate"]');
    if (gateBtn) gateBtn.classList.toggle('has-alert', snap.activeVisitor !== null);

    // Round Table button visibility
    this.btnRoundTable.classList.toggle('hidden', !snap.roundTableUnlocked);
    this.btnRoundTable.classList.toggle('round-table-ready', snap.roundTableUnlocked);
    this.btnRoundTable.classList.toggle('has-alert', snap.roundTableUnlocked && snap.roundTableStage < 3);

    // Refresh open modal content live when state changes
    if (snap.activeModal) {
      this.renderModal(snap);
    }
  }

  private renderModal(snap: GameStateSnapshot): void {
    const modal = snap.activeModal;
    if (!modal) {
      this.modalBackdrop.classList.add('hidden');
      return;
    }

    this.modalBackdrop.classList.remove('hidden');
    this.modalSheet.classList.toggle('plywood-theme', modal === 'board');
    this.btnCloseModal.classList.toggle('hidden', modal === 'event');

    switch (modal) {
      case 'board':
        this.renderDemandBoard(snap);
        break;
      case 'press':
        this.renderPrintingPress(snap);
        break;
      case 'dock':
        this.renderSmuggleDock(snap);
        break;
      case 'gate':
        this.renderGateVetting(snap);
        break;
      case 'canteen':
        this.renderCanteen(snap);
        break;
      case 'roundtable':
        this.renderRoundTable(snap);
        break;
      case 'event':
        this.renderHistoricalEvent(snap);
        break;
      case 'help':
        this.renderHelpModal();
        break;
    }
  }

  private renderDemandBoard(snap: GameStateSnapshot): void {
    this.modalSubtitle.textContent = 'PLYWOOD BOARD • GDANSK GATE #2';
    this.modalTitle.textContent = `21 Nonviolent Demands (${snap.ratifiedDemandIds.length}/21 Ratified)`;

    const filtered =
      this.demandFilter === 'all'
        ? TWENTY_ONE_DEMANDS
        : TWENTY_ONE_DEMANDS.filter((d) => d.category === this.demandFilter);

    const tabs: Array<{ id: 'all' | DemandCategory; label: string }> = [
      { id: 'all', label: 'All 21' },
      { id: 'unions', label: 'Unions (1–6)' },
      { id: 'press', label: 'Press (7–11)' },
      { id: 'economy', label: 'Food & Pay (12–17)' },
      { id: 'justice', label: 'Justice (18–21)' },
    ];

    this.modalBody.innerHTML = `
      <div class="board-summary">
        <div><strong>Bargaining Chips:</strong> ${snap.bargainingChips} &bull; <strong>Leaflets:</strong> ${snap.leaflets} &bull; <strong>Funds:</strong> ${snap.funds}zl</div>
        <div class="cat-tabs">
          ${tabs
            .map(
              (t) =>
                `<button class="cat-tab ${this.demandFilter === t.id ? 'active' : ''}" data-cat="${t.id}">${t.label}</button>`,
            )
            .join('')}
        </div>
      </div>
      <div class="demands-grid">
        ${filtered
          .map((d) => {
            const done = snap.ratifiedDemandIds.includes(d.id);
            const canAfford = snap.leaflets >= d.leafletCost && snap.funds >= d.fundCost;
            return `
              <div class="demand-card ${done ? 'ratified' : ''}">
                <div>
                  <div class="demand-num">DEMAND #${d.id} ${done ? '✓ RATIFIED' : `• +${d.chipValue} CHIPS`}</div>
                  <div class="demand-title">${d.title}</div>
                  <div class="demand-desc">${d.description}</div>
                </div>
                <div class="demand-footer">
                  <span class="cost-tag">${done ? `+${d.solidarityReward}% Solidarity gained` : `${d.leafletCost} Leaflets, ${d.fundCost}zl`}</span>
                  ${
                    done
                      ? `<span class="tag tag-risk-low">Signed</span>`
                      : `<button class="btn btn-primary" data-ratify="${d.id}" ${canAfford ? '' : 'disabled'}>Ratify</button>`
                  }
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    this.modalBody.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.demandFilter = btn.dataset.cat as 'all' | DemandCategory;
        this.renderDemandBoard(gameStore.getSnapshot());
      });
    });

    this.modalBody.querySelectorAll<HTMLButtonElement>('[data-ratify]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.ratify);
        gameStore.ratifyDemand(id);
      });
    });
  }

  private renderPrintingPress(snap: GameStateSnapshot): void {
    this.modalSubtitle.textContent = 'WEST WORKSHOP • MIMEOGRAPH ROOM';
    this.modalTitle.textContent = 'Underground Printing Press';

    this.modalBody.innerHTML = `
      <div class="board-summary">
        <div><strong>Ink &amp; Paper Crates:</strong> ${snap.ink} &bull; <strong>Printed Leaflets:</strong> ${snap.leaflets} &bull; <strong>Total Printed:</strong> ${snap.stats.leafletsPrinted}</div>
        <button class="btn btn-gold" id="btn-go-smuggle">Open Smuggling Map &rarr;</button>
      </div>
      <div class="cards-row">
        <div class="action-card">
          <div>
            <h3>Print Strike Bulletin</h3>
            <p>Hand-crank a quick stack of newsprint leaflets for shipyard crews and gate visitors.</p>
          </div>
          <div class="meta-tags">
            <span class="tag">Cost: 1 Ink</span>
            <span class="tag tag-risk-low">+2 Leaflets</span>
            <span class="tag tag-risk-low">+3% Solidarity</span>
            <span class="tag tag-risk-med">+2 Provocation</span>
          </div>
          <button class="btn btn-primary" id="btn-print-1" ${snap.ink >= 1 ? '' : 'disabled'}>Print Batch (1 Ink)</button>
        </div>
        <div class="action-card">
          <div>
            <h3>Night-Shift Broadsheet Run</h3>
            <p>Run the mimeograph through the night to flood coastal factories with 21-Demand sheets.</p>
          </div>
          <div class="meta-tags">
            <span class="tag">Cost: 3 Ink</span>
            <span class="tag tag-risk-low">+6 Leaflets</span>
            <span class="tag tag-risk-low">+9% Solidarity</span>
            <span class="tag tag-risk-med">+5 Provocation</span>
          </div>
          <button class="btn btn-primary" id="btn-print-3" ${snap.ink >= 3 ? '' : 'disabled'}>Night Run (3 Ink)</button>
        </div>
      </div>
    `;

    this.modalBody.querySelector('#btn-print-1')?.addEventListener('click', () => gameStore.printLeaflets(1));
    this.modalBody.querySelector('#btn-print-3')?.addEventListener('click', () => gameStore.printLeaflets(3));
    this.modalBody.querySelector('#btn-go-smuggle')?.addEventListener('click', () => gameStore.openModal('dock'));
  }

  private renderSmuggleDock(snap: GameStateSnapshot): void {
    const eraDef = gameStore.getEraDef(snap.era);
    this.modalSubtitle.textContent = 'SOUTH-WEST HARBOR • HIDDEN CARGO ROUTES';
    this.modalTitle.textContent = 'Smuggle Ink Past Roadblocks';

    this.modalBody.innerHTML = `
      <div class="smuggle-map">
        <svg viewBox="0 0 500 130" aria-label="Baltic cargo smuggling routes">
          <rect x="0" y="0" width="500" height="130" fill="#23303b" />
          <path d="M 0 92 Q 160 116 320 96 T 500 105 L 500 130 L 0 130 Z" fill="#1b3a4b" />
          ${SMUGGLE_ROUTES.map(
            (r) =>
              `<path d="${r.svgPath}" fill="none" stroke="${r.color}" stroke-width="4" stroke-dasharray="7 5" />`,
          ).join('')}
          <!-- Roadblock icons -->
          <circle cx="245" cy="86" r="6" fill="#b82925" stroke="#fff" stroke-width="1.5" />
          <circle cx="265" cy="44" r="7" fill="#b82925" stroke="#fff" stroke-width="1.5" />
          <circle cx="290" cy="28" r="8" fill="#b82925" stroke="#fff" stroke-width="1.5" />
          <text x="16" y="18" fill="#efe6d5" font-family="SpaceMono" font-size="10">GDYNIA DEPOT</text>
          <text x="405" y="18" fill="#dfa628" font-family="SpaceMono" font-size="10">SHIPYARD DOCK</text>
          <text x="215" y="122" fill="#f6cdca" font-family="SpaceMono" font-size="10">● POLICE ROADBLOCKS (${snap.eraName.toUpperCase()})</text>
        </svg>
      </div>
      <div class="cards-row">
        ${SMUGGLE_ROUTES.map((r) => {
          const totalRisk = Math.min(82, r.baseRiskPct + eraDef.smuggleRiskBonus);
          const riskClass = totalRisk <= 20 ? 'tag-risk-low' : totalRisk <= 38 ? 'tag-risk-med' : 'tag-risk-high';
          return `
            <div class="action-card">
              <div>
                <h3>${r.name}</h3>
                <p>${r.subtitle}</p>
              </div>
              <div class="meta-tags">
                <span class="tag">Cost: ${r.fundCost}zl</span>
                <span class="tag tag-risk-low">+${r.inkMin}–${r.inkMax} Ink</span>
                <span class="tag ${riskClass}">${totalRisk}% Roadblock Risk</span>
              </div>
              <button class="btn btn-gold" data-route="${r.id}" ${snap.funds >= r.fundCost ? '' : 'disabled'}>Dispatch Cargo</button>
            </div>
          `;
        }).join('')}
      </div>
    `;

    this.modalBody.querySelectorAll<HTMLButtonElement>('[data-route]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const routeId = btn.dataset.route!;
        gameStore.runSmuggleRoute(routeId);
      });
    });
  }

  private renderGateVetting(snap: GameStateSnapshot): void {
    this.modalSubtitle.textContent = 'SHIPYARD GATE #2 • SECURITY & SOLIDARITY DESK';
    this.modalTitle.textContent = 'Vet Arriving Visitors';

    const v = snap.activeVisitor;
    if (!v) {
      this.modalBody.innerHTML = `
        <div class="dossier-box">
          <p style="margin:0;font-size:16px;"><strong>No visitor is currently waiting at Gate #2.</strong></p>
          <p style="margin:0;color:var(--ink-muted);">Allied workers, students, and occasional state informants arrive periodically. Watch for the red alert badge on Gate #2 and vet their clues carefully before sharing secret leaflets!</p>
        </div>
      `;
      return;
    }

    const visibleClues = v.revealedExtraClue ? v.clues : v.clues.slice(0, 2);

    this.modalBody.innerHTML = `
      <div class="dossier-box">
        <div>
          <div class="demand-num">VISITOR AT GATE #2</div>
          <h3 style="margin:2px 0;font-size:20px;">${v.name} &mdash; ${v.claimedRole}</h3>
          <p style="margin:4px 0 0;color:var(--ink-muted);">${v.summary}</p>
        </div>
        <div>
          <strong>Background Observations:</strong>
          <ul class="clue-list">
            ${visibleClues.map((c) => `<li>${c}</li>`).join('')}
          </ul>
        </div>
        <div class="dossier-actions">
          <button class="btn" id="btn-ask-clue" ${v.revealedExtraClue ? 'disabled' : ''}>
            ${v.revealedExtraClue ? 'Follow-Up Asked' : 'Ask Follow-Up Question'}
          </button>
          <button class="btn btn-green" id="btn-share-leaflet" ${snap.leaflets >= 1 ? '' : 'disabled'}>
            Share Leaflet (1 Leaflet)
          </button>
          <button class="btn btn-primary" id="btn-turn-away">
            Turn Away Politely
          </button>
        </div>
      </div>
    `;

    this.modalBody.querySelector('#btn-ask-clue')?.addEventListener('click', () => gameStore.questionVisitor());
    this.modalBody.querySelector('#btn-share-leaflet')?.addEventListener('click', () => gameStore.decideVisitor(true));
    this.modalBody.querySelector('#btn-turn-away')?.addEventListener('click', () => gameStore.decideVisitor(false));
  }

  private renderCanteen(snap: GameStateSnapshot): void {
    this.modalSubtitle.textContent = 'EAST HALL • WORKER MORALE & SOLIDARITY STAGE';
    this.modalTitle.textContent = 'Factory Canteen & Forums';

    this.modalBody.innerHTML = `
      <div class="board-summary">
        <div><strong>Strike Funds:</strong> ${snap.funds}zl &bull; <strong>Civic Solidarity:</strong> ${snap.solidarity}% &bull; <strong>Provocation:</strong> ${snap.provocation}%</div>
      </div>
      <div class="cards-row">
        <div class="action-card">
          <div>
            <h3>Open Worker Forum</h3>
            <p>Gather welders, crane operators, and intellectuals for calm nonviolent debate—de-escalating rumors and lowering tension.</p>
          </div>
          <div class="meta-tags">
            <span class="tag">Cost: 25zl</span>
            <span class="tag tag-risk-low">+7% Solidarity</span>
            <span class="tag tag-risk-low">-10% Provocation</span>
          </div>
          <button class="btn btn-green" id="btn-forum" ${snap.funds >= 25 ? '' : 'disabled'}>Host Open Forum</button>
        </div>
        <div class="action-card">
          <div>
            <h3>Acoustic Solidarity Concert</h3>
            <p>Invite shipyard balladeers and acoustic guitarists onto the timber stage to lift collective morale across the harbor.</p>
          </div>
          <div class="meta-tags">
            <span class="tag">Cost: 40zl</span>
            <span class="tag tag-risk-low">+14% Solidarity</span>
            <span class="tag tag-risk-low">-6% Provocation</span>
          </div>
          <button class="btn btn-gold" id="btn-concert" ${snap.funds >= 40 ? '' : 'disabled'}>Host Acoustic Concert</button>
        </div>
      </div>
    `;

    this.modalBody.querySelector('#btn-forum')?.addEventListener('click', () => gameStore.hostCanteenAction('forum'));
    this.modalBody.querySelector('#btn-concert')?.addEventListener('click', () => gameStore.hostCanteenAction('concert'));
  }

  private renderRoundTable(snap: GameStateSnapshot): void {
    this.modalSubtitle.textContent = 'SPRING 1989 • NATIONAL BARGAINING SUMMIT';
    this.modalTitle.textContent = `1989 Round Table Talks (${snap.roundTableStage}/3 Accords Signed)`;

    this.modalBody.innerHTML = `
      <div class="board-summary">
        <div><strong>Bargaining Chips:</strong> ${snap.bargainingChips} &bull; <strong>Ratified Demands:</strong> ${snap.ratifiedDemandIds.length}/21 &bull; <strong>Civic Solidarity:</strong> ${snap.solidarity}%</div>
      </div>
      <div class="cards-row">
        ${ROUND_TABLE_ROUNDS.map((r, idx) => {
          const signed = idx < snap.roundTableStage;
          const isCurrent = idx === snap.roundTableStage;
          const meetsAll =
            snap.ratifiedDemandIds.length >= r.requiredDemands &&
            snap.solidarity >= r.requiredSolidarity &&
            snap.bargainingChips >= r.chipCost;
          return `
            <div class="action-card" style="${signed ? 'background:#e2f0e4;' : ''}">
              <div>
                <div class="demand-num">ROUND ${r.id} ${signed ? '✓ SIGNED' : ''}</div>
                <h3>${r.topic}</h3>
                <p>${r.description}</p>
              </div>
              <div class="meta-tags">
                <span class="tag">${r.requiredDemands}+ Demands</span>
                <span class="tag">${r.requiredSolidarity}%+ Solidarity</span>
                <span class="tag">${r.chipCost} Chips</span>
              </div>
              ${
                signed
                  ? `<button class="btn btn-green" disabled>Accord Signed</button>`
                  : isCurrent
                  ? `<button class="btn btn-primary" id="btn-sign-accord" ${meetsAll ? '' : 'disabled'}>Sign Nonviolent Accord</button>`
                  : `<button class="btn" disabled>Locked (Sign Previous)</button>`
              }
            </div>
          `;
        }).join('')}
      </div>
    `;

    this.modalBody.querySelector('#btn-sign-accord')?.addEventListener('click', () => {
      gameStore.bargainRoundTable();
    });
  }

  private renderHistoricalEvent(snap: GameStateSnapshot): void {
    const evt = snap.pendingEvent;
    if (!evt) return;
    this.modalSubtitle.textContent = `SHIPYARD DISPATCH • ${snap.dateLabel}`;
    this.modalTitle.textContent = evt.headline;

    this.modalBody.innerHTML = `
      <p style="margin:0;font-size:16px;line-height:1.45;">${evt.body}</p>
      <div class="cards-row">
        ${evt.choices
          .map(
            (c, idx) => `
            <div class="action-card">
              <div>
                <h3>${c.label}</h3>
                <p>${c.detail}</p>
              </div>
              <button class="btn btn-primary" data-evt-choice="${idx}">Choose Policy</button>
            </div>
          `,
          )
          .join('')}
      </div>
    `;

    this.modalBody.querySelectorAll<HTMLButtonElement>('[data-evt-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.evtChoice) as 0 | 1;
        gameStore.resolveHistoricalEvent(idx);
      });
    });
  }

  private renderHelpModal(): void {
    this.modalSubtitle.textContent = 'NEGOTIATOR HANDBOOK (1980–1989)';
    this.modalTitle.textContent = 'How to Play Solidarity Shipyard 1980';

    this.modalBody.innerHTML = `
      <div class="cards-row">
        <div class="action-card">
          <h3>1. Move &amp; Interact</h3>
          <p>Use <strong>WASD / Arrow Keys</strong> + <strong>E</strong>, click/tap anywhere in the courtyard to walk, or tap any bottom station button to walk straight there.</p>
        </div>
        <div class="action-card">
          <h3>2. Smuggle Ink &amp; Print</h3>
          <p>Dispatch hidden cargo at the <strong>Harbor Dock</strong> to get Ink past roadblocks. Use the <strong>Underground Press</strong> to print Leaflets &amp; boost Solidarity.</p>
        </div>
        <div class="action-card">
          <h3>3. Vet Gate #2 Visitors</h3>
          <p>When a red alert appears on <strong>Gate #2</strong>, inspect the visitor's clues and ask a follow-up question. Share leaflets with genuine allies; turn away informants!</p>
        </div>
        <div class="action-card">
          <h3>4. 21 Demands &amp; 1989 Win</h3>
          <p>Ratify demands on the <strong>Plywood Board</strong> for Bargaining Chips. Keep <strong>Provocation &lt; 100%</strong> via Canteen Forums, then sign all 3 <strong>1989 Round Table Accords</strong>!</p>
        </div>
      </div>
    `;
  }

  private renderEnding(snap: GameStateSnapshot): void {
    const end = snap.ending!;
    (document.getElementById('ending-kicker') as HTMLElement).textContent = end.victory
      ? 'JUNE 1989 • PEACEFUL DEMOCRATIC REFORM'
      : `SHIPYARD ARCHIVE • ${snap.dateLabel}`;
    (document.getElementById('ending-title') as HTMLElement).textContent = end.title;
    (document.getElementById('ending-summary') as HTMLElement).textContent = end.summary;

    const statsEl = document.getElementById('ending-stats') as HTMLElement;
    statsEl.innerHTML = `
      <div class="pillar"><strong>Demands Ratified</strong>${snap.ratifiedDemandIds.length} / 21 on Plywood Board</div>
      <div class="pillar"><strong>Civic Solidarity</strong>${snap.solidarity}% &bull; Score: ${snap.score}</div>
      <div class="pillar"><strong>Underground Record</strong>${snap.stats.leafletsPrinted} Leaflets &bull; ${snap.stats.informantsRejected} Informants Blocked</div>
    `;
  }
}

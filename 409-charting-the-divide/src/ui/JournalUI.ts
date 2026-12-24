import { EXPEDITION_STAGES, formatExpeditionDate, SNOW_DEADLINE_DAY } from '../data/expeditionData';
import type { ExpeditionState, ForkBranch, StageDefinition, TradeOffer } from '../types';

export interface JournalUICallbacks {
  onStart: () => void;
  onRestart: () => void;
  onToggleMute: () => void;
  onOpenJournal: (tab?: ExpeditionState['journalTab']) => void;
  onCloseJournal: () => void;
  onChooseFork: (branch: ForkBranch) => void;
  onTrade: (offer: TradeOffer) => void;
  onShareCampfire: () => void;
  onPressFlora: (floraId: string) => void;
  onSketchWildlife: (wildlifeId: string) => void;
  onStartMinigame: (type: 'flood' | 'insects' | 'sketch_rodent' | 'celestial') => void;
  onCompleteCelestial: (accuracyBonus: number, readingLat: string) => void;
  onSkipInsectsWithSmoke: () => void;
  onAdvanceStage: () => void;
}

export class JournalUI {
  private root: HTMLElement;
  private cb: JournalUICallbacks;
  private lastRenderHash = '';
  private selectedBranchId: string | null = null;
  private sextantAngle = 22;

  constructor(root: HTMLElement, callbacks: JournalUICallbacks) {
    this.root = root;
    this.cb = callbacks;
  }

  render(state: ExpeditionState, force = false): void {
    const hash = JSON.stringify({
      screen: state.screen,
      stageIndex: state.stageIndex,
      day: state.day,
      rations: state.rations,
      morale: state.morale,
      trust: state.trust,
      iron: state.ironTools,
      beads: state.tradeBeads,
      canoes: state.canoes,
      horses: state.horses,
      guide: state.hasLocalGuide,
      acc: state.journalAccuracy,
      completed: state.stageCompleted,
      journalOpen: state.journalOpen,
      journalTab: state.journalTab,
      unread: state.unreadJournalCount,
      banner: state.statusBanner,
      mg: state.activeMinigame
        ? `${state.activeMinigame.type}:${state.activeMinigame.progress}:${Math.ceil(state.activeMinigame.timeRemaining)}`
        : null,
      muted: state.muted,
      selectedBranch: this.selectedBranchId,
      sextant: this.sextantAngle,
      botCount: state.botanicals.filter((b) => b.collected).length,
      wildCount: state.wildlife.filter((w) => w.sketched).length,
      celCount: state.celestialReadings.length,
      camp: state.campfireSharedAtStage[EXPEDITION_STAGES[state.stageIndex]?.id ?? ''],
      trades: Object.keys(state.tradesCompleted).length,
      forkDone: state.forkResolvedAtStage[EXPEDITION_STAGES[state.stageIndex]?.id ?? ''],
    });

    if (!force && hash === this.lastRenderHash) return;
    this.lastRenderHash = hash;

    if (state.screen === 'title') {
      this.renderTitle(state);
      return;
    }

    if (state.screen === 'victory' || state.screen === 'gameover') {
      this.renderEndScreen(state);
      return;
    }

    this.renderPlaying(state);
  }

  private renderTitle(state: ExpeditionState): void {
    this.root.innerHTML = `
      <div class="title-backdrop">
        <div class="title-folio">
          <div class="title-seal">
            <img src="assets/sprites/compass_rose.png" alt="Compass Rose" />
          </div>
          <div class="title-kicker">1804 – 1805 · Field Cartography Expedition</div>
          <h1 class="title-heading">Charting the Divide</h1>
          <p class="title-sub">
            Navigate the Missouri watershed by hydrological clues, press western flora, sketch elusive wildlife, and trade peacefully with Plains &amp; Plateau nations before winter snows close the Bitterroot Pass.
          </p>
          <div class="title-actions">
            <button id="btn-start" class="btn-primary btn-lg">Begin Expedition</button>
            <button id="btn-title-mute" class="btn-secondary">${state.muted ? '🔇 Sound Off' : '🔊 Sound On'}</button>
          </div>
        </div>
      </div>
    `;

    this.root.querySelector('#btn-start')?.addEventListener('click', () => this.cb.onStart());
    this.root.querySelector('#btn-title-mute')?.addEventListener('click', () => this.cb.onToggleMute());
  }

  private renderPlaying(state: ExpeditionState): void {
    const stage = EXPEDITION_STAGES[state.stageIndex] ?? EXPEDITION_STAGES[0];
    const dateInfo = formatExpeditionDate(state.day);
    const daysToSnow = Math.max(0, SNOW_DEADLINE_DAY - state.day);
    const snowUrgent = daysToSnow <= 28 && state.stageIndex < 7;

    const transportBadge =
      state.horses > 0
        ? `🐎 ${state.horses} Horses`
        : `🛶 ${state.canoes} Canoes`;

    this.root.innerHTML = `
      <div class="hud-layer">
        <header class="hud-bar">
          <div class="hud-group">
            <div class="hud-pill hud-date ${snowUrgent ? 'hud-urgent' : ''}">
              <span class="hud-label">${dateInfo.season}</span>
              <strong>${dateInfo.label}</strong>
              ${state.stageIndex < 7 ? `<span class="hud-snow">❄ ${daysToSnow}d to Snow</span>` : '<span class="hud-snow-safe">✓ Divide Cleared</span>'}
            </div>
            <div class="hud-pill" title="Expedition Rations">
              <span class="hud-label">Rations</span>
              <strong>${state.rations}d</strong>
            </div>
            <div class="hud-pill" title="Crew Morale">
              <span class="hud-label">Morale</span>
              <strong>${state.morale}%</strong>
            </div>
            <div class="hud-pill" title="Diplomatic Trust">
              <span class="hud-label">Trust</span>
              <strong>${state.trust}</strong>
            </div>
            <div class="hud-pill hud-goods">
              <span>${transportBadge}</span>
              <span>⚒ ${state.ironTools}</span>
              <span>📿 ${state.tradeBeads}</span>
            </div>
          </div>
          <div class="hud-actions">
            <button id="btn-journal" class="btn-journal">
              📖 Journal ${state.unreadJournalCount > 0 ? `<span class="badge">${state.unreadJournalCount}</span>` : ''}
            </button>
            <button id="btn-mute" class="btn-icon" aria-label="Toggle Sound">${state.muted ? '🔇' : '🔊'}</button>
          </div>
        </header>

        ${state.statusBanner ? `<div class="status-toast">${state.statusBanner}</div>` : ''}

        ${state.activeMinigame ? this.renderMinigameBanner(state) : this.renderStageDrawer(state, stage)}

        ${state.journalOpen ? this.renderJournalModal(state) : ''}
      </div>
    `;

    this.bindPlayingEvents(state, stage);
  }

  private renderMinigameBanner(state: ExpeditionState): string {
    const mg = state.activeMinigame!;
    if (mg.type === 'celestial') {
      const stage = EXPEDITION_STAGES[state.stageIndex];
      const target = stage.celestialTargetDeg ?? 46;
      const diff = Math.abs(this.sextantAngle - target);
      const aligned = diff <= 3;

      return `
        <section class="folio-card celestial-card">
          <div class="folio-header">
            <div>
              <div class="folio-kicker">Celestial Navigation · ${stage.celestialStarName ?? 'Polaris'}</div>
              <h2>Align the Brass Sextant</h2>
            </div>
            <span class="pill-tag">Target: ${target}° N</span>
          </div>
          <p class="folio-text">Adjust the sextant arc until the brass vernier matches the star's elevation (${target}° N) to lock our watershed coordinates.</p>
          <div class="sextant-controls">
            <button id="btn-sex-minus" class="btn-secondary">−5°</button>
            <input id="sextant-slider" type="range" min="15" max="75" value="${this.sextantAngle}" />
            <button id="btn-sex-plus" class="btn-secondary">+5°</button>
            <strong class="sextant-readout ${aligned ? 'aligned' : ''}">${this.sextantAngle}° N</strong>
          </div>
          <div class="folio-footer">
            <button id="btn-sex-lock" class="btn-primary">${aligned ? '✓ Lock Exact Bearing' : 'Record Bearing'}</button>
          </div>
        </section>
      `;
    }

    const pct = Math.min(100, Math.round((mg.progress / mg.target) * 100));
    return `
      <section class="minigame-bar">
        <div class="mg-info">
          <strong>${mg.title}</strong>
          <span>${mg.instruction}</span>
        </div>
        <div class="mg-meter">
          <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${pct}%"></div></div>
          <span class="mg-count">${mg.progress}/${mg.target} · ${Math.max(0, Math.ceil(mg.timeRemaining))}s</span>
        </div>
        ${
          mg.type === 'insects'
            ? `<button id="btn-smudge" class="btn-secondary btn-sm">Burn Sage Smudge (1d)</button>`
            : ''
        }
      </section>
    `;
  }

  private renderStageDrawer(state: ExpeditionState, stage: StageDefinition): string {
    const nextStage = EXPEDITION_STAGES[state.stageIndex + 1];
    const forkDone = !!state.forkResolvedAtStage[stage.id];
    const campDone = !!state.campfireSharedAtStage[stage.id];
    const flora = stage.floraId ? state.botanicals.find((b) => b.id === stage.floraId) : null;
    const wildlife = stage.wildlifeId ? state.wildlife.find((w) => w.id === stage.wildlifeId) : null;

    let bodyHtml = '';

    // 1. River Fork Hydrological Deduction
    if (stage.forkBranches && !forkDone) {
      if (!this.selectedBranchId || !stage.forkBranches.some((b) => b.id === this.selectedBranchId)) {
        this.selectedBranchId = stage.forkBranches[0].id;
      }
      const inspected = stage.forkBranches.find((b) => b.id === this.selectedBranchId) ?? stage.forkBranches[0];

      bodyHtml = `
        <div class="fork-tabs">
          ${stage.forkBranches
            .map(
              (b) => `
              <button class="fork-tab ${b.id === inspected.id ? 'active' : ''}" data-branch="${b.id}">
                ${b.name}
              </button>
            `
            )
            .join('')}
        </div>
        <div class="clue-grid">
          <div><span class="clue-key">Current:</span> ${inspected.clues.current}</div>
          <div><span class="clue-key">Sediment:</span> ${inspected.clues.sediment}</div>
          <div><span class="clue-key">Water Temp:</span> ${inspected.clues.temperature}</div>
          <div><span class="clue-key">Channel Angle:</span> ${inspected.clues.angle}</div>
          <div class="clue-wide"><span class="clue-key">Bank Ecology:</span> ${inspected.clues.ecology}</div>
        </div>
        <div class="guide-note">
          <img src="assets/sprites/guide_portrait.png" alt="Shoshone Guide" />
          <p><strong>Taya's Field Insight:</strong> ${inspected.guideHint}</p>
        </div>
        <div class="folio-footer">
          <button id="btn-choose-branch" class="btn-primary">Chart &amp; Take ${inspected.name}</button>
        </div>
      `;
    } else if (stage.eventType === 'diplomacy' && stage.tradeOffers) {
      // 2. Diplomacy, Trade & Ceremonial Campfire
      bodyHtml = `
        <div class="guide-note">
          <img src="assets/sprites/guide_portrait.png" alt="Shoshone Interpreter" />
          <p>${stage.journalEntry}</p>
        </div>
        <div class="trade-grid">
          ${stage.tradeOffers
            .map((offer) => {
              const done = !!state.tradesCompleted[offer.id];
              const have = offer.costType === 'iron' ? state.ironTools : state.tradeBeads;
              const canAfford = !done && have >= offer.costAmount;
              const costLabel = offer.costType === 'iron' ? `⚒ ${offer.costAmount} Iron` : `📿 ${offer.costAmount} Beads`;
              return `
                <div class="trade-item ${done ? 'done' : ''}">
                  <div>
                    <strong>${offer.title}</strong>
                    <div class="trade-desc">${offer.description}</div>
                  </div>
                  <button class="btn-secondary btn-sm btn-trade" data-offer="${offer.id}" ${canAfford ? '' : 'disabled'}>
                    ${done ? '✓ Traded' : costLabel}
                  </button>
                </div>
              `;
            })
            .join('')}
        </div>
        <div class="folio-footer">
          <button id="btn-campfire" class="btn-secondary" ${campDone ? 'disabled' : ''}>
            ${campDone ? '🔥 Meal Shared (+Trust)' : '🔥 Share Campfire Meal (-2 Rations, +Trust & Morale)'}
          </button>
          ${nextStage ? `<button id="btn-advance" class="btn-primary">Depart for ${nextStage.name} →</button>` : ''}
        </div>
      `;
    } else {
      // 3. Standard stage / Fieldwork actions (flora, wildlife, sextant, travel)
      const actions: string[] = [];

      if (flora && !flora.collected) {
        actions.push(`<button id="btn-flora" class="btn-secondary">🌿 Press ${flora.commonName}</button>`);
      }
      if (wildlife && !wildlife.sketched) {
        if (wildlife.id === 'prairie_dog') {
          actions.push(`<button id="btn-sketch-rodent" class="btn-secondary">✏ Sketch Burrowing Prairie Dog</button>`);
        } else {
          actions.push(`<button id="btn-sketch-wildlife" class="btn-secondary">✏ Sketch ${wildlife.commonName}</button>`);
        }
      }
      if (stage.celestialTargetDeg && !state.celestialReadings.some((r) => r.stageName === stage.name)) {
        actions.push(`<button id="btn-celestial" class="btn-secondary">🧭 Take Sextant Reading</button>`);
      }

      if (state.stageCompleted && nextStage) {
        const estDays = Math.max(
          6,
          nextStage.travelDays - (state.hasLocalGuide ? 3 : 0) - (nextStage.transport === 'horse' && state.horses >= 4 ? 4 : 0)
        );
        actions.push(`<button id="btn-advance" class="btn-primary">Travel to ${nextStage.name} (~${estDays}d) →</button>`);
      }

      bodyHtml = `
        <p class="folio-text">${stage.journalEntry}</p>
        <div class="folio-footer">${actions.join('')}</div>
      `;
    }

    return `
      <section class="folio-card">
        <div class="folio-header">
          <div>
            <div class="folio-kicker">Stage ${stage.index + 1} of ${EXPEDITION_STAGES.length} · ${stage.subtitle}</div>
            <h2>${stage.name}</h2>
          </div>
          <span class="pill-tag">Map Accuracy ${state.journalAccuracy}%</span>
        </div>
        ${bodyHtml}
      </section>
    `;
  }

  private renderJournalModal(state: ExpeditionState): string {
    const tab = state.journalTab;
    let content = '';

    if (tab === 'watershed') {
      content = `
        <div class="journal-list">
          ${EXPEDITION_STAGES.filter((s) => s.index <= state.stageIndex)
            .map(
              (s) => `
              <div class="journal-entry-row">
                <strong>${s.index + 1}. ${s.name}</strong> <em>(${s.subtitle})</em>
                <p>${s.journalEntry}</p>
              </div>
            `
            )
            .join('')}
        </div>
      `;
    } else if (tab === 'botanical') {
      content = `
        <div class="plate-grid">
          ${state.botanicals
            .map(
              (b) => `
              <div class="plate-card ${b.collected ? 'unlocked' : 'locked'}">
                ${b.collected ? `<img src="${b.spritePath}" alt="${b.commonName}" />` : `<div class="plate-placeholder">Unpressed Specimen</div>`}
                <strong>${b.collected ? b.commonName : 'Undiscovered Flora'}</strong>
                <em>${b.collected ? b.latinName : b.location}</em>
                <p>${b.collected ? b.notes : 'Press specimens along riverbanks and alpine meadows to add them here.'}</p>
              </div>
            `
            )
            .join('')}
        </div>
      `;
    } else if (tab === 'wildlife') {
      content = `
        <div class="plate-grid">
          ${state.wildlife
            .map(
              (w) => `
              <div class="plate-card ${w.sketched ? 'unlocked' : 'locked'}">
                ${w.sketched ? `<img src="${w.spritePath}" alt="${w.commonName}" />` : `<div class="plate-placeholder">Uncharted Fauna</div>`}
                <strong>${w.sketched ? w.commonName : 'Elusive Wildlife'}</strong>
                <em>${w.sketched ? w.latinName : w.location}</em>
                <p>${w.sketched ? w.notes : 'Spot and sketch western fauna along riverbanks and passes.'}</p>
              </div>
            `
            )
            .join('')}
        </div>
      `;
    } else {
      content = `
        <div class="journal-list">
          <div class="journal-entry-row">
            <strong>Diplomatic Standing &amp; Trust: ${state.trust} / 100</strong>
            <p>Iron Tools: ${state.ironTools} · Glass Trade Beads: ${state.tradeBeads} · Canoes: ${state.canoes} · Winter Horses: ${state.horses}</p>
          </div>
          ${
            state.celestialReadings.length === 0
              ? `<p class="muted-note">No celestial sextant bearings logged yet. Take readings at Great Falls and the Columbia Gorge to boost map accuracy.</p>`
              : state.celestialReadings
                  .map(
                    (r) => `
                    <div class="journal-entry-row">
                      <strong>${r.stageName} — ${r.starName}</strong>
                      <p>Recorded Latitude: ${r.latitude} (+${r.accuracyBonus}% Cartographic Accuracy)</p>
                    </div>
                  `
                  )
                  .join('')
          }
        </div>
      `;
    }

    return `
      <div class="journal-overlay" id="journal-backdrop">
        <div class="leather-journal">
          <div class="journal-top">
            <div>
              <div class="folio-kicker">Leather Field Journal · Accuracy ${state.journalAccuracy}%</div>
              <h2>Watershed &amp; Naturalist Ledger</h2>
            </div>
            <button id="btn-close-journal" class="btn-secondary btn-sm">✕ Close</button>
          </div>
          <nav class="journal-tabs">
            <button class="jtab ${tab === 'watershed' ? 'active' : ''}" data-tab="watershed">Watershed</button>
            <button class="jtab ${tab === 'botanical' ? 'active' : ''}" data-tab="botanical">Botanical (${state.botanicals.filter((b) => b.collected).length}/${state.botanicals.length})</button>
            <button class="jtab ${tab === 'wildlife' ? 'active' : ''}" data-tab="wildlife">Wildlife (${state.wildlife.filter((w) => w.sketched).length}/${state.wildlife.length})</button>
            <button class="jtab ${tab === 'celestial' ? 'active' : ''}" data-tab="celestial">Celestial &amp; Trade</button>
          </nav>
          <div class="journal-body">${content}</div>
        </div>
      </div>
    `;
  }

  private renderEndScreen(state: ExpeditionState): void {
    const isWin = state.screen === 'victory';
    const dateInfo = formatExpeditionDate(state.day);
    const specimens =
      state.botanicals.filter((b) => b.collected).length +
      state.wildlife.filter((w) => w.sketched).length;

    const rank =
      state.score >= 850
        ? 'Master Royal Cartographer'
        : state.score >= 650
        ? 'Chief Watershed Naturalist'
        : 'Frontier Surveyor';

    this.root.innerHTML = `
      <div class="title-backdrop">
        <div class="title-folio end-folio">
          <div class="title-kicker">${isWin ? 'Expedition Complete · ' + dateInfo.label : 'Expedition Halted · ' + dateInfo.label}</div>
          <h1 class="title-heading">${isWin ? 'Ocean in View!' : 'Stranded in the Wild'}</h1>
          <p class="title-sub">
            ${
              isWin
                ? 'Your party reached the Pacific Coast with a complete watershed chart from St. Louis over the Continental Divide.'
                : state.failureReason
            }
          </p>
          <div class="summary-stats">
            <div><span>Days Elapsed</span><strong>${state.day}</strong></div>
            <div><span>Map Accuracy</span><strong>${state.journalAccuracy}%</strong></div>
            <div><span>Specimens</span><strong>${specimens} / 4</strong></div>
            <div><span>Trust</span><strong>${state.trust}</strong></div>
            <div><span>Score</span><strong>${state.score}</strong></div>
            <div><span>Rank</span><strong>${isWin ? rank : 'Expedition Lost'}</strong></div>
          </div>
          <div class="title-actions">
            <button id="btn-restart" class="btn-primary btn-lg">${isWin ? 'Chart New Expedition' : 'Restart Expedition'}</button>
          </div>
        </div>
      </div>
    `;

    this.root.querySelector('#btn-restart')?.addEventListener('click', () => this.cb.onRestart());
  }

  private bindPlayingEvents(state: ExpeditionState, stage: StageDefinition): void {
    this.root.querySelector('#btn-journal')?.addEventListener('click', () => this.cb.onOpenJournal());
    this.root.querySelector('#btn-mute')?.addEventListener('click', () => this.cb.onToggleMute());
    this.root.querySelector('#btn-close-journal')?.addEventListener('click', () => this.cb.onCloseJournal());

    this.root.querySelector('#journal-backdrop')?.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).id === 'journal-backdrop') {
        this.cb.onCloseJournal();
      }
    });

    this.root.querySelectorAll<HTMLButtonElement>('.jtab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab as ExpeditionState['journalTab'];
        this.cb.onOpenJournal(tab);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('.fork-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedBranchId = btn.dataset.branch ?? null;
        this.render(state, true);
      });
    });

    this.root.querySelector('#btn-choose-branch')?.addEventListener('click', () => {
      const branch = stage.forkBranches?.find((b) => b.id === this.selectedBranchId) ?? stage.forkBranches?.[0];
      if (branch) {
        this.selectedBranchId = null;
        this.cb.onChooseFork(branch);
      }
    });

    this.root.querySelectorAll<HTMLButtonElement>('.btn-trade').forEach((btn) => {
      btn.addEventListener('click', () => {
        const offer = stage.tradeOffers?.find((o) => o.id === btn.dataset.offer);
        if (offer) this.cb.onTrade(offer);
      });
    });

    this.root.querySelector('#btn-campfire')?.addEventListener('click', () => this.cb.onShareCampfire());

    this.root.querySelector('#btn-flora')?.addEventListener('click', () => {
      if (stage.floraId) this.cb.onPressFlora(stage.floraId);
    });

    this.root.querySelector('#btn-sketch-rodent')?.addEventListener('click', () => {
      this.cb.onStartMinigame('sketch_rodent');
    });

    this.root.querySelector('#btn-sketch-wildlife')?.addEventListener('click', () => {
      if (stage.wildlifeId) this.cb.onSketchWildlife(stage.wildlifeId);
    });

    this.root.querySelector('#btn-celestial')?.addEventListener('click', () => {
      this.sextantAngle = 26;
      this.cb.onStartMinigame('celestial');
    });

    this.root.querySelector('#btn-smudge')?.addEventListener('click', () => {
      this.cb.onSkipInsectsWithSmoke();
    });

    this.root.querySelector('#btn-advance')?.addEventListener('click', () => this.cb.onAdvanceStage());

    // Sextant slider & buttons
    const slider = this.root.querySelector<HTMLInputElement>('#sextant-slider');
    if (slider) {
      slider.addEventListener('input', () => {
        this.sextantAngle = Number(slider.value);
        this.render(state, true);
      });
    }
    this.root.querySelector('#btn-sex-minus')?.addEventListener('click', () => {
      this.sextantAngle = Math.max(15, this.sextantAngle - 5);
      this.render(state, true);
    });
    this.root.querySelector('#btn-sex-plus')?.addEventListener('click', () => {
      this.sextantAngle = Math.min(75, this.sextantAngle + 5);
      this.render(state, true);
    });
    this.root.querySelector('#btn-sex-lock')?.addEventListener('click', () => {
      const target = stage.celestialTargetDeg ?? 46;
      const diff = Math.abs(this.sextantAngle - target);
      const bonus = diff <= 3 ? 12 : diff <= 8 ? 7 : 3;
      this.cb.onCompleteCelestial(bonus, `${this.sextantAngle}° 14' N`);
    });
  }
}

import type { RoundtableAudio } from '../audio';
import type { RoundtableSim } from '../engine/RoundtableSim';
import { bus } from '../events';
import type { DelegationId, GameStateSnapshot, PolicyClause } from '../types';

function formatDelta(label: string, val: number): string {
  if (val === 0) return '';
  const sign = val > 0 ? '+' : '';
  const cls = val > 0 ? 'pos' : 'neg';
  return `<span class="chip ${cls}">${sign}${val} ${label}</span>`;
}

function formatReaction(shortName: string, val: number): string {
  if (val === 0) return `<span>${shortName} 0</span>`;
  const sign = val > 0 ? '+' : '';
  const cls = val > 0 ? 'react-pos' : 'react-neg';
  return `<span>${shortName} <strong class="${cls}">${sign}${val}</strong></span>`;
}

export class OverlayUI {
  private root: HTMLElement;
  private sim: RoundtableSim;
  private audio: RoundtableAudio;
  private sceneReady = false;
  private ledgerOpen = false;
  private lastSnap: GameStateSnapshot;

  constructor(root: HTMLElement, sim: RoundtableSim, audio: RoundtableAudio) {
    this.root = root;
    this.sim = sim;
    this.audio = audio;
    this.lastSnap = sim.getSnapshot();

    bus.on('scene:ready', () => {
      this.sceneReady = true;
      this.render(this.lastSnap);
    });

    bus.on('state:changed', (snap) => {
      this.lastSnap = snap;
      this.render(snap);
    });

    this.render(this.lastSnap);
  }

  public render(snap: GameStateSnapshot): void {
    if (snap.screen === 'title') {
      this.renderTitle();
      return;
    }

    const scenario = this.sim.getCurrentScenario();
    const unityCrit = snap.meters.unity <= 25 ? 'critical' : 'unity';
    const portsCrit = snap.meters.ports <= 25 ? 'critical' : 'ports';
    const trustCrit = snap.meters.trust <= 25 ? 'critical' : 'trust';

    const harmonyClass = snap.harmonyStreak >= 2 ? 'harmony-pill' : 'harmony-pill inactive';
    const harmonyLabel =
      snap.harmonyStreak >= 2 ? `Harmony ×${snap.harmonyStreak}` : `Harmony ${snap.harmonyStreak}`;

    const outsideHtml = scenario.outsideEvent
      ? `
      <div id="outside-banner" class="interactive ${
        scenario.outsideEvent.type === 'strike'
          ? 'crisis'
          : scenario.outsideEvent.type === 'foreign'
          ? 'foreign'
          : ''
      }">
        <div class="banner-tag">${scenario.outsideEvent.tag}</div>
        <div class="banner-title">${scenario.outsideEvent.title}</div>
        <div class="banner-desc">${scenario.outsideEvent.description}</div>
      </div>`
      : '<div></div>';

    const dossierHtml = this.buildDossierHtml(snap);

    const rightPanelContent = snap.awaitingNextRound && snap.lastOutcome
      ? this.buildOutcomeHtml(snap)
      : this.buildDraftingHtml(snap);

    const ledgerModalHtml = this.ledgerOpen ? this.buildLedgerModalHtml(snap) : '';
    const legacyModalHtml = snap.screen === 'gameover' && snap.legacy ? this.buildLegacyModalHtml(snap) : '';

    this.root.innerHTML = `
      <header id="hud-bar" class="interactive">
        <div class="hud-left">
          <div class="year-badge">
            <span class="year-val">${snap.year}</span>
            <span class="round-val">Round ${snap.round}/${snap.totalRounds}</span>
          </div>
          <div class="${harmonyClass}" title="Consecutive rounds honoring mutual federalism">${harmonyLabel}</div>
        </div>

        <div class="hud-meters">
          <div class="meter-box">
            <div class="meter-head">
              <span>National Unity</span>
              <span class="meter-val ${snap.meters.unity <= 25 ? 'danger' : ''}">${snap.meters.unity}</span>
            </div>
            <div class="meter-track"><div class="meter-fill ${unityCrit}" style="width:${snap.meters.unity}%"></div></div>
          </div>

          <div class="meter-box">
            <div class="meter-head">
              <span>Rice Ports</span>
              <span class="meter-val ${snap.meters.ports <= 25 ? 'danger' : ''}">${snap.meters.ports}</span>
            </div>
            <div class="meter-track"><div class="meter-fill ${portsCrit}" style="width:${snap.meters.ports}%"></div></div>
          </div>

          <div class="meter-box">
            <div class="meter-head">
              <span>Public Trust</span>
              <span class="meter-val ${snap.meters.trust <= 25 ? 'danger' : ''}">${snap.meters.trust}</span>
            </div>
            <div class="meter-track"><div class="meter-fill ${trustCrit}" style="width:${snap.meters.trust}%"></div></div>
          </div>
        </div>

        <div class="hud-actions">
          <button id="btn-ledger" class="btn-hud" type="button" title="View signed accords">Accords (${snap.signedAccords.length})</button>
          <button id="btn-mute" class="btn-hud" type="button" aria-label="Toggle Audio">${snap.muted ? 'Muted' : 'Sound'}</button>
        </div>
      </header>

      <main id="play-workspace">
        <section id="map-overlay-zone">
          ${outsideHtml}
          ${dossierHtml}
        </section>

        <aside id="accord-panel" class="interactive">
          ${rightPanelContent}
        </aside>
      </main>

      ${ledgerModalHtml}
      ${legacyModalHtml}
    `;

    this.bindPlayListeners();
  }

  private renderTitle(): void {
    const readyAttr = this.sceneReady ? '' : 'disabled';
    const btnText = this.sceneReady ? 'Convene Roundtable' : 'Preparing Map…';
    const isCoarse = window.matchMedia?.('(pointer: coarse)')?.matches;
    const hintText = isCoarse
      ? 'Tap regional seals on the map to inspect delegations, then draft constitutional accords.'
      : 'Click regional seals on the map to inspect delegations, or press 1–3 to enact clauses.';

    this.root.innerHTML = `
      <div id="title-screen">
        <div class="title-card">
          <div class="title-era">Postwar Southeast Asia · 1945–1957</div>
          <h1 class="title-heading">Delta Unity Roundtable</h1>
          <p class="title-desc">
            Mediate across upland frontier councils, river-delta lowlands, and straits maritime guilds to build an inclusive multi-ethnic federation, rebuild postwar rice ports, and secure peaceful sovereignty.
          </p>
          <div class="title-pillars">
            <div class="pillar-chip"><strong>Mutual Federalism</strong>Honor autonomy pledges for Harmony bonuses</div>
            <div class="pillar-chip"><strong>Rice Port Recovery</strong>Mediate dock strikes &amp; restore river trade</div>
            <div class="pillar-chip"><strong>Sovereign Stand</strong>Expose hidden terms from foreign envoys</div>
          </div>
          <button id="btn-start" class="btn-primary" type="button" ${readyAttr}>${btnText}</button>
          <div class="title-hint">${hintText}</div>
        </div>
      </div>
    `;

    const startBtn = this.root.querySelector<HTMLButtonElement>('#btn-start');
    startBtn?.addEventListener('click', () => {
      if (!this.sceneReady) return;
      void this.audio.unlockAndStart().then(() => this.audio.playParchment());
      this.sim.startNewGame();
    });
  }

  private buildDossierHtml(snap: GameStateSnapshot): string {
    if (!snap.focusedSeal) {
      return `<div class="map-tip">Tip: Tap any emerald-gold seal on the map to inspect its delegation.</div>`;
    }

    if (snap.focusedSeal === 'foreign') {
      const scenario = this.sim.getCurrentScenario();
      return `
        <div id="delegation-dossier" class="interactive">
          <div class="dossier-top">
            <span class="dossier-name">Uninvited Foreign Envoy</span>
            <span class="dossier-trust low">${snap.foreignTermsExposed ? 'Terms Exposed' : 'Unverified'}</span>
            <button id="btn-close-dossier" class="dossier-close" type="button" aria-label="Close">×</button>
          </div>
          <div class="dossier-meta">
            ${snap.foreignTermsExposed ? scenario.foreignHiddenTerms : scenario.foreignInitialClaim}
          </div>
        </div>
      `;
    }

    const del = snap.delegations[snap.focusedSeal as DelegationId];
    const trustCls = del.trust < 45 ? 'low' : '';
    return `
      <div id="delegation-dossier" class="interactive">
        <div class="dossier-top">
          <span class="dossier-name">${del.name}</span>
          <span class="dossier-trust ${trustCls}">Trust ${del.trust}%${del.autonomyHonored ? ' · Autonomy Honored' : ''}</span>
          <button id="btn-close-dossier" class="dossier-close" type="button" aria-label="Close">×</button>
        </div>
        <div class="dossier-meta">
          <strong>${del.regionLabel}:</strong> ${del.coreDemand}<br />
          <em>Status:</em> ${del.statusNote}
        </div>
      </div>
    `;
  }

  private buildDraftingHtml(snap: GameStateSnapshot): string {
    const scenario = this.sim.getCurrentScenario();
    let foreignHtml = '';
    if (scenario.hasForeignEnvoy) {
      if (snap.foreignTermsExposed) {
        foreignHtml = `
          <div class="foreign-dossier-box">
            <p><strong>${scenario.foreignHiddenTerms}</strong></p>
          </div>
        `;
      } else {
        foreignHtml = `
          <div class="foreign-dossier-box">
            <p>${scenario.foreignInitialClaim}</p>
            <button id="btn-inspect-foreign" class="btn-investigate" type="button">Inspect Hidden Terms (Free)</button>
          </div>
        `;
      }
    }

    const clausesHtml = scenario.clauses.map((c, idx) => this.buildClauseCardHtml(c, idx)).join('');

    return `
      <div class="issue-header">
        <div class="issue-kicker">${scenario.kicker}</div>
        <h2 class="issue-title">${scenario.title}</h2>
        <p class="issue-brief">${scenario.briefing}</p>
      </div>
      ${foreignHtml}
      <div class="clauses-list">
        ${clausesHtml}
      </div>
    `;
  }

  private buildClauseCardHtml(c: PolicyClause, idx: number): string {
    const tagCls = c.tagStyle === 'federal' ? '' : c.tagStyle === 'caution' ? 'caution' : 'risk';
    const chips = [
      formatDelta('Unity', c.meterDelta.unity),
      formatDelta('Ports', c.meterDelta.ports),
      formatDelta('Trust', c.meterDelta.trust),
    ]
      .filter(Boolean)
      .join('');

    const reactions = [
      formatReaction('Highlands', c.delegationDelta.upland),
      formatReaction('Delta', c.delegationDelta.delta),
      formatReaction('Maritime', c.delegationDelta.maritime),
    ].join(' · ');

    return `
      <button class="clause-card" type="button" data-clause-id="${c.id}">
        <div class="clause-top">
          <span class="clause-title">${idx + 1}. ${c.title}</span>
          <span class="clause-tag ${tagCls}">${c.tag}</span>
        </div>
        <div class="clause-summary">${c.summary}</div>
        <div class="clause-impacts">${chips}</div>
        <div class="clause-reactions">${reactions}</div>
      </button>
    `;
  }

  private buildOutcomeHtml(snap: GameStateSnapshot): string {
    const outcome = snap.lastOutcome!;
    const chips = [
      formatDelta('Unity', outcome.meterDeltaApplied.unity),
      formatDelta('Ports', outcome.meterDeltaApplied.ports),
      formatDelta('Trust', outcome.meterDeltaApplied.trust),
    ]
      .filter(Boolean)
      .join('');

    const harmonyNote =
      outcome.harmonyBonusApplied > 0
        ? `<div class="harmony-bonus-note">Federation Harmony Bonus (×${outcome.harmonyStreak}): +${outcome.harmonyBonusApplied} Unity &amp; +${Math.ceil(outcome.harmonyBonusApplied / 2)} Rice Ports!</div>`
        : '';

    const nextLabel = snap.round >= snap.totalRounds ? 'Seal 1957 Legacy →' : 'Next Round →';

    return `
      <div class="outcome-box">
        <div class="outcome-kicker">Accord Sealed · ${outcome.year}</div>
        <h2 class="outcome-title">${outcome.clause.title}</h2>
        <p class="outcome-text">${outcome.clause.outcomeText}</p>
        <div class="clause-impacts">${chips}</div>
        ${harmonyNote}
        <button id="btn-next-round" class="btn-primary" type="button">${nextLabel}</button>
      </div>
    `;
  }

  private buildLedgerModalHtml(snap: GameStateSnapshot): string {
    const rows =
      snap.signedAccords.length === 0
        ? `<div class="ledger-row"><span>No constitutional accords signed yet.</span></div>`
        : snap.signedAccords
            .map(
              (a) => `
            <div class="ledger-row">
              <span class="ledger-year">${a.year}</span>
              <span><strong>${a.clauseTitle}</strong> (${a.issueTitle})</span>
            </div>`
            )
            .join('');

    return `
      <div class="modal-backdrop" id="ledger-modal">
        <div class="modal-card">
          <div class="legacy-rank">Roundtable Archives · 1945–1957</div>
          <h2 class="legacy-title">Signed Constitutional Accords</h2>
          <div class="accords-ledger">${rows}</div>
          <div class="modal-footer">
            <button id="btn-close-ledger" class="btn-primary" type="button">Return to Table</button>
          </div>
        </div>
      </div>
    `;
  }

  private buildLegacyModalHtml(snap: GameStateSnapshot): string {
    const leg = snap.legacy!;
    const rows = snap.signedAccords
      .map(
        (a) => `
        <div class="ledger-row">
          <span class="ledger-year">${a.year}</span>
          <span><strong>${a.clauseTitle}</strong></span>
        </div>`
      )
      .join('');

    return `
      <div class="modal-backdrop" id="legacy-modal">
        <div class="modal-card">
          <div class="legacy-rank">${leg.rank}</div>
          <h2 class="legacy-title">${leg.title}</h2>
          <p class="legacy-summary">${leg.summary}</p>
          <div class="legacy-stats-grid">
            <div class="legacy-stat">
              <div class="legacy-stat-label">National Unity</div>
              <div class="legacy-stat-val">${snap.meters.unity}</div>
            </div>
            <div class="legacy-stat">
              <div class="legacy-stat-label">Rice Ports</div>
              <div class="legacy-stat-val">${snap.meters.ports}</div>
            </div>
            <div class="legacy-stat">
              <div class="legacy-stat-label">Public Trust</div>
              <div class="legacy-stat-val">${snap.meters.trust}</div>
            </div>
            <div class="legacy-stat">
              <div class="legacy-stat-label">Legacy Score</div>
              <div class="legacy-stat-val">${leg.finalScore}</div>
            </div>
          </div>
          <div class="accords-ledger">${rows}</div>
          <div class="modal-footer">
            <button id="btn-play-again" class="btn-primary" type="button">Play Again</button>
          </div>
        </div>
      </div>
    `;
  }

  private bindPlayListeners(): void {
    this.root.querySelector<HTMLButtonElement>('#btn-mute')?.addEventListener('click', () => {
      void this.audio.unlockAndStart();
      const muted = this.audio.toggleMute();
      this.sim.setMuted(muted);
    });

    this.root.querySelector<HTMLButtonElement>('#btn-ledger')?.addEventListener('click', () => {
      this.audio.playParchment();
      this.ledgerOpen = !this.ledgerOpen;
      this.render(this.lastSnap);
    });

    this.root.querySelector<HTMLButtonElement>('#btn-close-ledger')?.addEventListener('click', () => {
      this.audio.playClick();
      this.ledgerOpen = false;
      this.render(this.lastSnap);
    });

    this.root.querySelector<HTMLButtonElement>('#btn-close-dossier')?.addEventListener('click', () => {
      this.audio.playClick();
      this.sim.focusSeal(null);
    });

    this.root.querySelector<HTMLButtonElement>('#btn-inspect-foreign')?.addEventListener('click', () => {
      this.audio.playParchment();
      this.sim.inspectForeignTerms();
    });

    this.root.querySelectorAll<HTMLButtonElement>('.clause-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const clauseId = btn.dataset.clauseId;
        if (clauseId) {
          void this.audio.unlockAndStart();
          this.sim.selectClause(clauseId);
        }
      });
    });

    this.root.querySelector<HTMLButtonElement>('#btn-next-round')?.addEventListener('click', () => {
      this.audio.playParchment();
      this.sim.advanceRound();
    });

    this.root.querySelector<HTMLButtonElement>('#btn-play-again')?.addEventListener('click', () => {
      this.audio.playParchment();
      this.ledgerOpen = false;
      this.sim.startNewGame();
    });
  }
}

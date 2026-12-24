import { GameAudio } from './audio';
import { LANDMARK_DECREES } from './data';
import { Simulation } from './simulation';
import { ClubId, CrisisEvent, DecreeDef, DrawerTab, GameState } from './types';

export class UIController {
  private sim: Simulation;
  private audio: GameAudio;
  private currentTab: DrawerTab = null;
  private focusedClub: ClubId | null = null;
  private sealTimer: number | null = null;

  private topHud = document.getElementById('top-hud')!;
  private bottomBar = document.getElementById('bottom-bar')!;
  private statusBanner = document.getElementById('status-banner')!;
  private sideDrawer = document.getElementById('side-drawer')!;
  private drawerTitle = document.getElementById('drawer-title')!;
  private drawerSub = document.getElementById('drawer-sub')!;
  private drawerBody = document.getElementById('drawer-body')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private crisisOverlay = document.getElementById('crisis-overlay')!;
  private gameoverOverlay = document.getElementById('gameover-overlay')!;
  private sealToast = document.getElementById('seal-toast')!;
  private sealToastTitle = document.getElementById('seal-toast-title')!;
  private chronicleTicker = document.getElementById('chronicle-ticker')!;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnNextSession = document.getElementById('btn-next-session') as HTMLButtonElement;

  constructor(sim: Simulation, audio: GameAudio) {
    this.sim = sim;
    this.audio = audio;
    this.bindStaticControls();
    this.bindSimEvents();
    this.syncMuteButton();
  }

  private bindStaticControls(): void {
    const startBtn = document.getElementById('btn-start')!;
    startBtn.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('gavel_seal', 0.72);
      this.sim.startNewGame();
    });

    const restartBtn = document.getElementById('btn-restart')!;
    restartBtn.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('gavel_seal', 0.72);
      this.currentTab = null;
      this.sim.startNewGame();
    });

    document.getElementById('btn-close-drawer')!.addEventListener('click', () => {
      this.openTab(null);
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.toggleMute();
      this.syncMuteButton();
    });

    this.btnNextSession.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      if (this.sim.advanceSession()) {
        this.audio.play('parchment', 0.7);
      }
    });

    for (const btn of Array.from(document.querySelectorAll<HTMLButtonElement>('.tab-btn'))) {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab as DrawerTab;
        this.audio.unlockAndStartBgm();
        this.openTab(this.currentTab === tab ? null : tab);
      });
    }
  }

  private bindSimEvents(): void {
    this.sim.on('state:changed', (state: GameState) => this.render(state));

    this.sim.on('decree:passed', ({ decree }: { decree: DecreeDef }) => {
      this.audio.play('gavel_seal', 0.92);
      this.showSealToast(decree.title);
    });

    this.sim.on('debate:started', () => {
      this.audio.play('debate_bell', 0.85);
      this.openTab('decrees');
    });

    this.sim.on('crisis:triggered', (crisis: CrisisEvent) => {
      this.audio.play('crisis_alert', 0.88);
      this.renderCrisisModal(crisis);
    });

    this.sim.on('terror:warning', () => {
      this.audio.play('terror_toll', 0.88);
    });

    this.sim.on('action:chime', () => {
      this.audio.play('bronze_chime', 0.72);
    });

    this.sim.on('game:over', (state: GameState) => {
      if (state.ending === 'reign_of_terror' || state.ending === 'coalition_invasion') {
        this.audio.play('terror_toll', 0.9);
      } else {
        this.audio.play('gavel_seal', 0.9);
      }
      this.openTab(null);
      this.renderGameOver(state);
    });
  }

  public syncMuteButton(): void {
    this.btnMute.textContent = this.audio.isMuted() ? 'SFX Off' : 'SFX On';
  }

  public openTab(tab: DrawerTab, focusClub?: ClubId): void {
    if (tab && tab !== this.currentTab) {
      this.audio.play('parchment', 0.65);
    }
    this.currentTab = tab;
    this.focusedClub = focusClub ?? null;
    this.render(this.sim.state);
  }

  private showSealToast(title: string): void {
    this.sealToastTitle.textContent = title;
    this.sealToast.classList.add('show');
    if (this.sealTimer !== null) window.clearTimeout(this.sealTimer);
    this.sealTimer = window.setTimeout(() => {
      this.sealToast.classList.remove('show');
    }, 1850);
  }

  public render(state: GameState): void {
    // Screen visibility
    this.titleOverlay.classList.toggle('visible', state.screen === 'title');
    this.topHud.classList.toggle('visible', state.screen === 'playing');
    this.bottomBar.classList.toggle('visible', state.screen === 'playing');
    this.gameoverOverlay.classList.toggle('visible', state.screen === 'gameover');
    this.crisisOverlay.classList.toggle('visible', state.screen === 'playing' && !!state.activeCrisis);

    if (state.screen !== 'playing') {
      this.sideDrawer.classList.remove('open');
      this.statusBanner.classList.remove('visible');
      return;
    }

    // Top HUD values
    document.getElementById('hud-year')!.textContent = state.yearLabel;
    document.getElementById('hud-era-name')!.textContent = state.eraName;
    document.getElementById('hud-ap')!.textContent = `AP ${state.actionPoints}/${state.maxActionPoints}`;
    document.getElementById('val-treasury')!.textContent = `${state.treasury}£`;
    document.getElementById('val-reforms')!.textContent = `${state.player.enactedReforms}/${state.player.totalReforms}`;

    this.updateMeter('trust', state.trust, 100, '#2b6cb0', state.trust <= 25);
    this.updateMeter('liberties', state.liberties, state.maxLiberties, '#266b4c', state.liberties <= 28);
    this.updateMeter('borders', state.borders, 100, '#c77d1a', state.borders <= 30);

    // Chronicle ticker & Next Session button label
    this.chronicleTicker.textContent = state.lastChronicle;
    this.btnNextSession.textContent =
      state.session >= state.maxSessions ? '1794 Verdict ▸' : 'Next Session ▸';
    this.btnNextSession.disabled = !!state.activeCrisis;

    // Alert banner (Terror warning or Stalled Debate)
    if (state.terrorSpiral) {
      this.statusBanner.className = 'interactive visible terror';
      this.statusBanner.textContent =
        'REIGN OF TERROR SPIRAL: Civil Liberties or Public Trust are critically low! Restore due process immediately.';
    } else if (state.activeDebate) {
      const club = state.clubs[state.activeDebate.clubId];
      this.statusBanner.className = 'interactive visible debate';
      this.statusBanner.textContent = `HEATED DEBATE: ${club.name} have stalled legislation on the floor! Click Decrees to resolve.`;
    } else {
      this.statusBanner.className = 'interactive';
    }

    // Tab active state & alert dots
    document.getElementById('dot-decrees')!.classList.toggle('show', !!state.activeDebate);
    const highThreat = state.borders <= 38 || state.frontiers.some((f) => f.threat >= 60);
    document.getElementById('dot-borders')!.classList.toggle('show', highThreat);
    const anyAgitated = Object.values(state.clubs).some((c) => c.alignment < 45 || c.agitated);
    document.getElementById('dot-clubs')!.classList.toggle('show', anyAgitated);

    for (const btn of Array.from(document.querySelectorAll<HTMLButtonElement>('.tab-btn'))) {
      btn.classList.toggle('active', btn.dataset.tab === this.currentTab);
    }

    // Side drawer content
    if (this.currentTab) {
      this.sideDrawer.classList.add('open');
      this.renderDrawer(state);
    } else {
      this.sideDrawer.classList.remove('open');
    }
  }

  private updateMeter(
    id: string,
    value: number,
    maxCap: number,
    normalColor: string,
    isDanger: boolean
  ): void {
    const valEl = document.getElementById(`val-${id}`)!;
    const barEl = document.getElementById(`bar-${id}`) as HTMLElement;
    const itemEl = document.getElementById(`meter-${id}`)!;
    valEl.textContent = maxCap < 100 ? `${value}/${maxCap}` : `${value}`;
    barEl.style.width = `${Math.max(0, Math.min(100, value))}%`;
    barEl.style.backgroundColor = isDanger ? '#c92a3e' : normalColor;
    itemEl.classList.toggle('danger', isDanger);
  }

  private renderDrawer(state: GameState): void {
    this.drawerBody.innerHTML = '';

    if (this.currentTab === 'decrees') {
      this.drawerTitle.textContent = 'Legislative Docket & Metric Reform';
      this.drawerSub.textContent = `Enacted ${state.player.enactedReforms}/${state.player.totalReforms} • Bronze Meter Level ${state.metricLevel}/2`;
      this.renderDecreesTab(state);
    } else if (this.currentTab === 'borders') {
      this.drawerTitle.textContent = 'Borders & Provincial Map';
      this.drawerSub.textContent = `Border Security ${state.borders}/100 • Emergency Suspensions: ${state.emergencySuspensions}`;
      this.renderBordersTab(state);
    } else if (this.currentTab === 'clubs') {
      this.drawerTitle.textContent = 'Political Clubs of the Assembly';
      this.drawerSub.textContent = 'Keep rival benches above stall thresholds to pass laws smoothly';
      this.renderClubsTab(state);
    }
  }

  private renderDecreesTab(state: GameState): void {
    // Active stalled debate resolution card at the top!
    if (state.activeDebate) {
      const debate = state.activeDebate;
      const decree = this.sim.getDecree(debate.decreeId)!;
      const club = state.clubs[debate.clubId];
      const card = document.createElement('div');
      card.className = 'card stalled';
      card.innerHTML = `
        <div class="card-top">
          <div class="card-title">Debate Stalled: ${decree.title}</div>
          <span class="card-badge stalled">${club.shortName} Object</span>
        </div>
        <div class="card-desc">"${debate.argument}"</div>
        <div class="card-actions">
          <button class="btn bronze" id="act-rally" ${state.treasury < 12 || state.actionPoints < 1 ? 'disabled' : ''}>
            Rally Center (12£, 1 AP)
          </button>
          <button class="btn outline" id="act-compromise" ${state.actionPoints < 1 ? 'disabled' : ''}>
            Amend &amp; Compromise (1 AP)
          </button>
          <button class="btn primary" id="act-closure">
            Force Closure (-8 Liberties)
          </button>
        </div>
      `;
      this.drawerBody.appendChild(card);
      card.querySelector('#act-rally')?.addEventListener('click', () => this.sim.resolveDebate('rally'));
      card.querySelector('#act-compromise')?.addEventListener('click', () => this.sim.resolveDebate('compromise'));
      card.querySelector('#act-closure')?.addEventListener('click', () => this.sim.resolveDebate('closure'));
    }

    // Repeatable civic motions
    const motionCard = document.createElement('div');
    motionCard.className = 'card';
    motionCard.innerHTML = `
      <div class="card-top">
        <div class="card-title">Session Floor Motions</div>
        <span class="card-badge">1 AP</span>
      </div>
      <div class="card-desc">Raise Treasury funds or publish open Assembly proceedings to bolster Public Trust &amp; Liberties.</div>
      <div class="card-actions">
        <button class="btn outline" id="act-bonds" ${state.actionPoints < 1 ? 'disabled' : ''}>
          Issue Bonds (+${18 + state.metricLevel * 5}£, -3 Trust)
        </button>
        <button class="btn outline" id="act-press" ${state.actionPoints < 1 || state.treasury < 8 ? 'disabled' : ''}>
          Civic Gazette (-8£, +9 Trust, +6 Lib)
        </button>
      </div>
    `;
    this.drawerBody.appendChild(motionCard);
    motionCard.querySelector('#act-bonds')?.addEventListener('click', () => this.sim.enactCivicMotion('bonds'));
    motionCard.querySelector('#act-press')?.addEventListener('click', () => this.sim.enactCivicMotion('press'));

    // Landmark Decrees
    for (const d of LANDMARK_DECREES) {
      const status = state.decreeStatuses[d.id];
      const locked = state.session < d.minSession;
      const opp = state.clubs[d.opposingClub];
      const willStall = opp.alignment < d.stallThreshold;
      const card = document.createElement('div');
      card.className = `card ${status === 'enacted' ? 'enacted' : status === 'stalled' ? 'stalled' : ''}`;

      const badgeText =
        status === 'enacted'
          ? 'SEALED'
          : status === 'stalled'
          ? 'IN DEBATE'
          : locked
          ? `Session ${d.minSession}+`
          : `${d.treasuryCost}£ • 1 AP`;
      const badgeCls = status === 'enacted' ? 'passed' : status === 'stalled' ? 'stalled' : '';

      const tags: string[] = [];
      if (d.effects.trust) tags.push(`<span class="eff-tag pos">+${d.effects.trust} Trust</span>`);
      if (d.effects.liberties) tags.push(`<span class="eff-tag pos">+${d.effects.liberties} Liberties</span>`);
      if (d.effects.treasury) tags.push(`<span class="eff-tag pos">+${d.effects.treasury}£ Trade</span>`);
      if (d.category === 'metric') tags.push(`<span class="eff-tag pos">+Metric Dividend</span>`);
      if (status === 'available' && !locked) {
        tags.push(
          willStall
            ? `<span class="eff-tag neg">${opp.shortName} Will Stall (&lt;${d.stallThreshold}%)</span>`
            : `<span class="eff-tag pos">${opp.shortName} Ready</span>`
        );
      }

      card.innerHTML = `
        <div class="card-top">
          <div class="card-title">${d.title}</div>
          <span class="card-badge ${badgeCls}">${badgeText}</span>
        </div>
        <div class="card-desc">${d.description}</div>
        <div class="effect-row">${tags.join('')}</div>
      `;

      if (status === 'available' && !locked) {
        const actions = document.createElement('div');
        actions.className = 'card-actions';
        const btn = document.createElement('button');
        btn.className = 'btn primary';
        btn.textContent = willStall ? 'Introduce Bill (Debate Risk)' : 'Draft & Seal Decree';
        btn.disabled =
          state.actionPoints < 1 || state.treasury < d.treasuryCost || !!state.activeDebate;
        btn.addEventListener('click', () => this.sim.proposeDecree(d.id));
        actions.appendChild(btn);
        card.appendChild(actions);
      }
      this.drawerBody.appendChild(card);
    }
  }

  private renderBordersTab(state: GameState): void {
    for (const f of state.frontiers) {
      const high = f.threat >= 55;
      const card = document.createElement('div');
      card.className = `card ${high ? 'emergency' : ''}`;
      card.innerHTML = `
        <div class="card-top">
          <div class="card-title">${f.name}</div>
          <span class="card-badge ${high ? 'danger' : ''}">Threat ${f.threat}%${f.fortified ? ' • Fortified' : ''}</span>
        </div>
        <div class="card-desc">${f.summary}</div>
        <div class="card-actions">
          <button class="btn bronze" data-act="reinforce" ${state.actionPoints < 1 || state.treasury < 14 ? 'disabled' : ''}>
            Reinforce (14£, 1 AP, +12 Borders)
          </button>
          <button class="btn outline" data-act="levy" ${state.actionPoints < 1 ? 'disabled' : ''}>
            Volunteer Levy (1 AP, +9 Borders, -4 Trust)
          </button>
        </div>
      `;
      card.querySelector('[data-act="reinforce"]')?.addEventListener('click', () =>
        this.sim.enactBorderAction('reinforce', f.id)
      );
      card.querySelector('[data-act="levy"]')?.addEventListener('click', () =>
        this.sim.enactBorderAction('levy', f.id)
      );
      this.drawerBody.appendChild(card);
    }

    // Emergency Wartime Suspension temptation card
    const emCard = document.createElement('div');
    emCard.className = 'card emergency';
    emCard.innerHTML = `
      <div class="card-top">
        <div class="card-title">Emergency Measure: Suspend Due-Process Courts</div>
        <span class="card-badge danger">TERROR RISK</span>
      </div>
      <div class="card-desc">
        During wartime panic, suspending jury trials &amp; habeas corpus grants immediate frontier control—but permanently lowers your Civil Liberties cap and spirals Public Trust into the Reign of Terror.
      </div>
      <div class="effect-row">
        <span class="eff-tag pos">+22 Border Security</span>
        <span class="eff-tag neg">-18 Civil Liberties</span>
        <span class="eff-tag neg">-12 Max Liberties Cap</span>
        <span class="eff-tag neg">-10 Public Trust</span>
      </div>
      <div class="card-actions">
        <button class="btn primary" id="act-suspend" ${state.actionPoints < 1 ? 'disabled' : ''}>
          Suspend Due-Process Courts (1 AP)
        </button>
      </div>
    `;
    emCard.querySelector('#act-suspend')?.addEventListener('click', () =>
      this.sim.enactBorderAction('emergency_suspend')
    );
    this.drawerBody.appendChild(emCard);
  }

  private renderClubsTab(state: GameState): void {
    const order: ClubId[] = this.focusedClub
      ? [this.focusedClub, ...(['jacobin', 'moderate', 'feuillant'] as ClubId[]).filter((c) => c !== this.focusedClub)]
      : ['jacobin', 'moderate', 'feuillant'];

    for (const id of order) {
      const club = state.clubs[id];
      const debating = state.activeDebate?.clubId === id;
      const card = document.createElement('div');
      card.className = `card ${debating ? 'stalled' : ''}`;
      card.style.borderLeftColor = club.color;
      card.innerHTML = `
        <div class="card-top">
          <div class="card-title">${club.name}</div>
          <span class="card-badge" style="background:${club.color};">Alignment ${club.alignment}%</span>
        </div>
        <div class="card-desc">${club.ideology}</div>
        <div class="card-desc" style="font-style:italic;color:#221c15;">"${club.lastRemark}"</div>
        <div class="card-actions">
          <button class="btn outline" data-mode="dialogue" ${state.actionPoints < 1 ? 'disabled' : ''}>
            Floor Address (1 AP, +11 Align, +3 Trust)
          </button>
          <button class="btn bronze" data-mode="grant" ${state.actionPoints < 1 || state.treasury < 10 ? 'disabled' : ''}>
            Fund Caucus (10£, 1 AP, +18 Align)
          </button>
        </div>
      `;
      card.querySelector('[data-mode="dialogue"]')?.addEventListener('click', () =>
        this.sim.lobbyClub(id, 'dialogue')
      );
      card.querySelector('[data-mode="grant"]')?.addEventListener('click', () =>
        this.sim.lobbyClub(id, 'grant')
      );
      this.drawerBody.appendChild(card);
    }
  }

  private renderCrisisModal(crisis: CrisisEvent): void {
    document.getElementById('crisis-kicker')!.textContent = `Urgent Dispatch • ${crisis.yearTag}`;
    document.getElementById('crisis-title')!.textContent = crisis.title;
    document.getElementById('crisis-desc')!.textContent = crisis.description;
    const container = document.getElementById('crisis-choices')!;
    container.innerHTML = '';

    for (const ch of crisis.choices) {
      const btn = document.createElement('button');
      btn.className = `crisis-choice-btn ${ch.isEmergencySuspension ? 'danger-choice' : ''}`;
      btn.innerHTML = `
        <strong style="font-size:15px;color:${ch.isEmergencySuspension ? '#9b1b30' : '#14213d'};">${ch.label}</strong>
        <span style="font-size:13px;color:#5a4d3c;">${ch.detail}</span>
      `;
      btn.addEventListener('click', () => this.sim.resolveCrisisChoice(ch.id));
      container.appendChild(btn);
    }
  }

  private renderGameOver(state: GameState): void {
    const kicker = document.getElementById('go-kicker')!;
    const title = document.getElementById('go-title')!;
    const desc = document.getElementById('go-desc')!;
    const summary = document.getElementById('go-summary')!;

    if (state.ending === 'constitutional_victory') {
      kicker.textContent = 'Constitutional Reform Victory • 1794';
      title.textContent = 'Rights & Measure Endure';
      desc.textContent =
        'Against coalition armies and factional fury, you preserved due-process courts, ratified citizen rights, and forged the gleaming bronze decimal metric system without descending into the Terror.';
    } else if (state.ending === 'fragile_republic') {
      kicker.textContent = 'Republic Survives • 1794';
      title.textContent = 'A Fragile Constitutional Order';
      desc.textContent =
        'France reached 1794 with its borders and courts intact, though several landmark reforms remain unfinished for future assemblies to complete.';
    } else if (state.ending === 'reign_of_terror') {
      kicker.textContent = 'Collapse into Radicalization';
      title.textContent = 'The Reign of Terror';
      desc.textContent =
        'Suspending legal protections and eroding public trust handed the Revolution to emergency tribunals. Without due-process courts, fear consumed the National Assembly.';
    } else {
      kicker.textContent = 'Frontier Collapse';
      title.textContent = 'Coalition Armies Enter Paris';
      desc.textContent =
        'Foreign coalition regiments breached the Rhine and Flanders frontiers before the Assembly could secure its borders.';
    }

    summary.innerHTML = `
      <div class="summary-cell"><label>Landmark Reforms</label><strong>${state.player.enactedReforms} / ${state.player.totalReforms}</strong></div>
      <div class="summary-cell"><label>Final Score</label><strong>${state.score}</strong></div>
      <div class="summary-cell"><label>Civil Liberties</label><strong>${state.liberties} / ${state.maxLiberties}</strong></div>
      <div class="summary-cell"><label>Bronze Metric Standard</label><strong>${state.metricLevel === 2 ? 'Nationwide' : state.metricLevel === 1 ? 'Enacted' : 'Unfinished'}</strong></div>
    `;
  }
}

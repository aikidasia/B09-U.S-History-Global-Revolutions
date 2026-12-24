import { formatWeekDate, ROUTE_DEFINITIONS } from '../data';
import type { HarlemAudio } from '../audio';
import type { HarlemGameState } from '../gameState';
import type { Artist, CityNode, RailCorridor } from '../types';

export class HudController {
  private state: HarlemGameState;
  private audio: HarlemAudio;

  private uiLayer: HTMLElement;
  private titleModal: HTMLElement;
  private guideModal: HTMLElement;
  private endModal: HTMLElement;
  private toastBanner: HTMLElement;
  private deskPanel: HTMLElement;

  private activeTab: 'desk' | 'terminal' | 'collab' = 'desk';
  private toastTimer: number | null = null;

  constructor(state: HarlemGameState, audio: HarlemAudio) {
    this.state = state;
    this.audio = audio;

    this.uiLayer = document.getElementById('ui-layer')!;
    this.titleModal = document.getElementById('title-modal')!;
    this.guideModal = document.getElementById('guide-modal')!;
    this.endModal = document.getElementById('end-modal')!;
    this.toastBanner = document.getElementById('toast-banner')!;
    this.deskPanel = document.getElementById('desk-panel')!;

    this.bindEvents();
    this.renderAll();
  }

  selectTab(tab: 'desk' | 'terminal' | 'collab'): void {
    this.activeTab = tab;
    this.deskPanel.classList.remove('collapsed');

    document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
      const isMatch = btn.dataset.tab === tab;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    document.getElementById('tab-desk')!.classList.toggle('hidden', tab !== 'desk');
    document.getElementById('tab-terminal')!.classList.toggle('hidden', tab !== 'terminal');
    document.getElementById('tab-collab')!.classList.toggle('hidden', tab !== 'collab');
  }

  openGuide(): void {
    this.guideModal.classList.remove('hidden');
  }

  closeGuide(): void {
    this.guideModal.classList.add('hidden');
  }

  private bindEvents(): void {
    // Title screen start — jump straight into live gameplay without a blocking modal
    document.getElementById('btn-start-game')!.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playBrassChord(false);
      this.state.startGame();
    });

    // Inspector close button
    document.getElementById('insp-close')?.addEventListener('click', () => {
      this.audio.playClick();
      this.state.selectCity(null);
      this.state.selectCorridor(null);
    });

    // First-turn non-blocking tip dismiss
    document.getElementById('tip-close')?.addEventListener('click', () => {
      this.audio.playClick();
      document.getElementById('first-turn-tip')?.classList.add('hidden');
    });

    // Guide modal
    document.getElementById('btn-guide')!.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.openGuide();
    });
    document.getElementById('btn-close-guide')!.addEventListener('click', () => {
      this.audio.playClick();
      this.closeGuide();
    });

    // Retry button
    document.getElementById('btn-retry')!.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playBrassChord(false);
      this.state.startGame();
    });

    // Mute button
    document.getElementById('btn-mute')!.addEventListener('click', () => {
      this.audio.toggleMute();
      this.updateMuteButton();
    });

    // Mobile drawer toggle
    document.getElementById('mobile-desk-toggle')!.addEventListener('click', () => {
      this.audio.playClick();
      this.deskPanel.classList.toggle('collapsed');
    });

    // Tabs
    document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playClick();
        const tab = btn.dataset.tab as 'desk' | 'terminal' | 'collab';
        this.selectTab(tab);
      });
    });

    // Schedule steppers
    document.getElementById('essay-minus')!.addEventListener('click', () => {
      if (this.state.adjustSchedule('essays', -1)) this.audio.playClick();
    });
    document.getElementById('essay-plus')!.addEventListener('click', () => {
      if (this.state.adjustSchedule('essays', 1)) this.audio.playClick();
    });
    document.getElementById('jazz-minus')!.addEventListener('click', () => {
      if (this.state.adjustSchedule('jazz', -1)) this.audio.playClick();
    });
    document.getElementById('jazz-plus')!.addEventListener('click', () => {
      if (this.state.adjustSchedule('jazz', 1)) this.audio.playClick();
    });

    // Quick reroute button
    document.getElementById('btn-quick-route')!.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playRailSwitch();
      this.state.toggleShipmentRoute();
    });

    // Publish week
    document.getElementById('btn-publish')!.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playPressClack();
      this.state.publishWeek();
    });

    // Host Collaboration
    document.getElementById('btn-host-collab')!.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const rec = this.state.hostCollaboration();
      if (rec) this.audio.playBrassChord(false);
    });

    // State listeners
    this.state.on('stateChanged', () => this.renderAll());
    this.state.on('toast', (msg) => this.showToast(msg));
    this.state.on('trainArrived', () => this.audio.playTrainWhistle());
    this.state.on('screenChanged', (screen) => {
      if (screen === 'victory') this.audio.playBrassChord(true);
      if (screen === 'gameover') this.audio.playGameOver();
      this.renderAll();
    });
    this.state.on('citySelected', (city) => this.renderCityInspector(city));
    this.state.on('corridorSelected', (corr) => this.renderCorridorInspector(corr));
  }

  private showToast(msg: string): void {
    this.toastBanner.textContent = msg;
    this.toastBanner.classList.add('show');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.classList.remove('show');
    }, 3200);
  }

  private updateMuteButton(): void {
    const btn = document.getElementById('btn-mute')!;
    btn.textContent = this.audio.isMuted() ? '♪ Off' : '♪ On';
  }

  private portraitBgPos(index: number): string {
    const col = index % 4;
    const row = Math.floor(index / 4);
    const xPct = (col / 3) * 100;
    const yPct = row * 100;
    return `${xPct}% ${yPct}%`;
  }

  private renderAll(): void {
    this.updateMuteButton();

    const screen = this.state.screen;
    this.titleModal.classList.toggle('hidden', screen !== 'title');
    this.uiLayer.classList.toggle('hidden', screen === 'title');
    this.endModal.classList.toggle('hidden', screen !== 'victory' && screen !== 'gameover');

    // Best record on title screen
    const rec = this.state.records;
    const recLine = document.getElementById('best-record-line')!;
    if (rec.victories > 0 && rec.fastestWinWeeks !== null) {
      recLine.textContent = `Victories: ${rec.victories} · Fastest Renaissance: ${rec.fastestWinWeeks} Weeks`;
    } else if (rec.bestImpact > 0) {
      recLine.textContent = `Highest Cultural Impact Reached: ${rec.bestImpact}%`;
    } else {
      recLine.textContent = '';
    }

    // Top HUD
    document.getElementById('hud-week')!.textContent = formatWeekDate(this.state.week);
    const interest = Math.round(this.state.publicInterest);
    const impact = Math.round(this.state.culturalImpact);
    document.getElementById('hud-interest-val')!.textContent = `${interest}%`;
    const interestBar = document.getElementById('hud-interest-bar')!;
    interestBar.style.width = `${interest}%`;
    interestBar.classList.toggle('low', interest <= 30);

    document.getElementById('hud-impact-val')!.textContent = `${impact}%`;
    document.getElementById('hud-impact-bar')!.style.width = `${impact}%`;
    document.getElementById('hud-influence')!.textContent = `$${Math.round(this.state.influence)}`;

    // Badges
    document.getElementById('terminal-badge')!.textContent = String(this.state.terminalArrivals.length);
    document.getElementById('roster-badge')!.textContent = String(this.state.roster.length);

    this.renderDeskTab();
    this.renderTerminalTab();
    this.renderCollabTab();

    // Refresh inspector if something is selected
    if (this.state.selectedCorridorId) {
      this.renderCorridorInspector(this.state.getCorridorById(this.state.selectedCorridorId) ?? null);
    } else if (this.state.selectedCityId) {
      this.renderCityInspector(this.state.getCityById(this.state.selectedCityId) ?? null);
    }

    if (screen === 'victory' || screen === 'gameover') {
      this.renderEndScreen(screen === 'victory');
    }
  }

  private renderDeskTab(): void {
    const proj = this.state.computeWeeklyProjection();
    document.getElementById('issue-headline')!.textContent = `Edition #${this.state.week} · Weekly Schedule`;
    document.getElementById('essay-val')!.textContent = String(this.state.essays);
    document.getElementById('jazz-val')!.textContent = String(this.state.jazz);

    const used = this.state.essays + this.state.jazz;
    document.getElementById('slots-used')!.textContent = `${used} / ${this.state.maxSlots}`;

    (document.getElementById('essay-minus') as HTMLButtonElement).disabled = this.state.essays <= 0;
    (document.getElementById('essay-plus') as HTMLButtonElement).disabled = used >= this.state.maxSlots;
    (document.getElementById('jazz-minus') as HTMLButtonElement).disabled = this.state.jazz <= 0;
    (document.getElementById('jazz-plus') as HTMLButtonElement).disabled = used >= this.state.maxSlots;

    const balEl = document.getElementById('balance-label')!;
    balEl.textContent = proj.balanceLabel;
    balEl.className = `balance-status ${proj.balanceClass}`;

    const sign = (n: number) => (n >= 0 ? `+${n}` : `${n}`);
    document.getElementById('proj-interest')!.textContent = `${sign(proj.interestDelta)}%`;
    document.getElementById('proj-impact')!.textContent = `+${proj.impactDelta}%`;

    const shipBox = document.getElementById('shipment-box')!;
    const shipTitle = document.getElementById('shipment-title')!;
    const shipDetail = document.getElementById('shipment-detail')!;
    const routeLabel = this.state.activeRouteOption === 'eastern' ? 'Seaboard' : 'Midwest';

    shipBox.classList.toggle('blocked', !proj.routeClear);
    if (proj.routeClear) {
      shipTitle.textContent = `${routeLabel} Route: Clear`;
      shipDetail.textContent = 'Manuscripts arrive on time (+4% Impact, +$8 Influence bonus).';
    } else {
      const blockedNames = proj.blockedCorridorsOnRoute.map((c) => c.name).join(', ');
      shipTitle.textContent = `${routeLabel} Route: BLOCKED!`;
      shipDetail.textContent = `Transit delay on ${blockedNames}. Click "Reroute" or click the red rail line on the map to clear ($15).`;
    }
  }

  private renderTerminalTab(): void {
    const list = document.getElementById('terminal-list')!;
    list.innerHTML = '';

    if (this.state.terminalArrivals.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'parchment-card';
      empty.innerHTML = '<h4>Platform Clear</h4><p>All arriving artists from this week\'s express have been recruited! Publish the next edition to welcome the next train.</p>';
      list.appendChild(empty);
      return;
    }

    for (const artist of this.state.terminalArrivals) {
      const card = document.createElement('div');
      card.className = 'artist-card';

      const portrait = document.createElement('div');
      portrait.className = 'portrait-frame';
      portrait.style.backgroundPosition = this.portraitBgPos(artist.portraitIndex);

      const info = document.createElement('div');
      info.className = 'artist-info';
      info.innerHTML = `
        <div class="artist-name">${artist.name}</div>
        <div class="artist-meta">${artist.discipline} · From ${artist.originName}</div>
        <div class="artist-trait"><strong>${artist.traitName}:</strong> ${artist.traitDesc}</div>
      `;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-secondary';
      btn.style.color = '#141115';
      btn.style.background = '#E0B04F';
      btn.style.borderColor = '#8C4A1C';
      btn.style.flexShrink = '0';
      btn.textContent = `$${artist.cost}`;
      btn.disabled = this.state.influence < artist.cost;
      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        if (this.state.recruitArtist(artist.id)) {
          this.audio.playBrassChord(false);
        }
      });

      card.append(portrait, info, btn);
      list.appendChild(card);
    }
  }

  private renderCollabTab(): void {
    const slotA = document.getElementById('collab-slot-a')!;
    const slotB = document.getElementById('collab-slot-b')!;
    const btnHost = document.getElementById('btn-host-collab') as HTMLButtonElement;

    const selA = this.state.roster.find((a) => a.id === this.state.selectedCollabIds[0]);
    const selB = this.state.roster.find((a) => a.id === this.state.selectedCollabIds[1]);

    slotA.innerHTML = selA
      ? `<strong style="color:var(--brass-bright); font-family:var(--font-display);">${selA.name}</strong><small style="color:var(--parchment-muted)">${selA.discipline}</small>`
      : 'Select Artist 1';
    slotB.innerHTML = selB
      ? `<strong style="color:var(--brass-bright); font-family:var(--font-display);">${selB.name}</strong><small style="color:var(--parchment-muted)">${selB.discipline}</small>`
      : 'Select Artist 2';

    const check = this.state.canHostCollaboration();
    btnHost.disabled = !check.valid;
    btnHost.textContent = check.valid && check.pairTitle ? `Host: ${check.pairTitle}` : 'Host Collaboration';

    // Roster list
    const rosterList = document.getElementById('roster-list')!;
    rosterList.innerHTML = '';
    for (const artist of this.state.roster) {
      const card = this.buildRosterCard(artist);
      rosterList.appendChild(card);
    }

    // Milestones
    const unlockedCount = this.state.milestones.filter((m) => m.unlocked).length;
    document.getElementById('milestone-count')!.textContent = `${unlockedCount}/${this.state.milestones.length}`;
    const mList = document.getElementById('milestone-list')!;
    mList.innerHTML = '';
    for (const m of this.state.milestones) {
      const row = document.createElement('div');
      row.className = `milestone-item ${m.unlocked ? 'unlocked' : ''}`;
      row.innerHTML = `
        <span>${m.unlocked ? '★ ' : '◇ '}${m.title}</span>
        <small style="opacity:0.85; font-family:var(--font-display); font-size:10px;">${m.unlocked ? 'DONE' : m.requirement}</small>
      `;
      mList.appendChild(row);
    }
  }

  private buildRosterCard(artist: Artist): HTMLElement {
    const isSelected = this.state.selectedCollabIds.includes(artist.id);
    const onCooldown = artist.cooldownWeeks > 0;

    const card = document.createElement('div');
    card.className = `artist-card ${isSelected ? 'selected' : ''} ${onCooldown ? 'cooldown' : ''}`;
    card.style.cursor = onCooldown ? 'default' : 'pointer';

    const portrait = document.createElement('div');
    portrait.className = 'portrait-frame';
    portrait.style.width = '46px';
    portrait.style.height = '46px';
    portrait.style.backgroundPosition = this.portraitBgPos(artist.portraitIndex);

    const info = document.createElement('div');
    info.className = 'artist-info';
    info.innerHTML = `
      <div class="artist-name">${artist.name}</div>
      <div class="artist-meta">${artist.discipline} ${onCooldown ? `· Resting (${artist.cooldownWeeks}w)` : '· Ready'}</div>
    `;

    card.append(portrait, info);
    if (!onCooldown) {
      card.addEventListener('click', () => {
        this.audio.playClick();
        this.state.toggleCollabArtist(artist.id);
      });
    }
    return card;
  }

  private renderCityInspector(city: CityNode | null): void {
    const card = document.getElementById('inspector-card')!;
    if (!city) {
      card.classList.add('hidden');
      return;
    }
    card.classList.remove('hidden');

    document.getElementById('insp-title')!.textContent = city.name;
    const badge = document.getElementById('insp-badge')!;
    if (city.kind === 'push') {
      badge.textContent = 'Push Region';
      badge.className = 'badge badge-push';
    } else if (city.kind === 'pull') {
      badge.textContent = 'Pull Hub';
      badge.className = 'badge badge-pull';
    } else if (city.kind === 'harlem') {
      badge.textContent = 'Cultural HQ';
      badge.className = 'badge badge-hub';
    } else {
      badge.textContent = 'Rail Junction';
      badge.className = 'badge badge-pull';
    }

    document.getElementById('insp-desc')!.textContent = city.summary;
    const list = document.getElementById('insp-factors')!;
    list.innerHTML = '';
    for (const f of city.factors) {
      const li = document.createElement('li');
      li.textContent = f;
      list.appendChild(li);
    }

    const actions = document.getElementById('insp-actions')!;
    actions.innerHTML = '';
    if (city.kind === 'harlem') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-secondary';
      btn.textContent = `Scout Terminal (${this.state.terminalArrivals.length})`;
      btn.addEventListener('click', () => {
        this.audio.playClick();
        this.selectTab('terminal');
      });
      actions.appendChild(btn);
    }
  }

  private renderCorridorInspector(corr: RailCorridor | null): void {
    const card = document.getElementById('inspector-card')!;
    if (!corr) {
      card.classList.add('hidden');
      return;
    }
    card.classList.remove('hidden');

    document.getElementById('insp-title')!.textContent = corr.name;
    const badge = document.getElementById('insp-badge')!;
    badge.textContent = corr.blocked ? 'Transit Block' : 'Rail Open';
    badge.className = corr.blocked ? 'badge badge-alert' : 'badge badge-hub';

    const fromName = this.state.getCityById(corr.from)?.name ?? corr.from;
    const toName = this.state.getCityById(corr.to)?.name ?? corr.to;
    document.getElementById('insp-desc')!.textContent = corr.blocked
      ? corr.blockReason ?? 'Southern transit delay stalling freshly printed manuscripts.'
      : `Open rail corridor linking ${fromName} to ${toName}.`;

    const list = document.getElementById('insp-factors')!;
    list.innerHTML = `<li>Active Shipment Path: ${ROUTE_DEFINITIONS[this.state.activeRouteOption].label}</li>`;

    const actions = document.getElementById('insp-actions')!;
    actions.innerHTML = '';

    if (corr.blocked) {
      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'btn-secondary';
      clearBtn.textContent = 'Clear Block ($15)';
      clearBtn.disabled = this.state.influence < 15;
      clearBtn.addEventListener('click', () => {
        if (this.state.clearBlockade(corr.id)) {
          this.audio.playRailSwitch();
        }
      });
      actions.appendChild(clearBtn);
    }

    const rerouteBtn = document.createElement('button');
    rerouteBtn.type = 'button';
    rerouteBtn.className = 'btn-secondary';
    rerouteBtn.textContent = 'Switch Corridor';
    rerouteBtn.addEventListener('click', () => {
      this.audio.playRailSwitch();
      this.state.toggleShipmentRoute();
    });
    actions.appendChild(rerouteBtn);
  }

  private renderEndScreen(isVictory: boolean): void {
    document.getElementById('end-kicker')!.textContent = isVictory
      ? 'Harlem Renaissance Milestone Achieved'
      : 'Presses Halted · Public Interest Lost';
    document.getElementById('end-title')!.textContent = isVictory
      ? 'A Lasting Cultural Movement'
      : 'The Beacon Went Dark';
    document.getElementById('end-message')!.textContent = isVictory
      ? `In ${this.state.week} weeks, The Harlem Beacon united newly arrived musicians, poets, visual artists, and journalists into a defining American civic and artistic movement.`
      : 'Public Interest faded before the movement reached critical mass. Balance Literary Essays with Jazz Nights and keep Southern rail manuscripts flowing on time.';

    document.getElementById('end-weeks')!.textContent = String(this.state.week);
    document.getElementById('end-impact')!.textContent = `${Math.round(this.state.culturalImpact)}%`;
    document.getElementById('end-artists')!.textContent = String(this.state.roster.length);
    document.getElementById('end-collabs')!.textContent = String(this.state.collaborations.length);
  }
}

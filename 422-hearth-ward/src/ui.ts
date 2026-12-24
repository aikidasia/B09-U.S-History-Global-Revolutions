import { GameAudio } from './audio';
import { Simulation } from './simulation';
import { GameSnapshot, RoomId } from './types';

function $(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing DOM element #${id}`);
  return el;
}

export class HudController {
  private sim: Simulation;
  private audio: GameAudio;
  private activeTab: 'ward' | 'funding' = 'ward';
  private toastTimeout: number | null = null;
  private lastEventId: string | null = null;

  constructor(sim: Simulation, audio: GameAudio) {
    this.sim = sim;
    this.audio = audio;
    this.bindStaticButtons();
    this.bindSimEvents();
    this.render(this.sim.getSnapshot());
  }

  private bindStaticButtons(): void {
    // Title screen Start CTA
    $('btn-start').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.startGame();
      this.syncCompactDrawers();
    });

    // Top bar controls
    $('btn-pause').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.togglePause();
    });

    $('btn-speed').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.toggleSpeed();
    });

    $('btn-mute').addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      $('btn-mute').textContent = muted ? 'Muted' : 'Sound';
      $('btn-mute').classList.toggle('active', !muted);
    });

    $('btn-help').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('click');
      this.sim.setPaused(true);
      $('modal-help').classList.remove('hidden');
    });

    $('btn-close-help').addEventListener('click', () => {
      this.audio.playSfx('click');
      $('modal-help').classList.add('hidden');
      this.sim.setPaused(false);
    });

    // Collapsible drawers for mobile / compact screens
    $('btn-toggle-house').addEventListener('click', () => {
      const body = $('house-body');
      const collapsed = body.classList.toggle('collapsed');
      $('btn-toggle-house').textContent = collapsed ? '▸' : '▾';
    });

    $('btn-toggle-ward').addEventListener('click', () => {
      const body = $('ward-body');
      const collapsed = body.classList.toggle('collapsed');
      $('btn-toggle-ward').textContent = collapsed ? '▸' : '▾';
    });

    // Right drawer tabs
    $('tab-ward').addEventListener('click', () => {
      this.audio.playSfx('click');
      this.activeTab = 'ward';
      this.updateTabs();
    });

    $('tab-funding').addEventListener('click', () => {
      this.audio.playSfx('click');
      this.activeTab = 'funding';
      this.updateTabs();
    });

    // Ward actions
    $('act-sanitize').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.dispatchSanitation();
    });

    $('act-housing').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.dispatchHousingRelief();
    });

    $('act-triage').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.dispatchTriage();
    });

    // Funding actions
    $('fund-supplies').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.buySupplies();
    });

    $('fund-penny').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.runFunding('penny');
    });

    $('fund-gala').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.runFunding('gala');
    });

    $('fund-grant').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.runFunding('grant');
    });

    // Summary actions
    $('btn-endless').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.continueEndless();
    });

    $('btn-restart').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.restartGame();
    });
  }

  private bindSimEvents(): void {
    this.sim.on('state', (snap) => this.render(snap));
    this.sim.on('toast', (msg) => this.showToast(msg));
    this.sim.on('sfx', (key) => this.audio.playSfx(key));
    this.syncCompactDrawers();
    window.addEventListener('resize', () => this.syncCompactDrawers());
  }

  private syncCompactDrawers(): void {
    const compact = window.innerHeight <= 460;
    const houseBody = $('house-body');
    const wardBody = $('ward-body');
    if (compact) {
      houseBody.classList.add('collapsed');
      wardBody.classList.add('collapsed');
      $('btn-toggle-house').textContent = '▸';
      $('btn-toggle-ward').textContent = '▸';
    } else {
      houseBody.classList.remove('collapsed');
      wardBody.classList.remove('collapsed');
      $('btn-toggle-house').textContent = '▾';
      $('btn-toggle-ward').textContent = '▾';
    }
  }

  private updateTabs(): void {
    $('tab-ward').classList.toggle('active', this.activeTab === 'ward');
    $('tab-funding').classList.toggle('active', this.activeTab === 'funding');
    $('view-ward').classList.toggle('hidden', this.activeTab !== 'ward');
    $('view-funding').classList.toggle('hidden', this.activeTab !== 'funding');
  }

  private showToast(msg: string): void {
    const bar = $('toast-bar');
    bar.textContent = msg;
    bar.classList.remove('hidden');
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      bar.classList.add('hidden');
    }, 3400);
  }

  private render(snap: GameSnapshot): void {
    const isPlaying = snap.screen === 'playing';
    const isTitle = snap.screen === 'title';
    const isOver = snap.screen === 'gameover';

    $('screen-title').classList.toggle('hidden', !isTitle);
    $('hud-top').classList.toggle('hidden', isTitle);
    $('hud-columns').classList.toggle('hidden', isTitle);
    $('screen-gameover').classList.toggle('hidden', !isOver);

    // Top bar stats
    $('hud-week').textContent = snap.endless
      ? `Week ${snap.week}`
      : `Week ${snap.week} / ${snap.maxWeeks}`;
    $('hud-season').textContent = snap.season;
    $('hud-week-bar').style.width = `${Math.round(snap.weekProgress * 100)}%`;

    $('hud-funds').textContent = snap.funds < 0 ? `-$${Math.abs(snap.funds)}` : `$${snap.funds}`;
    $('hud-staff').textContent = `${snap.staffAvailable} / ${snap.staffTotal}`;
    $('hud-supplies').textContent = `${snap.supplies}`;
    $('hud-influence').textContent = `${snap.influence}`;
    $('hud-health').textContent = `${snap.neighborhoodHealth}%`;
    $('hud-score').textContent = `${snap.score}`;

    const healthPill = $('hud-health').parentElement;
    if (healthPill) {
      healthPill.classList.toggle('low', snap.neighborhoodHealth <= 35);
    }

    $('btn-pause').textContent = snap.paused ? 'Resume' : 'Pause';
    $('btn-pause').classList.toggle('active', snap.paused);
    $('btn-speed').textContent = `${snap.speed}x`;
    $('btn-speed').classList.toggle('active', snap.speed === 2);
    $('btn-mute').textContent = this.audio.isMuted() ? 'Muted' : 'Sound';

    // Outbreak Alert Ribbon
    const outbreakBanner = $('outbreak-banner');
    if (isPlaying && snap.activeOutbreaks > 0) {
      const names = snap.wards
        .filter((w) => w.hasOutbreak)
        .map((w) => w.name)
        .join(', ');
      $('outbreak-banner-text').textContent =
        snap.recoveryWardsCount > 0
          ? `Outbreak in ${names} — Recovery Ward active (${snap.recoveryWardsCount}). Dispatch Sanitation!`
          : `Waterborne Outbreak in ${names}! Convert a room to Recovery Ward & dispatch Sanitation!`;
      outbreakBanner.classList.remove('hidden');
    } else {
      outbreakBanner.classList.add('hidden');
    }

    // Left Drawer: Settlement House Rooms
    this.renderRooms(snap);

    // Right Drawer: Selected Tenement Ward & Funding
    this.renderWardInspector(snap);
    this.renderFunding(snap);

    // Civic Event Modal
    this.renderCivicEvent(snap);

    // Victory / Game Over Summary
    if (isOver) {
      $('summary-eyebrow').textContent = snap.victory ? '12-Week Term Complete' : 'Term Ended';
      $('summary-title').textContent = snap.victory
        ? 'A Thriving Neighborhood'
        : 'Hearth & Ward Closed';
      $('summary-reason').textContent = snap.gameOverReason;
      $('sum-weeks').textContent = `${snap.week}`;
      $('sum-score').textContent = `${snap.score}`;
      $('sum-health').textContent = `${snap.neighborhoodHealth}%`;
      $('sum-badges').textContent = `${snap.badges.length}`;
      $('btn-endless').classList.toggle('hidden', !snap.victory);
    }
  }

  private renderRooms(snap: GameSnapshot): void {
    const list = $('rooms-list');
    // Rebuild cleanly only when structure or key states change
    list.innerHTML = '';

    for (const room of snap.rooms) {
      const card = document.createElement('div');
      card.className = `room-card ${
        room.mode === 'recovery' ? 'ward-mode' : room.mode === 'active' ? 'active' : ''
      }`;

      const tagLabel =
        room.mode === 'recovery'
          ? 'Recovery Ward'
          : room.mode === 'active'
            ? `Open · Lv.${room.level}`
            : `Closed · Lv.${room.level}`;

      card.innerHTML = `
        <div class="room-top">
          <span class="room-name">${room.name}</span>
          <span class="room-tag">${tagLabel}</span>
        </div>
        <div class="room-desc">${
          room.mode === 'recovery'
            ? 'Treats waterborne outbreaks & shields neighborhood health.'
            : room.shortDesc
        }</div>
        <div class="room-btns"></div>
      `;

      const btns = card.querySelector('.room-btns') as HTMLElement;

      // Toggle Open / Close button
      const toggleBtn = document.createElement('button');
      toggleBtn.className = `mini-btn ${room.mode === 'active' ? 'teal' : ''}`;
      toggleBtn.textContent = room.mode === 'idle' ? 'Open (1 Staff)' : 'Close';
      toggleBtn.disabled = room.mode === 'idle' && snap.staffAvailable < room.staffCost;
      toggleBtn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.sim.toggleRoom(room.id as RoomId);
      });
      btns.appendChild(toggleBtn);

      // Convert to Recovery Ward / Restore button
      const recBtn = document.createElement('button');
      recBtn.className = `mini-btn ${room.mode === 'recovery' ? 'teal' : 'crimson'}`;
      recBtn.textContent = room.mode === 'recovery' ? 'Restore' : 'Recovery Ward';
      recBtn.disabled = room.mode === 'idle' && snap.staffAvailable < room.staffCost;
      recBtn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.sim.convertRoom(room.id as RoomId);
      });
      btns.appendChild(recBtn);

      // Upgrade button (Lv 1 -> Lv 2)
      if (room.level < 2) {
        const upgBtn = document.createElement('button');
        upgBtn.className = 'mini-btn';
        upgBtn.textContent = `Upgrade $${room.upgradeCost}`;
        upgBtn.disabled = snap.funds < room.upgradeCost;
        upgBtn.addEventListener('click', () => {
          this.audio.unlockAndStartBgm();
          this.sim.upgradeRoom(room.id as RoomId);
        });
        btns.appendChild(upgBtn);
      }

      list.appendChild(card);
    }

    // Service Badges strip
    const badgesIcons = $('badges-icons');
    badgesIcons.innerHTML = '';
    if (snap.badges.length === 0) {
      const none = document.createElement('span');
      none.textContent = 'None yet';
      badgesIcons.appendChild(none);
    } else {
      for (const b of snap.badges) {
        const img = document.createElement('img');
        img.src = 'assets/sprites/service_badge.png';
        img.alt = b.label;
        img.title = b.label;
        img.className = 'badge-mini';
        badgesIcons.appendChild(img);
      }
    }
  }

  private renderWardInspector(snap: GameSnapshot): void {
    const ward = snap.wards.find((w) => w.id === snap.selectedWardId) ?? snap.wards[0];
    if (!ward) return;

    $('ward-title').textContent = ward.name;
    $('ward-subtitle').textContent = ward.subtitle;

    const badge = $('ward-status-badge');
    if (ward.hasOutbreak) {
      badge.textContent = `Active Outbreak (${Math.round(ward.outbreakSeverity)}%)`;
      badge.className = 'ward-badge outbreak';
    } else if (ward.outbreakRisk >= 60) {
      badge.textContent = 'High Outbreak Risk';
      badge.className = 'ward-badge warn';
    } else {
      badge.textContent = 'Stable Ward';
      badge.className = 'ward-badge calm';
    }

    $('m-sanitation-val').textContent = `${Math.round(ward.sanitation)}%`;
    $('m-sanitation').style.width = `${Math.round(ward.sanitation)}%`;

    $('m-crowd-val').textContent = `${Math.round(ward.overcrowding)}%`;
    $('m-crowd').style.width = `${Math.round(ward.overcrowding)}%`;

    $('m-risk-val').textContent = `${Math.round(ward.outbreakRisk)}%`;
    $('m-risk').style.width = `${Math.round(ward.outbreakRisk)}%`;

    $('m-integ-val').textContent = `${Math.round(ward.integration)}%`;
    $('m-integ').style.width = `${Math.round(ward.integration)}%`;

    const btnSan = $('act-sanitize') as HTMLButtonElement;
    btnSan.disabled = snap.supplies < 1 || snap.staffAvailable < 1;

    const btnHouse = $('act-housing') as HTMLButtonElement;
    btnHouse.disabled = snap.funds < 25 || snap.staffAvailable < 1;

    const btnTriage = $('act-triage') as HTMLButtonElement;
    btnTriage.classList.toggle('hidden', !ward.hasOutbreak);
    btnTriage.disabled = snap.supplies < 2 || snap.funds < 20;
  }

  private renderFunding(snap: GameSnapshot): void {
    ($('fund-supplies') as HTMLButtonElement).disabled = snap.funds < 25;

    const btnPenny = $('fund-penny') as HTMLButtonElement;
    btnPenny.disabled = snap.pennyCooldown > 0;
    $('fund-penny-cost').textContent =
      snap.pennyCooldown > 0 ? `Ready in ${snap.pennyCooldown}s` : '+$35 · +3% Health';

    const btnGala = $('fund-gala') as HTMLButtonElement;
    btnGala.disabled = snap.galaCooldown > 0 || snap.influence < 2;
    $('fund-gala-cost').textContent =
      snap.galaCooldown > 0 ? `Ready in ${snap.galaCooldown}s` : '2 Petitions → +$95';

    const btnGrant = $('fund-grant') as HTMLButtonElement;
    btnGrant.disabled = snap.grantCooldown > 0 || snap.influence < 5;
    $('fund-grant-cost').textContent =
      snap.grantCooldown > 0
        ? `Ready in ${snap.grantCooldown}s`
        : 'Req 5 Petitions → +$110 & +2 Sup';
  }

  private renderCivicEvent(snap: GameSnapshot): void {
    const modal = $('modal-event');
    const ev = snap.pendingEvent;
    if (!ev || snap.screen !== 'playing') {
      modal.classList.add('hidden');
      this.lastEventId = null;
      return;
    }

    modal.classList.remove('hidden');
    if (this.lastEventId === ev.id) return;
    this.lastEventId = ev.id;

    $('event-type').textContent = ev.eyebrow;
    $('event-title').textContent = ev.title;
    $('event-desc').textContent = ev.description;

    const choicesBox = $('event-choices');
    choicesBox.innerHTML = '';

    ev.choices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.className = `action-btn ${idx === 0 ? 'primary' : ''}`;
      btn.disabled = snap.influence < choice.influenceCost || snap.funds < choice.fundsCost;
      btn.innerHTML = `
        <span class="act-name">${choice.label}</span>
        <span class="act-cost">${choice.effectHint}</span>
      `;
      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.sim.resolveEvent(idx);
      });
      choicesBox.appendChild(btn);
    });
  }
}

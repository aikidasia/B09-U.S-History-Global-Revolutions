import { MOVEMENT_ORDER, MOVEMENTS } from '../data/campaignData';
import { AudioSystem } from '../systems/AudioSystem';
import { CampaignEngine } from '../systems/CampaignEngine';
import { CampaignSnapshot, MovementId } from '../types';

export class EditorialUI {
  private engine: CampaignEngine;
  private audio: AudioSystem;

  private masthead = document.getElementById('masthead')!;
  private middleRow = document.getElementById('middle-row')!;
  private bottomBar = document.getElementById('bottom-bar')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private eventOverlay = document.getElementById('event-overlay')!;
  private helpOverlay = document.getElementById('help-overlay')!;
  private gameoverOverlay = document.getElementById('gameover-overlay')!;

  private hudWeek = document.getElementById('hud-week')!;
  private hudRep = document.getElementById('hud-rep')!;
  private barRep = document.getElementById('bar-rep')!;
  private hudUnity = document.getElementById('hud-unity')!;
  private barUnity = document.getElementById('bar-unity')!;
  private hudBills = document.getElementById('hud-bills')!;

  private resPress = document.getElementById('res-press')!;
  private resLecture = document.getElementById('res-lecture')!;
  private resPetition = document.getElementById('res-petition')!;
  private ticker = document.getElementById('dispatch-ticker')!;

  private townPanel = document.getElementById('town-panel')!;
  private tpName = document.getElementById('tp-name')!;
  private tpSub = document.getElementById('tp-sub')!;
  private tpBadges = document.getElementById('tp-badges')!;
  private tpAssigned = document.getElementById('tp-assigned')!;
  private tpRoutes = document.getElementById('tp-routes')!;

  private allocPress = document.getElementById('alloc-press') as HTMLButtonElement;
  private allocLecture = document.getElementById('alloc-lecture') as HTMLButtonElement;
  private allocPetition = document.getElementById('alloc-petition') as HTMLButtonElement;
  private btnEditorial = document.getElementById('btn-editorial') as HTMLButtonElement;
  private btnSafehouse = document.getElementById('btn-safehouse') as HTMLButtonElement;
  private endWeekBtn = document.getElementById('end-week-btn') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private evKicker = document.getElementById('ev-kicker')!;
  private evTitle = document.getElementById('ev-title')!;
  private evBody = document.getElementById('ev-body')!;
  private evChoices = document.getElementById('ev-choices')!;

  private goKicker = document.getElementById('go-kicker')!;
  private goTitle = document.getElementById('go-title')!;
  private goBody = document.getElementById('go-body')!;
  private goSummary = document.getElementById('go-summary')!;

  private lastEventId: string | null = null;

  constructor(engine: CampaignEngine, audio: AudioSystem) {
    this.engine = engine;
    this.audio = audio;
    this.bindStaticControls();
    this.engine.on('stateChanged', (snap) => this.render(snap));
    this.render(this.engine.getSnapshot());
  }

  private bindStaticControls(): void {
    const triggerStart = () => {
      if (this.engine.getSnapshot().screen !== 'title') return;
      this.audio.unlockAndStartBgm();
      this.engine.startNewCampaign();
    };

    document.getElementById('btn-start-campaign')?.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerStart();
    });

    this.titleOverlay.addEventListener('click', () => {
      triggerStart();
    });

    window.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && this.engine.getSnapshot().screen === 'title') {
        e.preventDefault();
        triggerStart();
      }
    });

    document.getElementById('btn-restart-campaign')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.engine.startNewCampaign();
    });

    document.getElementById('btn-help')?.addEventListener('click', () => {
      this.audio.play('quill_rustle');
      this.helpOverlay.classList.remove('hidden');
    });

    document.getElementById('btn-close-help')?.addEventListener('click', () => {
      this.audio.play('quill_rustle');
      this.helpOverlay.classList.add('hidden');
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    document.getElementById('tp-close')?.addEventListener('click', () => {
      this.engine.selectTown(null);
    });

    document.querySelectorAll<HTMLButtonElement>('.mov-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mov = btn.dataset.mov as MovementId;
        this.engine.selectMovement(mov);
      });
    });

    this.allocPress.addEventListener('click', () => {
      const id = this.engine.getSnapshot().selectedTownId;
      if (id) this.engine.allocateResource(id, 'press');
    });
    this.allocLecture.addEventListener('click', () => {
      const id = this.engine.getSnapshot().selectedTownId;
      if (id) this.engine.allocateResource(id, 'lecture');
    });
    this.allocPetition.addEventListener('click', () => {
      const id = this.engine.getSnapshot().selectedTownId;
      if (id) this.engine.allocateResource(id, 'petition');
    });

    this.btnEditorial.addEventListener('click', () => {
      const id = this.engine.getSnapshot().selectedTownId;
      if (id) this.engine.publishFieryEditorial(id);
    });

    this.btnSafehouse.addEventListener('click', () => {
      const id = this.engine.getSnapshot().selectedTownId;
      if (id) this.engine.toggleSafehouse(id);
    });

    this.endWeekBtn.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.engine.advanceWeek();
    });
  }

  public render(snap: CampaignSnapshot): void {
    const isPlaying = snap.screen === 'playing';
    const isTitle = snap.screen === 'title';
    const isGameOver = snap.screen === 'gameover';

    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.masthead.classList.toggle('hidden', isTitle);
    this.middleRow.classList.toggle('hidden', isTitle);
    this.bottomBar.classList.toggle('hidden', isTitle);
    this.gameoverOverlay.classList.toggle('hidden', !isGameOver);

    // Top Masthead stats
    const passedBills = MOVEMENT_ORDER.filter((m) => snap.bills[m].passed).length;
    this.hudWeek.textContent = `${Math.min(snap.week, snap.maxWeeks)} / ${snap.maxWeeks}`;
    this.hudRep.textContent = `${snap.reputation}`;
    this.barRep.style.width = `${snap.reputation}%`;
    this.barRep.style.background = snap.reputation <= 25 ? '#9c2b23' : '#b38637';

    this.hudUnity.textContent = `${snap.unity}`;
    this.barUnity.style.width = `${snap.unity}%`;
    this.barUnity.style.background = snap.unity <= 25 ? '#9c2b23' : '#2d5e43';

    this.hudBills.textContent = `${passedBills} / 3`;
    this.btnMute.textContent = this.audio.isMuted() ? 'Sound: Off' : 'Sound: On';

    // Resource tray
    this.resPress.textContent = `${snap.resourcesLeft.press} / ${snap.resourcesMax.press}`;
    this.resLecture.textContent = `${snap.resourcesLeft.lecture} / ${snap.resourcesMax.lecture}`;
    this.resPetition.textContent = `${snap.resourcesLeft.petition} / ${snap.resourcesMax.petition}`;

    // Ticker
    this.ticker.innerHTML = `<strong>Dispatch:</strong> ${this.escapeHtml(snap.tickerMessage)}`;

    // Petition-Scroll Bills
    for (const mov of MOVEMENT_ORDER) {
      const bill = snap.bills[mov];
      const pct = Math.min(100, Math.round((bill.signatures / bill.target) * 100));
      const card = document.getElementById(`bill-card-${mov}`)!;
      const pctEl = document.getElementById(`bill-pct-${mov}`)!;
      const fillEl = document.getElementById(`bill-fill-${mov}`)!;
      const statusEl = document.getElementById(`bill-status-${mov}`)!;

      card.classList.toggle('passed', bill.passed);
      pctEl.textContent = bill.passed ? 'PASSED' : `${pct}%`;
      fillEl.style.width = `${bill.passed ? 100 : pct}%`;
      statusEl.textContent = bill.passed ? 'Enacted in Albany' : `${bill.signatures} / ${bill.target} sigs`;
    }

    // Town Dispatch Drawer
    if (isPlaying && snap.selectedTownId) {
      const town = snap.towns[snap.selectedTownId];
      this.townPanel.classList.remove('hidden');
      this.tpName.textContent = town.name;
      this.tpSub.textContent = town.subtitle;

      const oppClass = town.opposition >= 55 ? 'badge badge-opp-high' : 'badge';
      const badges: string[] = [
        `<span class="badge">${town.specialtyLabel}</span>`,
        `<span class="${oppClass}">Opposition: ${town.opposition}%</span>`
      ];
      if (town.localAllianceActive) badges.push('<span class="badge badge-alliance">★ Local Alliance +35%</span>');
      if (town.safehouseActive) badges.push('<span class="badge badge-safe">Safehouse Shield</span>');
      if (town.rivalPamphletActive) badges.push('<span class="badge badge-opp-high">Rival Pamphlets!</span>');
      this.tpBadges.innerHTML = badges.join('');

      document.querySelectorAll<HTMLButtonElement>('.mov-tab').forEach((tab) => {
        tab.classList.toggle('active', tab.dataset.mov === snap.selectedMovement);
      });

      this.allocPress.disabled = snap.resourcesLeft.press <= 0 || !!snap.activeEvent;
      this.allocLecture.disabled = snap.resourcesLeft.lecture <= 0 || !!snap.activeEvent;
      this.allocPetition.disabled = snap.resourcesLeft.petition <= 0 || !!snap.activeEvent;

      // Assigned chips
      this.tpAssigned.innerHTML = '';
      if (town.assignments.length === 0) {
        this.tpAssigned.innerHTML = '<span style="font-size:12px;color:#6c5b4a;font-style:italic;">No resources assigned yet.</span>';
      } else {
        for (const asg of town.assignments) {
          const chip = document.createElement('button');
          chip.className = 'assigned-chip';
          chip.dataset.mov = asg.movement;
          const resLabel = asg.resource === 'press' ? 'Press' : asg.resource === 'lecture' ? 'Lecture' : 'Petition';
          chip.textContent = `${resLabel} · ${MOVEMENTS[asg.movement].shortName} ×`;
          chip.addEventListener('click', () => this.engine.recallAssignment(town.id, asg.id));
          this.tpAssigned.appendChild(chip);
        }
      }

      // Tactics buttons
      this.btnEditorial.disabled = town.editorialPublished || snap.resourcesLeft.press <= 0 || !!snap.activeEvent;
      this.btnEditorial.textContent = town.editorialPublished
        ? 'Editorial Printed'
        : town.rivalPamphletActive
          ? 'Counter Pamphlets (1 Press)'
          : 'Fiery Editorial (1 Press)';
      this.btnSafehouse.textContent = town.safehouseActive ? 'Safehouse: Active' : 'Safehouse: Off';

      // Connected routes (Coded Courier toggle + weather status)
      const connected = snap.routes.filter((r) => r.from === town.id || r.to === town.id);
      this.tpRoutes.innerHTML = `<div class="tray-heading">Courier Routes (${snap.codedCouriersUsed}/${snap.codedCouriersMax} Coded)</div>`;
      for (const r of connected) {
        const otherId = r.from === town.id ? r.to : r.from;
        const otherName = snap.towns[otherId].name;
        const row = document.createElement('div');
        row.className = 'route-item';

        const status = r.weatherDelayed
          ? r.codedCourier
            ? 'Storm Bypassed'
            : 'Weather Delay!'
          : r.allianceFlowActive
            ? 'Coalition Link'
            : 'Clear';

        const left = document.createElement('span');
        left.innerHTML = `<strong>→ ${this.escapeHtml(otherName)}</strong> <small style="color:${r.weatherDelayed && !r.codedCourier ? '#9c2b23' : '#5a4a3a'}">(${status})</small>`;

        const btn = document.createElement('button');
        btn.className = `ed-btn ed-btn-sm${r.codedCourier ? ' ed-btn-brass' : ''}`;
        btn.textContent = r.codedCourier ? 'Coded: On' : 'Code Route';
        btn.addEventListener('click', () => this.engine.toggleCodedCourier(r.id));

        row.appendChild(left);
        row.appendChild(btn);
        this.tpRoutes.appendChild(row);
      }
    } else {
      this.townPanel.classList.add('hidden');
    }

    this.endWeekBtn.disabled = !!snap.activeEvent || !isPlaying;

    // Gazette Event Modal
    if (snap.activeEvent && isPlaying) {
      this.eventOverlay.classList.remove('hidden');
      if (this.lastEventId !== snap.activeEvent.id) {
        this.lastEventId = snap.activeEvent.id;
        this.evKicker.textContent = snap.activeEvent.kicker;
        this.evTitle.textContent = snap.activeEvent.title;
        this.evBody.textContent = snap.activeEvent.body;
        this.evChoices.innerHTML = '';
        snap.activeEvent.choices.forEach((choice, idx) => {
          const btn = document.createElement('button');
          btn.className = 'choice-btn';
          btn.innerHTML = `<span class="choice-title">${this.escapeHtml(choice.label)}</span><span class="choice-effect">${this.escapeHtml(choice.effectHint)}</span>`;
          btn.addEventListener('click', () => this.engine.resolveEventChoice(idx));
          this.evChoices.appendChild(btn);
        });
      }
    } else {
      this.eventOverlay.classList.add('hidden');
      this.lastEventId = null;
    }

    // Victory / Defeat Broadsheet
    if (isGameOver) {
      this.goKicker.textContent = snap.victory
        ? 'Extra Edition · Historic Reform Enacted!'
        : 'Extra Edition · Session Adjourned';
      this.goTitle.textContent = snap.victory ? 'Reform Coalition Triumphant!' : 'Campaign Adjourned';
      this.goBody.textContent = snap.endReason;
      this.goSummary.innerHTML = `
        <div class="summary-cell"><strong>Bills Enacted:</strong> ${passedBills} / 3</div>
        <div class="summary-cell"><strong>Total Signatures:</strong> ${snap.totalSignatures.toLocaleString()}</div>
        <div class="summary-cell"><strong>Final Reputation:</strong> ${snap.reputation} / 100</div>
        <div class="summary-cell"><strong>Coalition Unity:</strong> ${snap.unity} / 100</div>
      `;
    }
  }

  private escapeHtml(str: string): string {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}

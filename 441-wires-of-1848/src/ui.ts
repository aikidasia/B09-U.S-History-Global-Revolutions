import type { AudioController } from './audio';
import type { GameSimulation } from './simulation';
import type { CityId } from './types';

const SCRAMBLE_GLYPHS = '░▒▓#/%*§~';

function scrambleText(input: string, phase: number): string {
  let out = '';
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === ' ' || ch === ':' || ch === '—') {
      out += ch;
    } else if (((i * 7 + phase) % 11) < 3) {
      out += SCRAMBLE_GLYPHS[(i + phase) % SCRAMBLE_GLYPHS.length];
    } else {
      out += ch;
    }
  }
  return out;
}

export class UIController {
  private sim: GameSimulation;
  private audio: AudioController;
  private onStartCb: () => void;
  private onRestartCb: () => void;

  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private hudDate = document.getElementById('hud-date')!;
  private hudPhase = document.getElementById('hud-phase')!;
  private valUnity = document.getElementById('val-unity')!;
  private barUnity = document.getElementById('bar-unity')!;
  private valThreat = document.getElementById('val-threat')!;
  private barThreat = document.getElementById('bar-threat')!;
  private valBw = document.getElementById('val-bw')!;
  private barBw = document.getElementById('bar-bw')!;
  private badgeCharters = document.getElementById('badge-charters')!;
  private badgeSerfdom = document.getElementById('badge-serfdom')!;
  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private alertBanner = document.getElementById('alert-banner')!;
  private actionTitle = document.getElementById('action-title')!;
  private actionDetail = document.getElementById('action-detail')!;
  private actionButtons = document.getElementById('action-buttons')!;

  private tickerLabel = document.getElementById('ticker-label')!;
  private tickerText = document.getElementById('ticker-text')!;

  private titleOverlay = document.getElementById('title-overlay')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;

  private charterModal = document.getElementById('charter-modal')!;
  private charterKicker = document.getElementById('charter-kicker')!;
  private charterTitle = document.getElementById('charter-title')!;
  private charterBody = document.getElementById('charter-body')!;
  private charterChoices = document.getElementById('charter-choices')!;

  private gameoverOverlay = document.getElementById('gameover-overlay')!;
  private endKicker = document.getElementById('end-kicker')!;
  private endTitle = document.getElementById('end-title')!;
  private endDesc = document.getElementById('end-desc')!;
  private endCharters = document.getElementById('end-charters')!;
  private endUnity = document.getElementById('end-unity')!;
  private endSerfdom = document.getElementById('end-serfdom')!;
  private endScore = document.getElementById('end-score')!;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  private lastCharterId: string | null = null;
  private lastActionKey = '';
  private scrambleTick = 0;

  constructor(
    sim: GameSimulation,
    audio: AudioController,
    onStart: () => void,
    onRestart: () => void
  ) {
    this.sim = sim;
    this.audio = audio;
    this.onStartCb = onStart;
    this.onRestartCb = onRestart;

    this.btnStart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playUiClick();
      this.onStartCb();
    });

    this.btnRestart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playUiClick();
      this.onRestartCb();
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playUiClick();
      if (this.sim.screen === 'playing') {
        this.sim.paused = !this.sim.paused;
        this.sync();
      }
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'Muted' : 'Sound On';
    });

    this.btnMute.textContent = this.audio.isMuted() ? 'Muted' : 'Sound On';
  }

  public setReady(): void {
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Begin Dispatches';
  }

  public forceRefreshActions(): void {
    this.lastActionKey = '';
    this.sync();
  }

  public sync(): void {
    const s = this.sim.getSummary();

    // Screen overlays
    const showHud = s.screen === 'playing' || s.screen === 'charter';
    this.hudTop.classList.toggle('visible', showHud);
    this.hudBottom.classList.toggle('visible', showHud);
    this.titleOverlay.classList.toggle('open', s.screen === 'title');
    this.gameoverOverlay.classList.toggle('open', s.screen === 'gameover');

    // Top HUD values
    this.hudDate.textContent = s.monthLabel;
    this.hudPhase.textContent = s.paused ? 'Paused' : `Score ${s.score}`;
    this.valUnity.textContent = `${s.unity}%`;
    this.barUnity.style.width = `${s.unity}%`;
    this.valThreat.textContent = `${s.threat}%`;
    this.barThreat.style.width = `${s.threat}%`;
    this.valBw.textContent = `${s.bandwidth}`;
    this.barBw.style.width = `${s.bandwidth}%`;

    this.badgeCharters.textContent = `Charters ${s.chartersRatified}/5`;
    if (s.serfdomAbolished) {
      this.badgeSerfdom.style.display = 'inline-block';
      this.badgeSerfdom.classList.add('serfdom-done');
    } else {
      this.badgeSerfdom.style.display = 'none';
    }

    this.btnPause.textContent = s.paused ? 'Resume' : 'Pause';

    // Flashing red connection-failure banner
    if (s.alertMessage && s.screen === 'playing') {
      this.alertBanner.textContent = s.alertMessage;
      this.alertBanner.classList.add('active');
    } else {
      this.alertBanner.classList.remove('active');
    }

    // Ticker (with storm scrambling!)
    if (this.sim.tickerScrambled) {
      this.scrambleTick = (this.scrambleTick + 1) % 999;
      this.tickerLabel.textContent = 'STORM STATIC';
      this.tickerLabel.classList.add('storm');
      this.tickerText.classList.add('scrambled');
      this.tickerText.textContent = `+++ ${scrambleText(this.sim.tickerHeadline, Math.floor(this.scrambleTick / 4))} +++`;
    } else {
      this.tickerLabel.textContent = 'TELEGRAPH';
      this.tickerLabel.classList.remove('storm');
      this.tickerText.classList.remove('scrambled');
      this.tickerText.textContent = `+++ ${this.sim.tickerHeadline} +++`;
    }

    // Context action bar
    this.renderActionBar();

    // Charter negotiation modal
    if (s.screen === 'charter' && this.sim.activeCharter) {
      this.charterModal.classList.add('open');
      if (this.lastCharterId !== this.sim.activeCharter.id) {
        this.lastCharterId = this.sim.activeCharter.id;
        this.renderCharterModal();
      }
    } else {
      this.charterModal.classList.remove('open');
      this.lastCharterId = null;
    }

    // Game Over summary
    if (s.screen === 'gameover') {
      this.endKicker.textContent = `${s.monthLabel} · Final Broadsheet`;
      this.endTitle.textContent = s.victory
        ? 'Constitutional Europe Holds'
        : 'Conservative Reaction Prevails';
      this.endDesc.textContent = s.victory
        ? 'Your telegraph network kept liberal reformers, urban artisans, and national assemblies united across Europe’s capitals.'
        : this.sim.defeatReason ||
          'Conservative monarchies regrouped and silenced the assemblies of 1848.';
      this.endCharters.textContent = `${s.chartersRatified} / 5`;
      this.endUnity.textContent = `${s.unity}%`;
      this.endSerfdom.textContent = s.serfdomAbolished ? 'Ended Permanently' : 'Preserved';
      this.endScore.textContent = `${s.score}`;
    }
  }

  private renderActionBar(): void {
    const sel = this.sim.selected;
    if (!sel) return;

    if (sel.kind === 'city') {
      const city = this.sim.cities[sel.id as CityId];
      if (!city) return;
      const bw = Math.floor(this.sim.bandwidth);
      const ready = !city.charterRatified && city.charterProgress >= 100;
      const key = `city:${city.id}:${city.isOffline}:${city.charterRatified}:${ready}:${bw >= 12}:${bw >= 10}`;
      this.actionTitle.textContent = `${city.name} — ${city.subtitle}`;
      this.actionDetail.textContent = `Signal ${Math.round(city.signal)}% · Charter ${
        city.charterRatified ? 'Ratified' : `${Math.round(city.charterProgress)}%`
      } · Liberals ${city.liberals}% · Artisans ${city.artisans}%`;

      if (key === this.lastActionKey) return;
      this.lastActionKey = key;
      this.actionButtons.innerHTML = '';

      if (ready) {
        const b = this.makeBtn('Negotiate Charter', 'primary', () => {
          this.audio.playUiClick();
          this.sim.openCharterForCity(city.id);
          this.sync();
        });
        this.actionButtons.appendChild(b);
      }

      const btnDispatch = this.makeBtn('Transmit Dispatch (-12)', 'primary', () => {
        this.audio.unlockAndStartBgm();
        this.sim.dispatchFromCity(city.id);
        this.forceRefreshActions();
      });
      btnDispatch.disabled = bw < 12;
      this.actionButtons.appendChild(btnDispatch);

      const btnBoost = this.makeBtn(
        city.isOffline ? 'Restore Signal (-10)' : 'Boost Signal (-10)',
        city.isOffline ? 'danger' : '',
        () => {
          this.audio.unlockAndStartBgm();
          this.sim.boostCitySignal(city.id);
          this.forceRefreshActions();
        }
      );
      btnBoost.disabled = bw < 10;
      this.actionButtons.appendChild(btnBoost);
    } else if (sel.kind === 'wire') {
      const wire = this.sim.getWire(sel.id);
      if (!wire) return;
      const bw = Math.floor(this.sim.bandwidth);
      const key = `wire:${wire.id}:${wire.status}:${bw >= 16}:${bw >= 12}:${bw >= 8}`;

      const statusLabel =
        wire.status === 'cut'
          ? 'SABOTAGED (SPARKING)'
          : wire.status === 'jammed'
            ? 'IMPERIAL JAMMING'
            : wire.status === 'repairing'
              ? `REPAIRING ${Math.round(wire.repairProgress * 100)}%`
              : 'OPERATIONAL';

      this.actionTitle.textContent = `${wire.name} — ${statusLabel}`;
      this.actionDetail.textContent =
        wire.status === 'cut'
          ? 'Line severed by saboteurs. Repair copper wire or dispatch a manual courier.'
          : wire.status === 'jammed'
            ? 'Imperial authorities are jamming transmissions. Counter frequency to restore speed.'
            : 'Telegraph pulses flowing cleanly between capitals.';

      if (key === this.lastActionKey) return;
      this.lastActionKey = key;
      this.actionButtons.innerHTML = '';

      if (wire.status === 'cut') {
        const btnRepair = this.makeBtn('Repair Wire (-16)', 'primary', () => {
          this.audio.unlockAndStartBgm();
          this.sim.repairWire(wire.id);
          this.forceRefreshActions();
        });
        btnRepair.disabled = bw < 16;
        this.actionButtons.appendChild(btnRepair);

        const btnCourier = this.makeBtn('Send Courier (-8)', '', () => {
          this.audio.unlockAndStartBgm();
          this.sim.sendManualCourier(wire.id);
          this.forceRefreshActions();
        });
        btnCourier.disabled = bw < 8;
        this.actionButtons.appendChild(btnCourier);
      } else if (wire.status === 'repairing') {
        const btnCourier = this.makeBtn('Send Courier (-8)', '', () => {
          this.audio.unlockAndStartBgm();
          this.sim.sendManualCourier(wire.id);
          this.forceRefreshActions();
        });
        btnCourier.disabled = bw < 8;
        this.actionButtons.appendChild(btnCourier);
      } else if (wire.status === 'jammed') {
        const btnClear = this.makeBtn('Clear Jamming (-12)', 'danger', () => {
          this.audio.unlockAndStartBgm();
          this.sim.clearJamming(wire.id);
          this.forceRefreshActions();
        });
        btnClear.disabled = bw < 12;
        this.actionButtons.appendChild(btnClear);
      } else {
        const btnPulse = this.makeBtn(`Dispatch ${this.sim.cities[wire.from].name} (-12)`, 'primary', () => {
          this.audio.unlockAndStartBgm();
          this.sim.dispatchFromCity(wire.from);
          this.forceRefreshActions();
        });
        btnPulse.disabled = bw < 12;
        this.actionButtons.appendChild(btnPulse);
      }
    }
  }

  private renderCharterModal(): void {
    const dilemma = this.sim.activeCharter;
    if (!dilemma) return;

    this.charterKicker.textContent = dilemma.kicker;
    this.charterTitle.textContent = dilemma.title;
    this.charterBody.textContent = dilemma.body;
    this.charterChoices.innerHTML = '';

    dilemma.choices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';

      const unityTxt =
        choice.unityDelta >= 0 ? `+${choice.unityDelta}% Unity` : `${choice.unityDelta}% Unity`;
      const threatTxt =
        choice.threatDelta <= 0 ? `${choice.threatDelta}% Threat` : `+${choice.threatDelta}% Threat`;
      const bwTxt = choice.bandwidthCost > 0 ? `-${choice.bandwidthCost} BW` : '0 BW';

      btn.innerHTML = `
        <div class="choice-top">
          <span class="choice-label">${choice.label}</span>
          <span class="choice-tag">${choice.tag}</span>
        </div>
        <div class="choice-desc">${choice.description}</div>
        <div class="choice-effects">
          <span class="${choice.unityDelta >= 0 ? 'eff-pos' : 'eff-neg'}">${unityTxt}</span>
          <span class="${choice.threatDelta <= 0 ? 'eff-pos' : 'eff-neg'}">${threatTxt}</span>
          <span class="eff-neu">${bwTxt}</span>
        </div>
      `;

      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.sim.chooseCharterOption(idx);
        this.forceRefreshActions();
      });

      this.charterChoices.appendChild(btn);
    });
  }

  private makeBtn(label: string, variant: string, onClick: () => void): HTMLButtonElement {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `act-btn${variant ? ` ${variant}` : ''}`;
    btn.textContent = label;
    btn.addEventListener('click', onClick);
    return btn;
  }
}

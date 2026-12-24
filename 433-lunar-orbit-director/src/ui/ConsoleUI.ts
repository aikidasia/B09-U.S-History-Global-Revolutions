import {
  ARCHITECTURES,
  MAX_RD_LEVEL,
  MISSIONS,
  PILLAR_INFO,
  RD_LEVEL_COST,
  SPINOFFS,
  formatProgramDate,
} from '../data';
import { ProgramSim } from '../simulation';
import { RetroAudio } from '../audio';
import { LaunchTelemetryState, PillarId, ProgramState } from '../types';

export class ConsoleUI {
  private sim: ProgramSim;
  private audio: RetroAudio;
  private toastTimer: number | null = null;

  // Cached elements
  private topHud = document.getElementById('top-hud')!;
  private bottomConsole = document.getElementById('bottom-console')!;
  private launchStrip = document.getElementById('launch-strip')!;
  private toastBanner = document.getElementById('toast-banner')!;

  private modalTitle = document.getElementById('modal-title')!;
  private modalArch = document.getElementById('modal-arch')!;
  private modalSetback = document.getElementById('modal-setback')!;
  private modalDebrief = document.getElementById('modal-debrief')!;
  private modalSpinoffs = document.getElementById('modal-spinoffs')!;
  private modalEnd = document.getElementById('modal-end')!;

  private hudDate = document.getElementById('hud-date')!;
  private hudMonthsLeft = document.getElementById('hud-months-left')!;
  private hudTimelineFill = document.getElementById('hud-timeline-fill')!;
  private hudPhase = document.getElementById('hud-phase')!;
  private hudBudget = document.getElementById('hud-budget')!;
  private hudScore = document.getElementById('hud-score')!;
  private btnSpinoffs = document.getElementById('btn-spinoffs') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private missionStepBadge = document.getElementById('mission-step-badge')!;
  private missionName = document.getElementById('mission-name')!;
  private missionDesc = document.getElementById('mission-desc')!;
  private missionReqs = document.getElementById('mission-reqs')!;
  private archSummary = document.getElementById('arch-summary')!;
  private rdList = document.getElementById('rd-list')!;
  private launchDurationBadge = document.getElementById('launch-duration-badge')!;
  private reliabilityVal = document.getElementById('reliability-val')!;
  private launchMeta = document.getElementById('launch-meta')!;
  private btnLaunch = document.getElementById('btn-launch') as HTMLButtonElement;
  private btnResearchQ = document.getElementById('btn-research-q') as HTMLButtonElement;

  private telemPhase = document.getElementById('telem-phase')!;
  private telemAlt = document.getElementById('telem-alt')!;
  private telemVel = document.getElementById('telem-vel')!;
  private telemRng = document.getElementById('telem-rng')!;
  private telemStatus = document.getElementById('telem-status')!;

  private titleBestRecord = document.getElementById('title-best-record')!;
  private archGrid = document.getElementById('arch-grid')!;
  private setbackTitle = document.getElementById('setback-title')!;
  private setbackDesc = document.getElementById('setback-desc')!;
  private setbackSafeInfo = document.getElementById('setback-safe-info')!;
  private setbackRiskInfo = document.getElementById('setback-risk-info')!;

  private debriefEyebrow = document.getElementById('debrief-eyebrow')!;
  private debriefTitle = document.getElementById('debrief-title')!;
  private debriefSummary = document.getElementById('debrief-summary')!;
  private debriefStats = document.getElementById('debrief-stats')!;
  private debriefSpinoffs = document.getElementById('debrief-spinoffs')!;

  private spinoffGrid = document.getElementById('spinoff-grid')!;

  private endEyebrow = document.getElementById('end-eyebrow')!;
  private endTitle = document.getElementById('end-title')!;
  private endSummary = document.getElementById('end-summary')!;
  private endMetrics = document.getElementById('end-metrics')!;

  constructor(sim: ProgramSim, audio: RetroAudio) {
    this.sim = sim;
    this.audio = audio;
    this.bindEvents();

    this.sim.on('change', (state: ProgramState) => this.render(state));
    this.sim.on('telemetryTick', (launch: LaunchTelemetryState) => this.renderTelemetry(launch));
    this.sim.on('toast', (msg: string) => this.showToast(msg));

    this.render(this.sim.state);
  }

  private bindEvents(): void {
    document.getElementById('btn-start-game')!.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.startGame();
    });

    this.btnLaunch.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.launchCurrentMission();
    });

    this.btnResearchQ.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.advanceResearchQuarter();
    });

    document.getElementById('btn-fast-forward')!.addEventListener('click', () => {
      this.sim.fastForwardLaunch();
    });

    document.getElementById('btn-safety-review')!.addEventListener('click', () => {
      this.sim.resolveSetback(true);
    });

    document.getElementById('btn-skip-safety')!.addEventListener('click', () => {
      this.sim.resolveSetback(false);
    });

    document.getElementById('btn-debrief-continue')!.addEventListener('click', () => {
      this.sim.continueDebrief();
    });

    this.btnSpinoffs.addEventListener('click', () => {
      this.audio.play('click');
      this.renderSpinoffsModal(this.sim.state);
      this.modalSpinoffs.classList.remove('hidden');
    });

    document.getElementById('btn-close-spinoffs')!.addEventListener('click', () => {
      this.audio.play('click');
      this.modalSpinoffs.classList.add('hidden');
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'AUDIO OFF' : 'AUDIO ON';
    });

    document.getElementById('btn-restart')!.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.startGame();
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.key === 'm' || e.key === 'M') {
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? 'AUDIO OFF' : 'AUDIO ON';
      } else if (e.key === 'Enter' || e.key === ' ') {
        if (this.sim.state.screen === 'title') {
          e.preventDefault();
          this.audio.unlockAndStartBgm();
          this.sim.startGame();
        } else if (this.sim.state.screen === 'debrief') {
          e.preventDefault();
          this.sim.continueDebrief();
        }
      } else if (e.key === 'Escape') {
        this.modalSpinoffs.classList.add('hidden');
      }
    });
  }

  private showToast(msg: string): void {
    this.toastBanner.textContent = msg;
    this.toastBanner.classList.remove('hidden');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.classList.add('hidden');
    }, 3000);
  }

  render(st: ProgramState): void {
    // Mute button sync
    this.btnMute.textContent = this.audio.isMuted() ? 'AUDIO OFF' : 'AUDIO ON';

    // Visibility switches
    const isTitle = st.screen === 'title';
    const isLaunching = st.screen === 'launching';
    const isPlaying = st.screen === 'playing';

    this.modalTitle.classList.toggle('hidden', !isTitle);
    this.topHud.classList.toggle('hidden', isTitle);
    this.bottomConsole.classList.toggle('hidden', !isPlaying);
    this.launchStrip.classList.toggle('hidden', !isLaunching);

    this.modalArch.classList.toggle('hidden', st.screen !== 'architecture');
    this.modalSetback.classList.toggle('hidden', st.screen !== 'setback');
    this.modalDebrief.classList.toggle('hidden', st.screen !== 'debrief');
    this.modalEnd.classList.toggle('hidden', st.screen !== 'gameover');

    if (isTitle) {
      if (st.highScore > 0) {
        const dateNote = st.bestLandingDate ? ` • BEST LANDING: ${st.bestLandingDate}` : '';
        this.titleBestRecord.textContent = `HIGH SCORE: ${st.highScore}${dateNote}`;
      } else {
        this.titleBestRecord.textContent = 'PLEDGE: LAND A CREW ON THE MOON BEFORE DEC 1969';
      }
      return;
    }

    // Update Top HUD
    const mission = this.sim.getCurrentMission();
    const monthsLeft = Math.max(0, st.deadlineMonth - st.monthIndex);
    const pctElapsed = Math.min(100, Math.round((st.monthIndex / st.deadlineMonth) * 100));

    this.hudDate.textContent = formatProgramDate(st.monthIndex);
    this.hudMonthsLeft.textContent = `${monthsLeft} MO LEFT`;
    this.hudMonthsLeft.style.color = monthsLeft <= 18 ? 'var(--danger)' : 'var(--amber)';
    this.hudTimelineFill.style.width = `${pctElapsed}%`;
    this.hudPhase.textContent = mission.phase;
    this.hudBudget.textContent = `$${st.budget}M`;
    this.hudScore.textContent = `${st.score}`;
    this.btnSpinoffs.textContent = `SPIN-OFFS (${st.unlockedSpinoffs.length}/${SPINOFFS.length})`;

    if (isPlaying) {
      this.renderPlanningConsole(st);
    } else if (isLaunching && st.launch) {
      this.renderTelemetry(st.launch);
    } else if (st.screen === 'architecture') {
      this.renderArchitectureModal(st);
    } else if (st.screen === 'setback' && st.activeSetback) {
      this.renderSetbackModal(st);
    } else if (st.screen === 'debrief' && st.debrief) {
      this.renderDebriefModal(st);
    } else if (st.screen === 'gameover') {
      this.renderEndModal(st);
    }
  }

  private renderPlanningConsole(st: ProgramState): void {
    const mission = this.sim.getCurrentMission();
    const reliability = this.sim.computeReliability();

    this.missionStepBadge.textContent = `MISSION ${mission.index + 1} / ${MISSIONS.length}`;
    this.missionName.textContent = `${mission.name} — ${mission.subtitle}`;
    this.missionDesc.textContent = mission.description;

    // Requirements pills
    const reqs: Array<{ label: string; cur: number; need: number }> = [
      { label: 'HEAT', cur: st.rd.heatShields, need: mission.reqHeat },
      { label: 'GUID', cur: st.rd.guidance, need: mission.reqGuidance },
      { label: 'SAFE', cur: st.rd.safety, need: mission.reqSafety },
    ];
    this.missionReqs.innerHTML = reqs
      .map((r) => {
        const cls = r.cur >= r.need ? 'req-pill met' : 'req-pill warn';
        return `<span class="${cls}">${r.label} LV ${r.cur}/${r.need}</span>`;
      })
      .join('');

    const arch = this.sim.getArchitectureDef();
    if (arch) {
      this.archSummary.classList.remove('hidden');
      this.archSummary.innerHTML = `<span class="req-pill met">ARCH: ${arch.shortName} (${arch.payloadTons}t)</span>`;
    } else {
      this.archSummary.classList.add('hidden');
    }

    // R&D Pillars
    const pillars: PillarId[] = ['heatShields', 'guidance', 'safety'];
    this.rdList.innerHTML = '';
    for (const p of pillars) {
      const info = PILLAR_INFO[p];
      const lvl = st.rd[p];
      const canBuy = lvl < MAX_RD_LEVEL && st.budget >= RD_LEVEL_COST;

      const row = document.createElement('div');
      row.className = 'rd-row';

      let pipsHtml = '';
      for (let i = 1; i <= MAX_RD_LEVEL; i++) {
        pipsHtml += `<span class="rd-pip ${i <= lvl ? 'filled' : ''}"></span>`;
      }

      row.innerHTML = `
        <div class="rd-meta">
          <div class="rd-name-row">
            <span class="rd-name">${info.name}</span>
            <span class="rd-lvl">LV ${lvl} / ${MAX_RD_LEVEL}</span>
          </div>
          <div class="rd-pips">${pipsHtml}</div>
        </div>
        <div class="rd-controls">
          <button class="btn btn-step" type="button" ${canBuy ? '' : 'disabled'}>
            ${lvl >= MAX_RD_LEVEL ? 'MAX' : '+$40M'}
          </button>
        </div>
      `;

      const btn = row.querySelector('button')!;
      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.sim.investPillar(p);
      });
      this.rdList.appendChild(row);
    }

    // Launch readiness
    this.launchDurationBadge.textContent = `+${mission.baseMonths} MO • $${mission.baseCost}M`;
    this.reliabilityVal.textContent = `${reliability}%`;
    this.reliabilityVal.style.color =
      reliability >= 80 ? 'var(--phosphor)' : reliability >= 60 ? 'var(--amber)' : 'var(--danger)';

    const dockingStr = st.geminiDockingMastered ? 'MASTERED (APOLLO 11 READY)' : 'PENDING GEMINI VIII';
    this.launchMeta.innerHTML = `Gemini Docking: <strong style="color:${
      st.geminiDockingMastered ? 'var(--phosphor)' : 'var(--amber)'
    }">${dockingStr}</strong><br/>Crew Safety Margin: ${st.lives} / 2`;
  }

  private renderTelemetry(l: LaunchTelemetryState): void {
    this.telemPhase.textContent = l.stageLabel;
    this.telemAlt.textContent = `${l.altitudeKm.toLocaleString()} km`;
    this.telemVel.textContent = `${l.velocityMs.toLocaleString()} m/s`;
    this.telemRng.textContent = `${l.downrangeKm.toLocaleString()} km`;
    this.telemStatus.textContent = l.statusText;
    this.telemStatus.className = l.statusText.includes('ABORT')
      ? 'hud-value danger'
      : l.statusText.includes('CAUTION')
      ? 'hud-value amber'
      : 'hud-value';
  }

  private renderArchitectureModal(st: ProgramState): void {
    this.archGrid.innerHTML = '';
    for (const arch of ARCHITECTURES) {
      const card = document.createElement('div');
      card.className = `arch-card ${arch.recommended ? 'recommended' : ''}`;
      const lorNote =
        arch.id === 'lor' && st.geminiDockingMastered
          ? '<li>Docking Bonus: <strong style="color:var(--phosphor);">+16% Reliability</strong></li>'
          : `<li>Reliability Mod: <strong>${arch.reliabilityBonus >= 0 ? '+' : ''}${arch.reliabilityBonus}%</strong></li>`;

      card.innerHTML = `
        <div>
          <h3 class="arch-title">${arch.name}</h3>
          <span class="arch-tag">${arch.tag}</span>
          <ul class="arch-stats" style="margin-top:8px;">
            <li>Payload Mass: <strong>${arch.payloadTons} metric tons</strong></li>
            <li>Dev Time: <strong style="color:var(--amber);">+${arch.devMonths} months</strong></li>
            <li>R&amp;D Cost: <strong>$${arch.rdCost}M</strong></li>
            ${lorNote}
          </ul>
          <p class="arch-desc" style="margin:8px 0 0;">${arch.description}</p>
        </div>
        <button class="btn ${arch.recommended ? 'btn-primary' : ''}" type="button">
          SELECT ${arch.shortName}
        </button>
      `;

      card.querySelector('button')!.addEventListener('click', () => {
        this.sim.selectArchitecture(arch.id);
      });
      this.archGrid.appendChild(card);
    }
  }

  private renderSetbackModal(st: ProgramState): void {
    const sb = st.activeSetback!;
    this.setbackTitle.textContent = sb.title.toUpperCase();
    this.setbackDesc.textContent = sb.description;
    this.setbackSafeInfo.textContent = `Costs +${sb.reviewMonths} months and $${sb.reviewCost}M to inspect and redesign before launch. Fixes the flaw and grants +12% launch reliability.`;
    this.setbackRiskInfo.textContent = `0 months delay now, but launches with the flaw active (${Math.round(
      sb.skipFailChance * 100
    )}% failure risk). Failure triggers a ${sb.redesignDelayMonths}-month redesign delay and costs 1 Crew Safety Margin.`;
  }

  private renderDebriefModal(st: ProgramState): void {
    const d = st.debrief!;
    this.debriefEyebrow.textContent = d.success ? 'MISSION ACCOMPLISHED' : 'PROGRAM DELAY & REDESIGN';
    this.debriefTitle.textContent = d.title;
    this.debriefTitle.style.color = d.success ? 'var(--phosphor)' : 'var(--danger)';
    this.debriefSummary.textContent = d.summary;

    const pills: string[] = [
      `<span class="req-pill ${d.success ? 'met' : 'warn'}">+${d.monthsElapsed} MONTHS</span>`,
      `<span class="req-pill met">+$${d.budgetGrant}M FUNDING</span>`,
    ];
    if (d.scoreDelta > 0) {
      pills.push(`<span class="req-pill met">+${d.scoreDelta} SCORE</span>`);
    }
    this.debriefStats.innerHTML = pills.join('');

    if (d.newlyUnlockedSpinoffs.length > 0) {
      this.debriefSpinoffs.classList.remove('hidden');
      this.debriefSpinoffs.innerHTML = d.newlyUnlockedSpinoffs
        .map(
          (sp) =>
            `<div class="spinoff-item unlocked"><div class="spinoff-name"><span>NEW SPIN-OFF: ${sp.name}</span><span class="spinoff-status">UNLOCKED</span></div><div class="spinoff-note">${sp.description}</div></div>`
        )
        .join('');
    } else {
      this.debriefSpinoffs.classList.add('hidden');
      this.debriefSpinoffs.innerHTML = '';
    }
  }

  private renderSpinoffsModal(st: ProgramState): void {
    this.spinoffGrid.innerHTML = SPINOFFS.map((sp) => {
      const unlocked = st.unlockedSpinoffs.includes(sp.id);
      const pillarName = PILLAR_INFO[sp.pillar].name;
      return `
        <div class="spinoff-item ${unlocked ? 'unlocked' : ''}">
          <div class="spinoff-name">
            <span>${sp.name}</span>
            <span class="spinoff-status">${unlocked ? 'UNLOCKED' : `${pillarName.toUpperCase()} LV ${sp.reqLevel}`}</span>
          </div>
          <div class="spinoff-note">${sp.description}</div>
        </div>
      `;
    }).join('');
  }

  private renderEndModal(st: ProgramState): void {
    this.endEyebrow.textContent = st.victory ? '1961 LUNAR PLEDGE FULFILLED' : 'PROGRAM TERMINATED';
    this.endTitle.textContent = st.victory ? 'THE EAGLE HAS LANDED' : 'MISSION OBJECTIVE MISSED';
    this.endTitle.style.color = st.victory ? 'var(--phosphor)' : 'var(--danger)';
    this.endSummary.textContent = st.endReason;

    const archName = this.sim.getArchitectureDef()?.shortName ?? 'N/A';
    this.endMetrics.innerHTML = `
      <span class="badge-chip">FINAL DATE: ${formatProgramDate(st.monthIndex)}</span>
      <span class="badge-chip">SCORE: ${st.score}</span>
      <span class="badge-chip">ARCHITECTURE: ${archName}</span>
      <span class="badge-chip">SPIN-OFFS: ${st.unlockedSpinoffs.length}/${SPINOFFS.length}</span>
    `;
  }
}

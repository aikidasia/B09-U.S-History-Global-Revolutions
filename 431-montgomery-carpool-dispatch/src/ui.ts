import { BoycottSim } from './sim';
import { AudioController } from './audio';
import type { SimSnapshot } from './types';

export class HudController {
  private sim: BoycottSim;
  private audio: AudioController;
  private bannerTimeout: number | null = null;
  private keyHandler: (e: KeyboardEvent) => void;

  // Cached DOM references
  private elDay = document.getElementById('hud-day')!;
  private elDate = document.getElementById('hud-date')!;
  private elCoverage = document.getElementById('hud-coverage')!;
  private elCoverageFill = document.getElementById('hud-coverage-fill')!;
  private elMomentumFill = document.getElementById('hud-momentum-fill')!;
  private elMomentumVal = document.getElementById('hud-momentum-val')!;
  private elFuel = document.getElementById('hud-fuel')!;
  private elTires = document.getElementById('hud-tires')!;
  private elCash = document.getElementById('hud-cash')!;
  private elWagons = document.getElementById('hud-wagons')!;

  private btnSpeed = document.getElementById('btn-speed') as HTMLButtonElement;
  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private btnMechanic = document.getElementById('btn-mechanic') as HTMLButtonElement;
  private metaMechanic = document.getElementById('meta-mechanic')!;
  private btnRally = document.getElementById('btn-rally') as HTMLButtonElement;
  private metaRally = document.getElementById('meta-rally')!;
  private btnSupply = document.getElementById('btn-supply') as HTMLButtonElement;
  private metaSupply = document.getElementById('meta-supply')!;
  private btnAddWagon = document.getElementById('btn-add-wagon') as HTMLButtonElement;
  private metaWagon = document.getElementById('meta-wagon')!;

  private elBanner = document.getElementById('event-banner')!;
  private elBannerTitle = document.getElementById('event-title')!;
  private elBannerDesc = document.getElementById('event-desc')!;

  private titleOverlay = document.getElementById('title-overlay')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;

  private endOverlay = document.getElementById('end-overlay')!;
  private endKicker = document.getElementById('end-kicker')!;
  private endTitle = document.getElementById('end-title')!;
  private endSummary = document.getElementById('end-summary')!;
  private endDays = document.getElementById('end-days')!;
  private endRiders = document.getElementById('end-riders')!;
  private endCoverage = document.getElementById('end-coverage')!;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  constructor(sim: BoycottSim, audio: AudioController) {
    this.sim = sim;
    this.audio = audio;

    this.bindButtons();

    this.keyHandler = (e: KeyboardEvent) => {
      if (this.sim.screen !== 'playing') return;
      if (e.key === '1') this.sim.deployMechanic();
      else if (e.key === '2') this.sim.triggerSundayRally();
      else if (e.key === '3') this.sim.triggerMidnightSupply();
      else if (e.key === '4') this.sim.recruitWagon();
      else if (e.key === ' ') {
        e.preventDefault();
        this.sim.togglePause();
      } else if (e.key.toLowerCase() === 'm') {
        const muted = this.audio.toggleMute();
        this.updateMuteIcon(muted);
      }
    };
    window.addEventListener('keydown', this.keyHandler);

    this.sim.on('snapshot', (snap) => this.render(snap));
    this.sim.on('banner', (title, desc, isAlert) => this.showBanner(title, desc, isAlert));

    this.updateMuteIcon(this.audio.isMuted());
    this.render(this.sim.getSnapshot());
  }

  private bindButtons(): void {
    const startAction = () => {
      this.audio.unlockAndStartBgm();
      this.sim.start();
    };
    this.btnStart.addEventListener('click', startAction);

    // Also allow tapping anywhere on title backdrop to start
    this.titleOverlay.addEventListener('click', (e) => {
      if (e.target === this.titleOverlay) startAction();
    });

    this.btnRestart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.restart();
    });

    this.btnSpeed.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.toggleSpeed();
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.togglePause();
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.updateMuteIcon(muted);
    });

    this.btnMechanic.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.deployMechanic();
    });

    this.btnRally.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.triggerSundayRally();
    });

    this.btnSupply.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.triggerMidnightSupply();
    });

    this.btnAddWagon.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.recruitWagon();
    });
  }

  private updateMuteIcon(muted: boolean): void {
    this.btnMute.textContent = muted ? 'MUTE' : 'SFX';
    this.btnMute.classList.toggle('active', muted);
  }

  private showBanner(title: string, desc: string, isAlert: boolean): void {
    this.elBannerTitle.textContent = title;
    this.elBannerDesc.textContent = desc;
    this.elBanner.classList.toggle('alert', isAlert);
    this.elBanner.classList.add('visible');

    if (this.bannerTimeout !== null) {
      window.clearTimeout(this.bannerTimeout);
    }
    this.bannerTimeout = window.setTimeout(() => {
      this.elBanner.classList.remove('visible');
      this.bannerTimeout = null;
    }, 5200);
  }

  private render(s: SimSnapshot): void {
    // Resilience Counter
    const paddedDay = String(s.day).padStart(3, '0');
    this.elDay.textContent = `DAY ${paddedDay} / ${s.maxDays}`;
    this.elDate.textContent = s.dateLabel;

    // Daily Rider Coverage & 90% Threshold
    this.elCoverage.textContent = `${s.coverage}%`;
    const belowTarget = s.coverage < 90;
    this.elCoverage.classList.toggle('danger', belowTarget);
    this.elCoverageFill.style.width = `${Math.max(0, Math.min(100, s.coverage))}%`;
    this.elCoverageFill.classList.toggle('warn', belowTarget);

    // Boycott Momentum
    this.elMomentumFill.style.width = `${Math.max(0, Math.min(100, s.momentum))}%`;
    this.elMomentumVal.textContent = `${s.momentum}%`;

    // Resources
    this.elFuel.textContent = String(s.fuel);
    this.elFuel.classList.toggle('low', s.fuel < 25);

    this.elTires.textContent = String(s.tires);
    this.elTires.classList.toggle('low', s.tires < 25);

    this.elCash.textContent = `$${s.cash}`;
    this.elCash.classList.toggle('low', s.cash < 25);

    this.elWagons.textContent = `${s.fleetCount}/${s.maxFleet}`;

    // Utility buttons
    this.btnSpeed.textContent = `${s.speedMultiplier}×`;
    this.btnSpeed.classList.toggle('active', s.speedMultiplier > 1);
    this.btnPause.textContent = s.paused ? '▶' : 'II';
    this.btnPause.classList.toggle('active', s.paused);

    // Action Buttons
    const costMult = s.activeEvent?.costMultiplier ?? 1;
    const mechCost = Math.round(20 * costMult);
    const supCost = Math.round(25 * costMult);
    const wagCost = Math.round(40 * costMult);

    this.btnMechanic.disabled = s.screen !== 'playing' || s.mechanicBusy || s.brokenCount === 0;
    this.btnMechanic.classList.toggle('urgent', s.brokenCount > 0 && !s.mechanicBusy);
    this.metaMechanic.textContent = s.mechanicBusy
      ? 'En Route...'
      : s.brokenCount > 0
        ? `$${mechCost} · ${s.brokenCount} Stalled!`
        : `$${mechCost} · All Clear`;

    this.btnRally.disabled = s.screen !== 'playing' || s.rallyCooldown > 0;
    this.metaRally.textContent =
      s.rallyCooldown > 0 ? `Cooldown ${s.rallyCooldown}s` : 'Ready · +Cash & Morale';

    this.btnSupply.disabled = s.screen !== 'playing' || s.supplyCooldown > 0 || s.cash < supCost;
    this.btnSupply.classList.toggle('urgent', (s.fuel < 25 || s.tires < 25) && s.supplyCooldown === 0);
    this.metaSupply.textContent =
      s.supplyCooldown > 0 ? `Cooldown ${s.supplyCooldown}s` : `$${supCost} · +Fuel & Tires`;

    this.btnAddWagon.disabled = s.screen !== 'playing' || s.fleetCount >= s.maxFleet || s.cash < wagCost;
    this.metaWagon.textContent =
      s.fleetCount >= s.maxFleet ? 'Full Fleet' : `$${wagCost} · +1 Carpool`;

    // Overlays — keep HUD hidden behind title and end modals so screens stay clean
    const hudRoot = document.getElementById('hud-root');
    hudRoot?.classList.toggle('hidden', s.screen !== 'playing');

    this.titleOverlay.classList.toggle('hidden', s.screen !== 'title');

    const isEnd = s.screen === 'victory' || s.screen === 'gameover';
    this.endOverlay.classList.toggle('hidden', !isEnd);
    if (isEnd) {
      if (s.screen === 'victory') {
        this.endKicker.textContent = 'December 20, 1956 · Browder v. Gayle';
        this.endTitle.textContent = '381 Days Sustained — Victory!';
        this.endSummary.textContent =
          'Your volunteer carpool network kept Montgomery moving for 381 consecutive days. Economic pressure held firm, and bus segregation has been ruled unconstitutional!';
      } else {
        this.endKicker.textContent = `Boycott Interrupted on Day ${s.day}`;
        this.endTitle.textContent = 'Carpool Network Overwhelmed';
        this.endSummary.textContent =
          'Daily rider coverage stayed below 90% too long and boycott momentum faded. Reorganize the church dispatch hubs and keep backroads ready!';
      }
      this.endDays.textContent = `${s.day} / ${s.maxDays}`;
      this.endRiders.textContent = s.totalRidersServed.toLocaleString();
      this.endCoverage.textContent = `${s.avgCoverage}%`;
    }
  }

  dispose(): void {
    window.removeEventListener('keydown', this.keyHandler);
  }
}

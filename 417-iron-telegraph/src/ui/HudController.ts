import { LogisticsSim } from '../simulation/LogisticsSim';
import { DispatchType, GameStateSnapshot } from '../types';

export class HudController {
  private sim: LogisticsSim;
  private onUnlockAudio: () => void;
  private onPlaySfx: (key: string) => void;
  private onToggleMute: () => boolean;

  private uiLayer: HTMLElement;
  private titleOverlay: HTMLElement;
  private gameoverOverlay: HTMLElement;
  private turningBanner: HTMLElement;

  private hudDate: HTMLElement;
  private hudSeason: HTMLElement;
  private hudRail: HTMLElement;
  private hudCoal: HTMLElement;
  private hudBlockade: HTMLElement;
  private hudCsaRate: HTMLElement;
  private hudHubs: HTMLElement;

  private btnPause: HTMLButtonElement;
  private btn1x: HTMLButtonElement;
  private btn2x: HTMLButtonElement;
  private btnMute: HTMLButtonElement;
  private telegraphKeyBtn: HTMLButtonElement;

  private dispatchText: HTMLElement;
  private hintLine: HTMLElement;
  private tpTitle: HTMLElement;
  private tpBody: HTMLElement;

  private contextCard: HTMLElement;
  private ctxName: HTMLElement;
  private ctxDetail: HTMLElement;
  private ctxActionBtn: HTMLButtonElement;

  private bannerTimer: number | null = null;

  constructor(
    sim: LogisticsSim,
    opts: {
      onUnlockAudio: () => void;
      onPlaySfx: (key: string) => void;
      onToggleMute: () => boolean;
    }
  ) {
    this.sim = sim;
    this.onUnlockAudio = opts.onUnlockAudio;
    this.onPlaySfx = opts.onPlaySfx;
    this.onToggleMute = opts.onToggleMute;

    this.uiLayer = document.getElementById('ui-layer')!;
    this.titleOverlay = document.getElementById('title-overlay')!;
    this.gameoverOverlay = document.getElementById('gameover-overlay')!;
    this.turningBanner = document.getElementById('turning-point-banner')!;

    this.hudDate = document.getElementById('hud-date')!;
    this.hudSeason = document.getElementById('hud-season')!;
    this.hudRail = document.getElementById('hud-rail')!;
    this.hudCoal = document.getElementById('hud-coal')!;
    this.hudBlockade = document.getElementById('hud-blockade')!;
    this.hudCsaRate = document.getElementById('hud-csa-rate')!;
    this.hudHubs = document.getElementById('hud-hubs')!;

    this.btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
    this.btn1x = document.getElementById('btn-1x') as HTMLButtonElement;
    this.btn2x = document.getElementById('btn-2x') as HTMLButtonElement;
    this.btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
    this.telegraphKeyBtn = document.getElementById('telegraph-key-btn') as HTMLButtonElement;

    this.dispatchText = document.getElementById('dispatch-text')!;
    this.hintLine = document.getElementById('hint-line')!;
    this.tpTitle = document.getElementById('tp-title')!;
    this.tpBody = document.getElementById('tp-body')!;

    this.contextCard = document.getElementById('context-card')!;
    this.ctxName = document.getElementById('ctx-name')!;
    this.ctxDetail = document.getElementById('ctx-detail')!;
    this.ctxActionBtn = document.getElementById('ctx-action-btn') as HTMLButtonElement;

    this.bindControls();
    this.bindSimEvents();
    this.render(this.sim.getSnapshot());
  }

  private bindControls(): void {
    const startBtn = document.getElementById('btn-start')!;
    startBtn.addEventListener('click', () => {
      this.onUnlockAudio();
      this.onPlaySfx('telegraph');
      this.sim.startGame();
    });

    const restartBtn = document.getElementById('btn-restart')!;
    restartBtn.addEventListener('click', () => {
      this.onUnlockAudio();
      this.onPlaySfx('telegraph');
      this.sim.reset(true);
    });

    this.btnPause.addEventListener('click', () => {
      this.onPlaySfx('ui');
      this.sim.setSpeed(this.sim.speed === 0 ? 1 : 0);
    });
    this.btn1x.addEventListener('click', () => {
      this.onPlaySfx('ui');
      this.sim.setSpeed(1);
    });
    this.btn2x.addEventListener('click', () => {
      this.onPlaySfx('ui');
      this.sim.setSpeed(2);
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.onToggleMute();
      this.btnMute.textContent = muted ? 'MUTED' : 'AUDIO';
    });

    // Interactive Brass Telegraph Key taps send Morse clicks & trigger readiness or coal surge
    this.telegraphKeyBtn.addEventListener('click', () => {
      this.animateTelegraphKey();
      this.onPlaySfx('telegraph');
      if (this.sim.coal < 35 && this.sim.cooldowns.priority_coal <= 0) {
        this.sim.sendTelegraph('priority_coal');
      } else if (this.sim.cooldowns.boost_readiness <= 0) {
        this.sim.sendTelegraph('boost_readiness');
      } else if (this.sim.cooldowns.coordinate_offensive <= 0) {
        this.sim.sendTelegraph('coordinate_offensive');
      }
    });

    document.querySelectorAll<HTMLButtonElement>('.tg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.dispatch as DispatchType;
        if (this.sim.sendTelegraph(type)) {
          this.animateTelegraphKey();
          this.onPlaySfx('telegraph');
        }
      });
    });

    this.ctxActionBtn.addEventListener('click', () => {
      if (this.sim.selectedHub) {
        this.sim.toggleBlockade(this.sim.selectedHub);
      }
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (this.sim.screen !== 'playing') return;
      if (e.code === 'KeyP') {
        this.sim.setSpeed(this.sim.speed === 0 ? 1 : 0);
      } else if (e.code === 'Digit1') {
        if (this.sim.sendTelegraph('boost_readiness')) {
          this.animateTelegraphKey();
          this.onPlaySfx('telegraph');
        }
      } else if (e.code === 'Digit2') {
        if (this.sim.sendTelegraph('priority_coal')) {
          this.animateTelegraphKey();
          this.onPlaySfx('telegraph');
        }
      } else if (e.code === 'Digit3') {
        if (this.sim.sendTelegraph('coordinate_offensive')) {
          this.animateTelegraphKey();
          this.onPlaySfx('telegraph');
        }
      } else if (e.code === 'Space') {
        e.preventDefault();
        this.telegraphKeyBtn.click();
      }
    });
  }

  private animateTelegraphKey(): void {
    this.telegraphKeyBtn.classList.add('pressed');
    window.setTimeout(() => this.telegraphKeyBtn.classList.remove('pressed'), 140);
  }

  private bindSimEvents(): void {
    this.sim.on('state_changed', (snap) => this.render(snap));

    this.sim.on('historical_dispatch', ({ title, text }) => {
      this.dispatchText.textContent = `${title}: ${text}`;
    });

    this.sim.on('telegraph_sent', ({ message }) => {
      this.dispatchText.textContent = message;
    });

    this.sim.on('turning_point', ({ title, body }) => {
      this.showTurningPointBanner(title, body);
      this.dispatchText.textContent = `${title} ${body}`;
    });

    this.sim.on('game_over', (snap) => {
      this.showGameOver(snap);
    });
  }

  private showTurningPointBanner(title: string, body: string): void {
    this.tpTitle.textContent = title;
    this.tpBody.textContent = body;
    this.turningBanner.classList.add('visible');
    if (this.bannerTimer !== null) window.clearTimeout(this.bannerTimer);
    this.bannerTimer = window.setTimeout(() => {
      this.turningBanner.classList.remove('visible');
    }, 5200);
  }

  private showGameOver(snap: GameStateSnapshot): void {
    const kicker = document.getElementById('go-kicker')!;
    const title = document.getElementById('go-title')!;
    const summary = document.getElementById('go-summary')!;
    const goHubs = document.getElementById('go-hubs')!;
    const goTrains = document.getElementById('go-trains')!;
    const goTurning = document.getElementById('go-turning')!;
    const goScore = document.getElementById('go-score')!;

    kicker.textContent = `CAMPAIGN DISPATCH · ${snap.dateLabel}`;
    title.textContent = snap.outcome === 'victory' ? 'Union Victory' : 'Confederate Stalemate';
    summary.textContent = snap.outcomeReason;
    goHubs.textContent = `${snap.unionHubsCount} / ${snap.totalHubsCount}`;
    goTrains.textContent = `${snap.trainsDelivered}`;

    const tps: string[] = [];
    if (snap.vicksburgCaptured) tps.push('Vicksburg');
    if (snap.atlantaCaptured) tps.push('Atlanta');
    if (snap.richmondCaptured) tps.push('Richmond');
    goTurning.textContent = tps.length > 0 ? tps.join(' & ') : 'None';
    goScore.textContent = `${snap.score}`;
  }

  private render(snap: GameStateSnapshot): void {
    const isPlaying = snap.screen === 'playing';
    const isTitle = snap.screen === 'title';
    const isOver = snap.screen === 'gameover';

    this.titleOverlay.classList.toggle('hud-hidden', !isTitle);
    this.uiLayer.classList.toggle('hud-hidden', !isPlaying);
    this.gameoverOverlay.classList.toggle('hud-hidden', !isOver);

    if (!isPlaying) return;

    this.hudDate.textContent = snap.dateLabel;
    this.hudSeason.textContent =
      snap.season === 'winter'
        ? 'WINTER · SNOW'
        : snap.season === 'spring'
        ? 'SPRING · FLOODS'
        : snap.season === 'summer'
        ? 'SUMMER · RAIDS'
        : 'AUTUMN';
    this.hudSeason.className = `season-badge season-${snap.season}`;

    this.btnPause.classList.toggle('active', snap.speed === 0);
    this.btn1x.classList.toggle('active', snap.speed === 1);
    this.btn2x.classList.toggle('active', snap.speed === 2);

    this.hudRail.textContent = `${(snap.unionRailMiles / 1000).toFixed(1)}k vs ${(snap.csaRailMiles / 1000).toFixed(1)}k mi`;
    this.hudCoal.textContent = snap.coalShortage ? 'SHORTAGE!' : `${snap.coal} / 100`;
    this.hudCoal.className = `metric-value ${snap.coalShortage || snap.coal < 22 ? 'warn' : 'good'}`;

    this.hudBlockade.textContent = `${snap.blockadePercent}% (${snap.activeBlockades}/3)`;
    this.hudCsaRate.textContent = `${snap.csaReinforceRate}%`;
    this.hudCsaRate.className = `metric-value ${snap.csaReinforceRate <= 50 ? 'good' : 'csa'}`;
    this.hudHubs.textContent = `${snap.unionHubsCount} / ${snap.totalHubsCount}`;

    // Cooldown bars on telegraph buttons
    (['boost_readiness', 'priority_coal', 'coordinate_offensive'] as DispatchType[]).forEach((type) => {
      const btn = document.querySelector<HTMLButtonElement>(`.tg-btn[data-dispatch="${type}"]`);
      const bar = document.getElementById(`cd-${type}`);
      const cd = this.sim.cooldowns[type];
      const maxCd = this.sim.maxCooldowns[type];
      if (btn) btn.disabled = cd > 0;
      if (bar) bar.style.width = `${(cd / maxCd) * 100}%`;
    });

    // Context hint & selected hub card
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    const verb = isCoarse ? 'Tap' : 'Click';

    if (snap.sabotagedEdges > 0) {
      this.hintLine.textContent = `${verb} broken red rails to dispatch a Repair Crew!`;
    } else if (snap.selectedHub) {
      const hub = this.sim.hubs.get(snap.selectedHub);
      if (hub) {
        this.contextCard.classList.add('visible');
        this.ctxName.textContent = `${hub.name} (${hub.faction === 'union' ? 'Union' : 'CSA'})`;
        this.ctxDetail.textContent = `${hub.roleLabel} · ${hub.faction === 'union' ? 'Readiness' : 'Garrison'} ${Math.round(hub.supply)}%`;
        if (hub.isPort && hub.faction === 'confederate') {
          this.ctxActionBtn.style.display = 'inline-block';
          this.ctxActionBtn.textContent = hub.blockaded ? 'RECALL SHIP' : 'BLOCKADE PORT';
        } else {
          this.ctxActionBtn.style.display = 'none';
        }
        this.hintLine.textContent =
          hub.faction === 'union'
            ? `${verb} any connected hub to dispatch a supply train from ${hub.name}`
            : `${verb} a Union depot first, or ${verb} ${hub.name} to auto-route an offensive`;
      }
    } else {
      this.contextCard.classList.remove('visible');
      this.hintLine.textContent = `${verb} a Union hub, then a target hub to route a train`;
    }
  }
}

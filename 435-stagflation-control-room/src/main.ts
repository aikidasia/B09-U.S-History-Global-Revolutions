import { DeskAudio } from './audio';
import { DeskRenderer } from './charts';
import { formatQuarter, MacroSimulation, TOTAL_QUARTERS } from './simulation';
import type { CafeLevel, GameHandle, ReportSummary, ScreenState } from './types';

const AUTO_ADVANCE_SEC = 1.65;

class StagflationDeskApp {
  private sim = new MacroSimulation();
  private audio = new DeskAudio();
  private renderer: DeskRenderer;

  private screen: ScreenState = 'title';
  private autoPlay = false;
  private paused = false;
  private autoTimer = 0;
  private elapsedSec = 0;
  private tickerOffset = 0;
  private tickerClackAccum = 0;
  private lastRafMs = 0;
  private rafId = 0;

  // Cached DOM references
  private tickerTextEl = document.getElementById('ticker-text') as HTMLSpanElement;
  private tickerTrackEl = document.getElementById('ticker-track') as HTMLDivElement;
  private tickerWindowEl = document.querySelector('.ticker-window') as HTMLDivElement;
  private tickerLampEl = document.getElementById('ticker-lamp') as HTMLSpanElement;
  private dateReadoutEl = document.getElementById('date-readout') as HTMLDivElement;
  private quarterProgressEl = document.getElementById('quarter-progress') as HTMLDivElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnBriefing = document.getElementById('btn-briefing') as HTMLButtonElement;

  private valInflation = document.getElementById('val-inflation') as HTMLSpanElement;
  private valUnemployment = document.getElementById('val-unemployment') as HTMLSpanElement;
  private valMisery = document.getElementById('val-misery') as HTMLSpanElement;
  private cardMisery = document.getElementById('card-misery') as HTMLDivElement;
  private advisorNote = document.getElementById('advisor-note') as HTMLDivElement;

  private valFedRate = document.getElementById('val-fed-rate') as HTMLDivElement;
  private fedSub = document.getElementById('fed-sub') as HTMLDivElement;
  private sliderFed = document.getElementById('slider-fed') as HTMLInputElement;
  private btnFedDown = document.getElementById('btn-fed-down') as HTMLButtonElement;
  private btnFedUp = document.getElementById('btn-fed-up') as HTMLButtonElement;

  private btnPriceControls = document.getElementById('btn-price-controls') as HTMLButtonElement;
  private priceSwitchText = document.getElementById('price-switch-text') as HTMLSpanElement;
  private priceSub = document.getElementById('price-sub') as HTMLDivElement;

  private valOilDemand = document.getElementById('val-oil-demand') as HTMLDivElement;
  private cafeSub = document.getElementById('cafe-sub') as HTMLDivElement;
  private cafeButtons = [
    document.getElementById('btn-cafe-0') as HTMLButtonElement,
    document.getElementById('btn-cafe-1') as HTMLButtonElement,
    document.getElementById('btn-cafe-2') as HTMLButtonElement,
  ];

  private btnSprRelease = document.getElementById('btn-spr-release') as HTMLButtonElement;
  private sprSub = document.getElementById('spr-sub') as HTMLDivElement;

  private btnNextQuarter = document.getElementById('btn-next-quarter') as HTMLButtonElement;
  private btnAutoPlay = document.getElementById('btn-auto-play') as HTMLButtonElement;

  private appEl = document.getElementById('app') as HTMLDivElement;
  private modalBriefing = document.getElementById('modal-briefing') as HTMLDivElement;
  private btnStartGame = document.getElementById('btn-start-game') as HTMLButtonElement;

  private modalReport = document.getElementById('modal-report') as HTMLDivElement;
  private reportKicker = document.getElementById('report-kicker') as HTMLDivElement;
  private reportVerdict = document.getElementById('report-verdict') as HTMLDivElement;
  private reportGrade = document.getElementById('report-grade') as HTMLDivElement;
  private reportStats = document.getElementById('report-stats') as HTMLDivElement;
  private reportNotes = document.getElementById('report-notes') as HTMLUListElement;
  private btnPlayAgain = document.getElementById('btn-play-again') as HTMLButtonElement;

  constructor() {
    const chartCanvas = document.getElementById('macro-chart') as HTMLCanvasElement;
    const gaugesCanvas = document.getElementById('analog-gauges') as HTMLCanvasElement;
    this.renderer = new DeskRenderer(chartCanvas, gaugesCanvas);

    this.bindEvents();
    this.exposeGameHandle();
    this.syncUI();
    this.renderer.resize();
    this.startLoop();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        this.renderer.resize();
      });
    }
  }

  private unlockAudio(): void {
    void this.audio.initOnGesture();
  }

  private bindEvents(): void {
    window.addEventListener('resize', () => this.renderer.resize());

    // Start / Briefing Modal
    this.btnStartGame.addEventListener('click', () => {
      this.unlockAudio();
      this.audio.playQuarterChime();
      this.startGame();
    });

    this.modalBriefing.addEventListener('click', (e) => {
      if (e.target === this.modalBriefing) {
        this.unlockAudio();
        this.audio.playQuarterChime();
        this.startGame();
      }
    });

    this.btnBriefing.addEventListener('click', () => {
      this.unlockAudio();
      this.audio.playDetentSnap(1);
      if (this.screen === 'playing') {
        this.autoPlay = false;
        this.modalBriefing.classList.remove('hidden');
        this.btnStartGame.textContent = 'RESUME DESK';
        this.syncUI();
      }
    });

    // Mute toggle
    this.btnMute.addEventListener('click', () => {
      this.unlockAudio();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'SFX OFF' : 'SFX ON';
    });

    // Fed Interest Rate Controls
    this.sliderFed.addEventListener('input', () => {
      this.unlockAudio();
      const val = parseFloat(this.sliderFed.value);
      this.setFedRate(val, true);
    });

    this.btnFedDown.addEventListener('click', () => {
      this.unlockAudio();
      this.setFedRate(this.sim.policy.fedRate - 0.5, true);
    });

    this.btnFedUp.addEventListener('click', () => {
      this.unlockAudio();
      this.setFedRate(this.sim.policy.fedRate + 0.5, true);
    });

    // Emergency Price Controls Toggle
    this.btnPriceControls.addEventListener('click', () => {
      this.unlockAudio();
      this.setPriceControls(!this.sim.policy.priceControls, true);
    });

    // CAFE 3-Step Mandates
    this.cafeButtons.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        this.unlockAudio();
        this.setCafeLevel(idx as CafeLevel, true);
      });
    });

    // SPR Release Valve
    this.btnSprRelease.addEventListener('click', () => {
      this.unlockAudio();
      this.releaseSpr(true);
    });

    // Quarter Advance & Auto-Play
    this.btnNextQuarter.addEventListener('click', () => {
      this.unlockAudio();
      if (this.screen === 'title') {
        this.startGame();
        return;
      }
      if (this.screen === 'playing') {
        this.nextQuarter(true);
      }
    });

    this.btnAutoPlay.addEventListener('click', () => {
      this.unlockAudio();
      if (this.screen !== 'playing') return;
      this.autoPlay = !this.autoPlay;
      this.autoTimer = 0;
      this.audio.playDetentSnap(this.autoPlay ? 2 : 0);
      this.syncUI();
    });

    // Play Again
    this.btnPlayAgain.addEventListener('click', () => {
      this.unlockAudio();
      this.audio.playQuarterChime();
      this.resetGame();
    });

    // Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      if (e.code === 'Space' || e.code === 'Enter') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON' || tag === 'INPUT') return;
        e.preventDefault();
        this.unlockAudio();
        if (this.screen === 'title' || !this.modalBriefing.classList.contains('hidden')) {
          this.startGame();
        } else if (this.screen === 'playing') {
          this.nextQuarter(true);
        } else if (this.screen === 'gameover') {
          this.resetGame();
        }
      } else if (this.screen === 'playing') {
        if (e.code === 'ArrowUp' || e.code === 'KeyW') {
          this.unlockAudio();
          this.setFedRate(this.sim.policy.fedRate + 0.5, true);
        } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
          this.unlockAudio();
          this.setFedRate(this.sim.policy.fedRate - 0.5, true);
        } else if (e.code === 'KeyP') {
          this.unlockAudio();
          this.setPriceControls(!this.sim.policy.priceControls, true);
        } else if (e.code === 'KeyR') {
          this.unlockAudio();
          this.releaseSpr(true);
        } else if (e.code === 'KeyA') {
          this.unlockAudio();
          this.autoPlay = !this.autoPlay;
          this.syncUI();
        } else if (e.code === 'KeyM') {
          const muted = this.audio.toggleMute();
          this.btnMute.textContent = muted ? 'SFX OFF' : 'SFX ON';
        }
      }
    });
  }

  public startGame(): void {
    this.modalBriefing.classList.add('hidden');
    this.screen = 'playing';
    this.syncUI();
  }

  public resetGame(): void {
    this.sim.reset();
    this.autoPlay = false;
    this.autoTimer = 0;
    this.tickerOffset = 0;
    this.modalReport.classList.add('hidden');
    this.modalBriefing.classList.add('hidden');
    this.screen = 'playing';
    this.syncUI();
  }

  public setFedRate(rate: number, withSfx = false): void {
    const prev = this.sim.policy.fedRate;
    const next = this.sim.setFedRate(rate);
    if (withSfx && next !== prev) {
      this.audio.playDialClick(next - 6);
    }
    this.syncUI();
  }

  public setPriceControls(enabled: boolean, withSfx = false): void {
    this.sim.setPriceControls(enabled);
    if (withSfx) this.audio.playSwitchClunk(enabled);
    this.syncUI();
  }

  public setCafeLevel(level: CafeLevel, withSfx = false): void {
    this.sim.setCafeLevel(level);
    if (withSfx) this.audio.playDetentSnap(level);
    this.syncUI();
  }

  public releaseSpr(withSfx = false): boolean {
    const ok = this.sim.releaseSpr();
    if (ok && withSfx) {
      this.audio.playValveRelease();
    }
    this.syncUI();
    return ok;
  }

  public nextQuarter(withSfx = false): void {
    if (this.screen !== 'playing') return;
    const res = this.sim.advanceQuarter();
    this.autoTimer = 0;

    // Position new headline at left edge so player reads it immediately before it scrolls
    this.tickerOffset = 8;

    if (withSfx) {
      if (res.isShock) {
        this.audio.playShockAlert();
      } else {
        this.audio.playQuarterChime();
      }
    }

    if (res.ended && res.report) {
      this.autoPlay = false;
      this.screen = 'gameover';
      this.showReportModal(res.report);
      if (withSfx) {
        this.audio.playReportChord(!res.report.failed);
      }
    }

    this.syncUI();
  }

  private showReportModal(report: ReportSummary): void {
    this.reportKicker.textContent = report.failed
      ? `CRISIS TERMINATION · ${formatQuarter(this.sim.metrics.quarterIndex).label}`
      : 'TERM COMPLETE · 1973 Q1 – 1982 Q4';
    this.reportVerdict.textContent = report.title;
    this.reportGrade.textContent = report.grade;
    this.reportGrade.classList.remove('grade-good', 'grade-bad');
    if (report.grade === 'A' || report.grade === 'B') {
      this.reportGrade.classList.add('grade-good');
    } else if (report.grade === 'F' || report.grade === 'D') {
      this.reportGrade.classList.add('grade-bad');
    }

    this.reportStats.innerHTML = `
      <div class="stat-box">
        <div class="stat-box-label">AVG MISERY</div>
        <div class="stat-box-val">${report.avgMisery.toFixed(1)}</div>
      </div>
      <div class="stat-box">
        <div class="stat-box-label">PEAK INFLATION</div>
        <div class="stat-box-val">${report.peakInflation.toFixed(1)}%</div>
      </div>
      <div class="stat-box">
        <div class="stat-box-label">PEAK UNEMPLOY</div>
        <div class="stat-box-val">${report.peakUnemployment.toFixed(1)}%</div>
      </div>
      <div class="stat-box">
        <div class="stat-box-label">PEAK GAS LINES</div>
        <div class="stat-box-val">${report.peakGasLines}%</div>
      </div>
    `;

    this.reportNotes.innerHTML = report.takeaways.map((t) => `<li>${t}</li>`).join('');
    this.modalReport.classList.remove('hidden');
  }

  private syncUI(): void {
    const m = this.sim.metrics;
    const p = this.sim.policy;
    const qInfo = formatQuarter(m.quarterIndex);

    const anyModalOpen =
      !this.modalBriefing.classList.contains('hidden') ||
      !this.modalReport.classList.contains('hidden');
    this.appEl.classList.toggle('modal-active', anyModalOpen);

    this.dateReadoutEl.textContent = qInfo.label;
    this.quarterProgressEl.textContent = `${String(m.quarterIndex + 1).padStart(2, '0')}/${TOTAL_QUARTERS}`;
    this.tickerTextEl.textContent = this.sim.latestHeadline;
    this.tickerLampEl.classList.toggle('shock', this.sim.isShockActive || m.gasLines >= 75 || m.miseryIndex >= 25);

    this.valInflation.textContent = `${m.inflation.toFixed(1)}%`;
    this.valUnemployment.textContent = `${m.unemployment.toFixed(1)}%`;
    this.valMisery.textContent = m.miseryIndex.toFixed(1);
    this.cardMisery.classList.toggle('danger', m.miseryIndex >= 24);
    this.advisorNote.textContent = this.sim.latestAdvisory;

    // Fed Rate
    this.valFedRate.textContent = `${p.fedRate.toFixed(1)}%`;
    this.sliderFed.value = String(p.fedRate);
    const realRate = this.sim.getRealInterestRate();
    const realSign = realRate >= 0 ? '+' : '';
    this.fedSub.textContent = `Real rate: ${realSign}${realRate.toFixed(1)}% · 1–2Q lag`;

    // Price Controls
    this.btnPriceControls.classList.toggle('active', p.priceControls);
    this.btnPriceControls.setAttribute('aria-pressed', String(p.priceControls));
    this.priceSwitchText.textContent = p.priceControls ? 'ACTIVE' : 'OFF';
    this.priceSub.textContent = p.priceControls
      ? `Retail cap ON · Pump lines: ${m.gasLines}%`
      : 'Market prices active · No ration lines';

    // CAFE
    const demandPct = Math.round(m.oilDemand * 100);
    this.valOilDemand.textContent = `${demandPct}%`;
    this.cafeButtons.forEach((btn, idx) => {
      btn.classList.toggle('active', p.cafeLevel === idx);
    });
    const cafeLabels = [
      'No efficiency rule · Oil demand drifts up',
      'Moderate MPG target · Slow demand cut',
      'Strict MPG mandate · Fast cut, mild job drag',
    ];
    this.cafeSub.textContent = cafeLabels[p.cafeLevel];

    // SPR
    const sprPct = Math.round(m.sprLevel);
    if (p.sprActiveQuarters > 0) {
      this.btnSprRelease.textContent = `OPEN (${p.sprActiveQuarters}Q)`;
      this.btnSprRelease.classList.add('releasing');
      this.btnSprRelease.disabled = true;
      this.sprSub.textContent = `Releasing emergency oil · ${sprPct}% left`;
    } else if (sprPct < 25) {
      this.btnSprRelease.textContent = 'LOW TANK';
      this.btnSprRelease.classList.remove('releasing');
      this.btnSprRelease.disabled = true;
      this.sprSub.textContent = `Stockpile ${sprPct}% · Refills when crude calms`;
    } else {
      this.btnSprRelease.textContent = 'RELEASE';
      this.btnSprRelease.classList.remove('releasing');
      this.btnSprRelease.disabled = false;
      this.sprSub.textContent = `Stockpile ${sprPct}% · Blunts shocks 3Q`;
    }

    // Auto-Play button
    this.btnAutoPlay.textContent = this.autoPlay ? 'PAUSE AUTO' : 'AUTO PLAY';
    this.btnAutoPlay.classList.toggle('playing', this.autoPlay);
    this.btnAutoPlay.setAttribute('aria-pressed', String(this.autoPlay));

    // Mute label
    this.btnMute.textContent = this.audio.isMuted() ? 'SFX OFF' : 'SFX ON';
  }

  private stepSimulation(dt: number): void {
    if (this.paused) return;
    this.elapsedSec += dt;

    // Scroll teletype headline smoothly
    const winW = this.tickerWindowEl.clientWidth || 400;
    const textW = this.tickerTextEl.scrollWidth || 600;
    this.tickerOffset -= dt * 68;
    if (this.tickerOffset < -textW - 32) {
      this.tickerOffset = winW + 24;
    }
    this.tickerTrackEl.style.transform = `translate3d(${Math.round(this.tickerOffset)}px, 0, 0)`;

    // Subtle mechanical teletype clacks while headline is actively scrolling in playing mode
    if (this.screen === 'playing' && this.tickerOffset > -textW && this.tickerOffset < winW) {
      this.tickerClackAccum += dt;
      if (this.tickerClackAccum >= 0.16) {
        this.tickerClackAccum = 0;
        if (this.sim.isShockActive || this.tickerOffset > winW * 0.15) {
          this.audio.playTeletypeClack();
        }
      }
    }

    // Auto-advance quarters when Auto-Play is active
    if (this.screen === 'playing' && this.autoPlay) {
      this.autoTimer += dt;
      if (this.autoTimer >= AUTO_ADVANCE_SEC) {
        this.autoTimer -= AUTO_ADVANCE_SEC;
        this.nextQuarter(true);
      }
    }

    this.renderer.render(
      this.sim.history,
      dt,
      this.elapsedSec,
      this.sim.isShockActive,
      this.sim.policy.sprActiveQuarters > 0
    );
  }

  private startLoop(): void {
    this.lastRafMs = performance.now();
    const tick = (nowMs: number) => {
      const dt = Math.min(0.1, Math.max(0.001, (nowMs - this.lastRafMs) / 1000));
      this.lastRafMs = nowMs;
      this.stepSimulation(dt);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private exposeGameHandle(): void {
    const app = this;
    const handle: GameHandle = {
      get state() {
        const m = app.sim.metrics;
        const p = app.sim.policy;
        const qInfo = formatQuarter(m.quarterIndex);
        const liveScore = app.sim.report
          ? app.sim.report.score
          : Math.max(0, Math.round(1000 - Math.max(0, m.miseryIndex - 9) * 35 - m.gasLines * 2));
        return {
          screen: app.screen,
          score: liveScore,
          lives: Math.max(0, 2 - Math.max(m.highMiseryStreak, m.highLinesStreak)),
          quarterIndex: m.quarterIndex,
          quarterLabel: qInfo.label,
          inflation: m.inflation,
          unemployment: m.unemployment,
          miseryIndex: m.miseryIndex,
          gasLines: m.gasLines,
          oilPrice: m.oilPrice,
          sprLevel: Math.round(m.sprLevel),
          oilDemand: m.oilDemand,
          fedRate: p.fedRate,
          priceControls: p.priceControls,
          cafeLevel: p.cafeLevel,
          autoPlay: app.autoPlay,
          player: {
            x: m.quarterIndex,
            y: m.inflation,
            fedRate: p.fedRate,
            priceControls: p.priceControls,
            cafeLevel: p.cafeLevel,
          },
        };
      },
      sim(seconds: number) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          app.stepSimulation(dt);
        }
      },
      pause() {
        app.paused = true;
      },
      resume() {
        app.paused = false;
      },
      startGame() {
        app.startGame();
      },
      nextQuarter() {
        app.nextQuarter(false);
      },
      setFedRate(rate: number) {
        app.setFedRate(rate, false);
      },
      setPriceControls(enabled: boolean) {
        app.setPriceControls(enabled, false);
      },
      setCafeLevel(level: CafeLevel) {
        app.setCafeLevel(level, false);
      },
      releaseSpr() {
        return app.releaseSpr(false);
      },
      reset() {
        app.resetGame();
      },
    };
    window.game = handle;
  }
}

new StagflationDeskApp();

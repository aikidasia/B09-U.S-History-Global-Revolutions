import Phaser from 'phaser';
import {
  buildEndSummary,
  CHAPTERS,
  clampMetrics,
  createDefaultPolicy,
  createInitialMetrics,
  evaluateChapter,
  getCreditTier,
} from './data/chapters';
import { DeskScene } from './scenes/DeskScene';
import { TreasuryAudio } from './systems/audio';
import {
  ChapterId,
  GameScreen,
  GameStateSnapshot,
  PolicyValues,
  TreasuryMetrics,
} from './types';
import { OverlayController } from './ui/OverlayController';

class FederalLedgerApp {
  private game!: Phaser.Game;
  private deskScene!: DeskScene;
  private audio = new TreasuryAudio();
  private ui = new OverlayController();

  private screen: GameScreen = 'title';
  private chapter: ChapterId = 1;
  private metrics: TreasuryMetrics = createInitialMetrics();
  private policy: PolicyValues = createDefaultPolicy();
  private stampsCollected = 0;
  private victory: boolean | null = null;
  private paused = false;
  private sealingLock = false;
  private lastGamepadA = false;

  async init(): Promise<void> {
    // Wait for offline Spectral & SpaceMono fonts before Phaser canvas text draws
    try {
      await document.fonts.ready;
    } catch {
      // Fallback if fonts API unavailable
    }

    // Kick off audio asset preload
    void this.audio.preload();
    this.ui.setMuteIcon(this.audio.isMuted());

    this.deskScene = new DeskScene();
    this.deskScene.setCallbacks({
      onBondTap: () => {
        this.audio.unlockAndStartBgm();
        this.audio.playPaperFlip();
      },
      onCoinTap: () => {
        this.audio.unlockAndStartBgm();
        this.audio.playCoins();
      },
    });

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: 'game-container',
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: '#120d09',
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.NO_CENTER,
      },
      render: {
        antialias: true,
        mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
        pixelArt: false,
      },
      scene: [this.deskScene],
      fps: {
        target: 60,
      },
      resolution: dpr,
    } as Phaser.Types.Core.GameConfig);

    // Handle WebGL context loss gracefully
    this.game.canvas?.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
    });

    this.bindEvents();
    this.ui.showTitle();
    this.registerWindowHandle();
    this.startGamepadLoop();
  }

  private bindEvents(): void {
    this.ui.on('start', () => this.startGame());
    this.ui.on('policyChange', (key, val) => this.setPolicy(key, val));
    this.ui.on('sealBill', () => this.submitBill());
    this.ui.on('nextChapter', () => this.nextChapter());
    this.ui.on('restart', () => this.restart());
    this.ui.on('toggleMute', () => {
      this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.ui.setMuteIcon(muted);
    });

    // Keyboard shortcuts (Enter/Space to start or advance, M to mute)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'm' || e.key === 'M') {
        const muted = this.audio.toggleMute();
        this.ui.setMuteIcon(muted);
        return;
      }
      if (e.key === 'Enter' && this.screen === 'title') {
        e.preventDefault();
        this.startGame();
      } else if (e.key === 'Enter' && this.screen === 'resolution') {
        e.preventDefault();
        this.nextChapter();
      }
    });
  }

  private startGamepadLoop(): void {
    const poll = () => {
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      for (const pad of pads) {
        if (!pad) continue;
        const pressedA = Boolean(pad.buttons[0]?.pressed);
        if (pressedA && !this.lastGamepadA) {
          if (this.screen === 'title') this.startGame();
          else if (this.screen === 'playing') this.submitBill();
          else if (this.screen === 'resolution') this.nextChapter();
          else if (this.screen === 'gameover') this.restart();
        }
        this.lastGamepadA = pressedA;
      }
      requestAnimationFrame(poll);
    };
    requestAnimationFrame(poll);
  }

  startGame(): void {
    this.audio.unlockAndStartBgm();
    this.audio.playPaperFlip();

    this.screen = 'playing';
    this.chapter = 1;
    this.metrics = createInitialMetrics();
    this.policy = createDefaultPolicy();
    this.stampsCollected = 0;
    this.victory = null;
    this.sealingLock = false;

    this.deskScene?.resetDesk();
    this.ui.showPlaying();
    this.ui.updateMetrics(this.metrics);
    this.ui.renderChapter(this.chapter, this.policy, this.metrics);
    this.syncWindowState();
  }

  setPolicy<K extends keyof PolicyValues>(key: K, value: PolicyValues[K]): void {
    this.audio.unlockAndStartBgm();
    this.policy[key] = value;
    if (typeof value === 'number') {
      this.audio.playDialTick();
    } else {
      this.audio.playQuill();
    }
    this.deskScene?.nudgeQuill();
    this.ui.updateForecast(this.chapter, this.policy, this.metrics);
    this.syncWindowState();
  }

  submitBill(): void {
    if (this.screen !== 'playing' || this.sealingLock) return;
    this.sealingLock = true;
    this.audio.unlockAndStartBgm();

    const resolution = evaluateChapter(this.chapter, this.policy, this.metrics);
    const nextMetrics = clampMetrics({
      creditRating: this.metrics.creditRating + resolution.deltas.creditRating,
      silverReserves: this.metrics.silverReserves + resolution.deltas.silverReserves,
      agrarianSupport: this.metrics.agrarianSupport + resolution.deltas.agrarianSupport,
      frontierStability: this.metrics.frontierStability + resolution.deltas.frontierStability,
    });
    this.metrics = nextMetrics;
    if (resolution.passed) this.stampsCollected += 1;

    // Trigger tactile desk animations & audio
    this.audio.playWaxSeal();
    this.deskScene?.playSealStamp(this.chapter, resolution.passed);
    this.deskScene?.syncMetrics(this.metrics, true);
    this.ui.updateMetrics(this.metrics, resolution.deltas);

    window.setTimeout(() => {
      if (resolution.passed) {
        this.audio.playGavel();
      } else {
        this.audio.playWarning();
      }
      if (Math.abs(resolution.deltas.silverReserves) >= 1.0) {
        this.audio.playCoins();
      }

      // Check immediate collapse loss conditions
      const collapseReason = this.checkImmediateCollapse();
      if (collapseReason) {
        this.screen = 'gameover';
        this.victory = false;
        this.sealingLock = false;
        this.audio.playWarning();
        const summary = buildEndSummary(this.metrics, false, collapseReason);
        this.ui.showEndSummary(summary, this.metrics);
        this.syncWindowState();
        return;
      }

      this.screen = 'resolution';
      this.sealingLock = false;
      this.ui.showResolution(resolution, this.chapter === 5);
      this.syncWindowState();
    }, 340);
  }

  private checkImmediateCollapse(): string | null {
    if (this.metrics.silverReserves <= 0) {
      return 'Treasury Default: Silver reserves fell to $0.0M and federal bond interest went unpaid.';
    }
    if (this.metrics.agrarianSupport <= 0) {
      return 'Congressional Collapse: Agrarian leaders united to halt all Treasury legislation.';
    }
    if (this.metrics.frontierStability <= 0) {
      return 'Frontier Insurrection: Armed tax rebellion overwhelmed federal authority in the western counties.';
    }
    return null;
  }

  nextChapter(): void {
    if (this.screen !== 'resolution') return;
    this.audio.playPaperFlip();

    if (this.chapter >= 5) {
      this.screen = 'gameover';
      const summary = buildEndSummary(this.metrics, true);
      this.victory = summary.victory;
      if (summary.victory) this.audio.playGavel();
      else this.audio.playWarning();
      this.ui.showEndSummary(summary, this.metrics);
      this.syncWindowState();
      return;
    }

    this.chapter = (this.chapter + 1) as ChapterId;
    this.screen = 'playing';
    this.ui.showPlaying();
    this.ui.renderChapter(this.chapter, this.policy, this.metrics);
    this.syncWindowState();
  }

  restart(): void {
    this.startGame();
  }

  private buildStateSnapshot(): GameStateSnapshot {
    const year = CHAPTERS[this.chapter - 1]?.year ?? 1790;
    return {
      screen: this.screen,
      score: this.metrics.creditRating * 10 + Math.round(this.metrics.silverReserves * 5),
      lives: this.metrics.silverReserves > 0 && this.metrics.frontierStability > 0 ? 1 : 0,
      chapter: this.chapter,
      year,
      stampsCollected: this.stampsCollected,
      metrics: { ...this.metrics },
      creditTier: getCreditTier(this.metrics.creditRating),
      victory: this.victory,
      player: {
        x: 0,
        y: 0,
        creditRating: this.metrics.creditRating,
        silverReserves: this.metrics.silverReserves,
      },
    };
  }

  private syncWindowState(): void {
    if (window.game) {
      window.game.state = this.buildStateSnapshot();
    }
  }

  private registerWindowHandle(): void {
    window.game = {
      state: this.buildStateSnapshot(),
      sim: (seconds: number) => {
        if (this.paused) return;
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          this.deskScene?.stepSimulation(dt);
        }
        this.syncWindowState();
      },
      pause: () => {
        this.paused = true;
        this.game?.scene.pause('DeskScene');
      },
      resume: () => {
        this.paused = false;
        this.game?.scene.resume('DeskScene');
      },
      startGame: () => this.startGame(),
      submitBill: () => this.submitBill(),
      nextChapter: () => this.nextChapter(),
      restart: () => this.restart(),
      setPolicy: (key, val) => this.setPolicy(key, val),
    };
  }
}

const app = new FederalLedgerApp();
void app.init();

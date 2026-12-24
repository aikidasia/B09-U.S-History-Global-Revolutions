import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { CabinetAudio } from './audio';
import { MapScene } from './MapScene';
import {
  advanceQuarter,
  createInitialState,
  resolveEventChoice,
  setProgramLevel,
} from './simulation';
import type { GameState, ProgramId } from './types';
import { BoardUI } from './ui';

const SAVE_KEY = 'new_deal_cabinet_v1';

interface SavedRecord {
  bestScore: number;
}

class NewDealApp {
  private state: GameState;
  private audio: CabinetAudio;
  private ui: BoardUI;
  private bus = new EventEmitter();
  private phaserGame: Phaser.Game | null = null;
  private mapScene: MapScene | null = null;
  private paused = false;
  private selectedProgIdx = 0;
  private lastPadButtons: boolean[] = [];

  constructor() {
    this.state = createInitialState(0);
    this.audio = new CabinetAudio();
    const uiRoot = document.getElementById('ui-root')!;
    this.ui = new BoardUI(
      uiRoot,
      {
        onStartGame: () => this.startGame(),
        onRestartGame: () => this.restartGame(),
        onSetAllocation: (id, lvl) => this.handleSetAllocation(id, lvl),
        onEnactQuarter: () => this.handleEnactQuarter(),
        onResolveEvent: (idx) => this.handleResolveEvent(idx),
        onToggleMute: () => this.audio.toggleMute(),
      },
      this.audio.isMuted()
    );

    this.registerWindowHandle();
    this.bindKeyboard();
    this.startGamepadLoop();
  }

  async boot(): Promise<void> {
    try {
      await document.fonts.ready;
    } catch {
      // Continue even if font API is unavailable
    }

    const saved = await loadState<SavedRecord>(SAVE_KEY, { bestScore: 0 });
    if (saved && typeof saved.bestScore === 'number') {
      this.state.bestScore = saved.bestScore;
    }

    this.phaserGame = new Phaser.Game({
      type: Phaser.AUTO,
      parent: 'game-container',
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: '#0C1520',
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.NO_CENTER,
      },
      render: {
        mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
        antialias: true,
      },
      scene: [MapScene],
    });

    this.phaserGame.events.once('map-scene-ready', () => {
      this.mapScene = this.phaserGame?.scene.getScene('MapScene') as MapScene;
      this.mapScene?.setGameState(this.state);
    });

    // Handle WebGL context loss gracefully
    const container = document.getElementById('game-container');
    container?.addEventListener(
      'webglcontextlost',
      (ev) => {
        ev.preventDefault();
      },
      false
    );

    this.syncAll();
  }

  private startGame(): void {
    this.audio.unlockAndStartBgm();
    this.audio.playEnactStamp();
    this.state.screen = 'playing';
    this.syncAll();
  }

  private restartGame(): void {
    this.audio.unlockAndStartBgm();
    this.audio.playEnactStamp();
    const best = this.state.bestScore;
    this.state = createInitialState(best);
    this.state.screen = 'playing';
    this.syncAll();
  }

  private handleSetAllocation(id: ProgramId, level: number): void {
    if (this.state.screen !== 'playing' || this.state.activeEvent) return;
    this.audio.unlockAndStartBgm();
    const changed = setProgramLevel(this.state, id, level);
    if (changed) {
      this.audio.playDialClick(this.state.allocations[id]);
      this.syncAll();
    }
  }

  private handleEnactQuarter(): void {
    if (this.state.screen !== 'playing' || this.state.activeEvent) return;
    this.audio.unlockAndStartBgm();

    const result = advanceQuarter(this.state);

    if (result.bankRunTriggered) {
      this.audio.playBankRun();
      this.mapScene?.triggerBankRunFlash();
    } else if (result.greenSnaps > 0) {
      this.audio.playNeedleSnap();
    } else if (result.powerSurged) {
      this.audio.playPowerOn();
      this.mapScene?.triggerPowerPulse();
    } else {
      this.audio.playEnactStamp();
    }

    if (result.eventTriggered) {
      setTimeout(() => this.audio.playTelegraph(), 220);
    }

    if (result.gameEnded) {
      if (this.state.victory) {
        this.audio.playVictory();
      }
      void saveState<SavedRecord>(SAVE_KEY, { bestScore: this.state.bestScore });
    }

    this.syncAll();
  }

  private handleResolveEvent(choiceIndex: number): void {
    if (!this.state.activeEvent) return;
    this.audio.unlockAndStartBgm();
    const ok = resolveEventChoice(this.state, choiceIndex);
    if (ok) {
      this.audio.playEnactStamp();
      if (this.state.screen === 'gameover') {
        if (this.state.victory) this.audio.playVictory();
        void saveState<SavedRecord>(SAVE_KEY, { bestScore: this.state.bestScore });
      }
      this.syncAll();
    }
  }

  private syncAll(): void {
    this.mapScene?.setGameState(this.state);
    this.ui.render(this.state);
    this.syncWindowHandle();
    this.bus.emit('state-changed', this.state);
  }

  private syncWindowHandle(): void {
    if (!window.game) return;
    window.game.state = {
      screen: this.state.screen,
      score: this.state.score,
      lives: this.state.lives,
      turn: this.state.turn,
      year: this.state.year,
      quarter: this.state.quarter,
      metrics: { ...this.state.metrics },
      allocations: { ...this.state.allocations },
      activeEventId: this.state.activeEvent?.id ?? null,
      player: { x: 640, y: 360 },
    };
  }

  private registerWindowHandle(): void {
    window.game = {
      state: {
        screen: this.state.screen,
        score: this.state.score,
        lives: this.state.lives,
        turn: this.state.turn,
        year: this.state.year,
        quarter: this.state.quarter,
        metrics: { ...this.state.metrics },
        allocations: { ...this.state.allocations },
        activeEventId: null,
        player: { x: 640, y: 360 },
      },
      sim: (seconds: number) => {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          if (!this.paused) {
            this.mapScene?.stepSim(dt);
          }
        }
        this.syncWindowHandle();
      },
      pause: () => {
        this.paused = true;
      },
      resume: () => {
        this.paused = false;
      },
      startNewTerm: () => this.restartGame(),
      setAllocation: (id: ProgramId, level: number) => this.handleSetAllocation(id, level),
      enactQuarter: () => this.handleEnactQuarter(),
      resolveEvent: (choiceIndex: number) => this.handleResolveEvent(choiceIndex),
    };
  }

  private bindKeyboard(): void {
    const order: ProgramId[] = ['ccc', 'wpa', 'tva', 'fdic', 'ssa'];
    window.addEventListener('keydown', (e) => {
      if (this.state.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this.startGame();
        return;
      }
      if (this.state.screen === 'gameover' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this.restartGame();
        return;
      }
      if (this.state.screen !== 'playing') return;

      if (e.key === 'm' || e.key === 'M') {
        const muted = this.audio.toggleMute();
        const btn = document.getElementById('btn-mute');
        if (btn) btn.textContent = muted ? 'SOUND: OFF' : 'SOUND: ON';
        return;
      }

      if (this.state.activeEvent) {
        if (e.key === '1') this.handleResolveEvent(0);
        if (e.key === '2') this.handleResolveEvent(1);
        if (e.key === '3') this.handleResolveEvent(2);
        return;
      }

      if (e.key >= '1' && e.key <= '5') {
        this.selectedProgIdx = Number(e.key) - 1;
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === '+') {
        const id = order[this.selectedProgIdx];
        this.handleSetAllocation(id, this.state.allocations[id] + 1);
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown' || e.key === '-') {
        const id = order[this.selectedProgIdx];
        this.handleSetAllocation(id, this.state.allocations[id] - 1);
        return;
      }
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.handleEnactQuarter();
      }
    });
  }

  private startGamepadLoop(): void {
    const order: ProgramId[] = ['ccc', 'wpa', 'tva', 'fdic', 'ssa'];
    const poll = () => {
      const pads = navigator.getGamepads?.() ?? [];
      const pad = pads[0];
      if (pad) {
        const pressed = pad.buttons.map((b) => b.pressed);
        const justPressed = (idx: number) => Boolean(pressed[idx] && !this.lastPadButtons[idx]);

        if (this.state.screen === 'title' && (justPressed(0) || justPressed(9))) {
          this.startGame();
        } else if (this.state.screen === 'gameover' && (justPressed(0) || justPressed(9))) {
          this.restartGame();
        } else if (this.state.screen === 'playing') {
          if (this.state.activeEvent) {
            if (justPressed(0)) this.handleResolveEvent(0);
            else if (justPressed(1)) this.handleResolveEvent(1);
            else if (justPressed(2)) this.handleResolveEvent(2);
          } else {
            if (justPressed(14)) this.selectedProgIdx = (this.selectedProgIdx + 4) % 5;
            if (justPressed(15)) this.selectedProgIdx = (this.selectedProgIdx + 1) % 5;
            const id = order[this.selectedProgIdx];
            if (justPressed(12)) this.handleSetAllocation(id, this.state.allocations[id] + 1);
            if (justPressed(13)) this.handleSetAllocation(id, this.state.allocations[id] - 1);
            if (justPressed(0) || justPressed(9)) this.handleEnactQuarter();
          }
        }
        this.lastPadButtons = pressed;
      }
      requestAnimationFrame(poll);
    };
    requestAnimationFrame(poll);
  }
}

const app = new NewDealApp();
void app.boot();

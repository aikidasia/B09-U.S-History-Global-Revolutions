import Phaser from 'phaser';
import { RoundtableAudio } from './audio';
import { RoundtableSim } from './engine/RoundtableSim';
import { bus } from './events';
import { MapScene } from './scenes/MapScene';
import { OverlayUI } from './ui/OverlayUI';
import type { GameHandle, SealId } from './types';

function bootstrap(): void {
  const container = document.getElementById('game-container');
  const uiRoot = document.getElementById('ui-root');
  if (!container || !uiRoot) return;

  const audio = new RoundtableAudio();
  const sim = new RoundtableSim();
  sim.setMuted(audio.isMuted());

  const mapScene = new MapScene();
  mapScene.bindSim(sim);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: container,
    backgroundColor: '#1b0f08',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [mapScene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (ev) => {
    ev.preventDefault();
  });

  // Wire audio feedback to simulation events
  bus.on('seal:focused', () => audio.playClick());
  bus.on('accord:ratified', () => {
    audio.playStamp();
    window.setTimeout(() => audio.playChime(), 160);
  });
  bus.on('event:alert', () => audio.playGong());
  bus.on('foreign:exposed', () => audio.playGong());
  bus.on('game:ended', (collapsedEarly) => {
    if (collapsedEarly) {
      audio.playGong();
    } else {
      audio.playVictory();
    }
  });

  // Mount diegetic overlay UI
  const overlay = new OverlayUI(uiRoot, sim, audio);
  void overlay;

  // Keyboard shortcuts for desktop accessibility
  window.addEventListener('keydown', (ev) => {
    const snap = sim.getSnapshot();
    if (ev.key === 'm' || ev.key === 'M') {
      void audio.unlockAndStart();
      sim.setMuted(audio.toggleMute());
      return;
    }

    if (snap.screen === 'title' && (ev.key === 'Enter' || ev.key === ' ')) {
      ev.preventDefault();
      void audio.unlockAndStart().then(() => audio.playParchment());
      sim.startNewGame();
      return;
    }

    if (snap.screen === 'playing') {
      if (snap.awaitingNextRound && (ev.key === 'Enter' || ev.key === ' ')) {
        ev.preventDefault();
        audio.playParchment();
        sim.advanceRound();
        return;
      }
      if (!snap.awaitingNextRound && (ev.key === '1' || ev.key === '2' || ev.key === '3')) {
        const idx = Number(ev.key) - 1;
        const clause = sim.getCurrentScenario().clauses[idx];
        if (clause) {
          void audio.unlockAndStart();
          sim.selectClause(clause.id);
        }
      }
    }
  });

  // Expose deterministic window.game handle for playtesting & inspection
  const handle: GameHandle = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      sim.sim(seconds);
    },
    pause() {
      game.scene.pause('MapScene');
    },
    resume() {
      game.scene.resume('MapScene');
    },
    startGame() {
      sim.startNewGame();
    },
    selectClause(clauseId: string) {
      sim.selectClause(clauseId);
    },
    inspectForeignTerms() {
      sim.inspectForeignTerms();
    },
    advanceRound() {
      sim.advanceRound();
    },
    focusSeal(sealId: SealId | null) {
      sim.focusSeal(sealId);
    },
  };

  window.game = handle;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}

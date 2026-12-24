import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { RelayAudio } from './audio';
import { MapScene } from './scenes/MapScene';
import { RelaySimulation } from './simulation';
import { RelayUI } from './ui';
import type { BestRecord } from './types';

const DEFAULT_BEST: BestRecord = {
  bestScore: 0,
  bestNights: 5,
  victories: 0
};

async function boot(): Promise<void> {
  // Wait for bundled Spectral font before Canvas text draws
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed cleanly
    }
  }

  const audio = new RelayAudio();
  const sim = new RelaySimulation();

  let bestRecord = await loadState<BestRecord>('north_star_relay_best', DEFAULT_BEST);
  if (!bestRecord || typeof bestRecord !== 'object') {
    bestRecord = { ...DEFAULT_BEST };
  }

  const ui = new RelayUI(sim, audio, bestRecord);

  sim.on('sfx', (kind) => audio.playSfx(kind));
  sim.on('gameover', async (victory) => {
    if (victory) {
      const snap = sim.getSnapshot();
      const updated: BestRecord = {
        bestScore: Math.max(bestRecord.bestScore, snap.score),
        bestNights: Math.min(bestRecord.bestNights, snap.night),
        victories: bestRecord.victories + 1
      };
      bestRecord = updated;
      ui.setBestRecord(updated);
      await saveState('north_star_relay_best', updated);
    }
  });

  const mapScene = new MapScene();
  mapScene.bindSimulation(sim);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'phaser-container',
    backgroundColor: '#0b1020',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight
    },
    render: {
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      antialias: true
    },
    scene: [mapScene]
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (ev) => {
    ev.preventDefault();
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (ev) => {
    if (ev.code === 'Space' || ev.code === 'Enter') {
      if (sim.screen === 'playing' && sim.phase === 'dusk') {
        ev.preventDefault();
        void audio.unlockAndStartBgm();
        sim.beginNightWatch();
      } else if (sim.screen === 'playing' && sim.phase === 'dawn') {
        ev.preventDefault();
        sim.advanceToNextDusk();
      }
    } else if (ev.code === 'KeyM') {
      audio.toggleMute();
      ui.render();
    }
  });

  // Deterministic window.game handle for playtesting & inspection
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const stepDt = 1 / 60;
      const steps = Math.max(1, Math.round(seconds / stepDt));
      for (let i = 0; i < steps; i++) {
        sim.step(stepDt);
      }
    },
    pause() {
      sim.paused = true;
    },
    resume() {
      sim.paused = false;
    },
    startGame() {
      sim.startNewCampaign();
    },
    selectStation(stationId: string | null) {
      sim.selectStation(stationId);
    },
    beginNightWatch() {
      sim.beginNightWatch();
    }
  };
}

void boot();

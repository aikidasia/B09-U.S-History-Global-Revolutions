import Phaser from 'phaser';
import { LegislativeSim } from './game/simulation';
import { GameAudio } from './game/audio';
import { ChamberScene } from './scenes/ChamberScene';
import { UIManager } from './ui/UIManager';
import type { SenateBlocId } from './types';

async function boot(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Fallback gracefully if font loading rejects
    }
  }

  const sim = new LegislativeSim();
  const audio = new GameAudio();
  void audio.preload();

  const container = document.getElementById('game-container')!;

  const phaserGame = new Phaser.Game({
    type: Phaser.AUTO,
    parent: container,
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#09131f',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [],
  });

  phaserGame.scene.add('ChamberScene', ChamberScene, true, { sim, audio });

  // Handle WebGL context loss safely
  phaserGame.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Initialize diegetic blueprint HUD & modals
  new UIManager(sim, audio);

  // Keyboard shortcuts for snappy desktop play
  const blocOrder: SenateBlocId[] = ['northern', 'northeast', 'midwest', 'western', 'border', 'filibuster'];
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    const key = e.key.toLowerCase();

    if (key === 'm') {
      audio.unlockAndStartBgm();
      audio.toggleMute();
      sim.emit('update', sim.getSnapshot());
      return;
    }

    if (sim.screen === 'title' && (key === 'enter' || key === ' ')) {
      audio.unlockAndStartBgm();
      sim.startGame();
      return;
    }

    if (sim.screen !== 'playing') return;

    if (key === '1') {
      audio.unlockAndStartBgm();
      sim.whipBloc();
    } else if (key === '2') {
      audio.unlockAndStartBgm();
      audio.play('bargain', { volume: 0.75 });
      sim.backroomBargain();
    } else if (key === '3') {
      audio.unlockAndStartBgm();
      sim.primeTimePress();
    } else if (key === '4') {
      audio.unlockAndStartBgm();
      sim.reinforceEnforcement();
    } else if (key === 'enter' || key === ' ') {
      audio.unlockAndStartBgm();
      const snap = sim.getSnapshot();
      if (snap.coalitionVotes >= snap.clotureTarget && snap.enforcement >= snap.minEnforcement) {
        sim.callCloture();
      } else {
        sim.advanceSession();
      }
    } else if (key === 'arrowleft' || key === '[') {
      const idx = blocOrder.indexOf(sim.selectedBlocId);
      sim.selectBloc(blocOrder[(idx + blocOrder.length - 1) % blocOrder.length]);
    } else if (key === 'arrowright' || key === ']') {
      const idx = blocOrder.indexOf(sim.selectedBlocId);
      sim.selectBloc(blocOrder[(idx + 1) % blocOrder.length]);
    }
  });

  // Expose deterministic window.game handle for playtesting & debugging
  const syncWindowState = () => {
    const snap = sim.getSnapshot();
    if (window.game) {
      window.game.state.screen = snap.screen;
      window.game.state.score = snap.score;
      window.game.state.lives = Math.max(0, snap.enforcement - snap.minEnforcement);
      window.game.state.day = snap.day;
      window.game.state.coalitionVotes = snap.coalitionVotes;
      window.game.state.enforcement = snap.enforcement;
      window.game.state.publicOpinion = snap.publicOpinion;
      window.game.state.actionPoints = snap.actionPoints;
      window.game.state.victory = snap.victory;
      window.game.state.player.selectedBlocId = snap.selectedBlocId;
    }
  };

  const initial = sim.getSnapshot();
  window.game = {
    state: {
      screen: initial.screen,
      score: initial.score,
      lives: Math.max(0, initial.enforcement - initial.minEnforcement),
      day: initial.day,
      coalitionVotes: initial.coalitionVotes,
      enforcement: initial.enforcement,
      publicOpinion: initial.publicOpinion,
      actionPoints: initial.actionPoints,
      victory: initial.victory,
      player: { selectedBlocId: initial.selectedBlocId },
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      for (let i = 0; i < steps; i++) {
        phaserGame.step(performance.now(), 16.666);
      }
      syncWindowState();
    },
    pause() {
      phaserGame.scene.pause('ChamberScene');
    },
    resume() {
      phaserGame.scene.resume('ChamberScene');
    },
    startGame() {
      sim.startGame();
      syncWindowState();
    },
    selectBloc(blocId: SenateBlocId) {
      sim.selectBloc(blocId);
      syncWindowState();
    },
    performAction(action) {
      if (action === 'whip') sim.whipBloc();
      else if (action === 'bargain') sim.backroomBargain();
      else if (action === 'press') sim.primeTimePress();
      else if (action === 'reinforce') sim.reinforceEnforcement();
      else if (action === 'next') sim.advanceSession();
      else if (action === 'cloture') sim.callCloture();
      syncWindowState();
    },
  };

  sim.on('update', syncWindowState);
}

void boot();

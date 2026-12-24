import Phaser from 'phaser';
import { createAudio } from '@pillowfort/web-kit/audio';
import { MillSimulation } from './sim/simulation';
import { MillTownScene } from './scenes/MillTownScene';
import { HudController } from './ui/hud';
import type { GameHandle } from './types';

async function bootstrap(): Promise<void> {
  // Wait for custom Spectral OFL fonts before rendering Phaser canvas text
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready.catch(() => {});
  }

  const audio = createAudio({
    bgmVolume: 0.34,
    sfxVolume: 0.55,
    muteStorageKey: 'spindles_strikes_muted',
    defaultSfxMinGapMs: 70,
  });

  let audioStarted = false;
  let audioLoaded = false;

  const ensureAudio = (): void => {
    audio.unlock();
    if (!audioStarted) {
      audioStarted = true;
      if (audioLoaded) {
        audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
  };

  audio
    .load({
      bgm: 'assets/audio/bgm_milltown.mp3',
      bell: 'assets/audio/sfx_bell.wav',
      click: 'assets/audio/sfx_click.wav',
      loom: 'assets/audio/sfx_loom.wav',
      coin: 'assets/audio/sfx_coin.wav',
      event: 'assets/audio/sfx_event.wav',
      strike: 'assets/audio/sfx_strike.wav',
      repair: 'assets/audio/sfx_repair.wav',
    })
    .then(() => {
      audioLoaded = true;
      if (audioStarted) {
        audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
      }
    })
    .catch(() => {});

  const sim = new MillSimulation();
  const scene = new MillTownScene();

  const hud = new HudController(sim, ensureAudio, () => audio.toggleMute());
  scene.bindSimulation(sim, (cardId) => hud.highlightCard(cardId));

  sim.on('sfx', (key: string) => {
    if (!audioStarted || !audioLoaded) return;
    if (key === 'loom') {
      audio.playSfx('loom', { volume: 0.24, jitter: 0.08, minGapMs: 450 });
    } else {
      audio.playSfx(key, { volume: 0.55, jitter: 0.04 });
    }
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#231912',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [scene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for pf-inspect & pf-playtest
  const handle: GameHandle = {
    get state() {
      const snap = sim.getSnapshot();
      return {
        screen: snap.screen,
        score: snap.score,
        lives: Math.max(0, 100 - snap.unrest),
        day: snap.day,
        funds: snap.funds,
        clothBolts: snap.clothBolts,
        unrest: snap.unrest,
        loomWear: snap.loomWear,
        workdayHours: snap.workdayHours,
        waterFlow: snap.waterFlow,
        strikeActive: snap.strikeActive,
        rentStrikeActive: snap.rentStrikeActive,
        modalOpen: snap.activeModal !== null,
        player: { x: 880, y: 485 },
      };
    },
    sim(seconds: number): void {
      const stepDt = 1 / 30;
      let remaining = Math.max(0, seconds);
      while (remaining > 0) {
        const dt = Math.min(stepDt, remaining);
        sim.step(dt);
        remaining -= dt;
      }
      sim.emit('state-change', sim.getSnapshot());
    },
    pause(): void {
      sim.paused = true;
      sim.emit('state-change', sim.getSnapshot());
    },
    resume(): void {
      sim.paused = false;
      sim.emit('state-change', sim.getSnapshot());
    },
    start(): void {
      sim.startGame();
    },
    reset(): void {
      sim.reset(true);
    },
    chooseModalOption(index: number): void {
      const modal = sim.activeModal;
      if (modal && modal.choices[index]) {
        sim.resolveModal(modal.choices[index].id);
      }
    },
  };

  window.game = handle;

  // Keyboard shortcuts for desktop ergonomics (Enter/Space on title = start, Space = pause, 1/2 = speed)
  window.addEventListener('keydown', (e) => {
    if (sim.screen === 'title' && (e.code === 'Enter' || e.code === 'Space')) {
      e.preventDefault();
      ensureAudio();
      sim.startGame();
      return;
    }
    if (e.code === 'Space' && sim.screen === 'playing' && !sim.activeModal) {
      e.preventDefault();
      sim.togglePause();
    } else if (e.key === '1' && sim.screen === 'playing') {
      sim.speedMultiplier = 1;
      sim.emit('state-change', sim.getSnapshot());
    } else if (e.key === '2' && sim.screen === 'playing') {
      sim.speedMultiplier = 2;
      sim.emit('state-change', sim.getSnapshot());
    }
  });
}

bootstrap();

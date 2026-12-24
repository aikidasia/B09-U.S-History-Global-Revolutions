import Phaser from 'phaser';
import { HarlemAudio } from './audio';
import { HarlemGameState } from './gameState';
import { MapScene } from './scenes/MapScene';
import { HudController } from './ui/HudController';

async function boot(): Promise<void> {
  // Wait for bundled OFL fonts before creating Phaser text objects
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const audio = new HarlemAudio();
  void audio.init();

  const state = new HarlemGameState();
  void state.loadRecords();

  const hud = new HudController(state, audio);

  const mapScene = new MapScene();
  mapScene.configure(state, audio, () => hud.selectTab('terminal'));

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#141115',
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
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  // Keyboard shortcuts for desktop accessibility
  window.addEventListener('keydown', (e) => {
    if (state.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      document.getElementById('btn-start-game')?.click();
      return;
    }
    if (state.screen !== 'playing') return;

    if (e.key === '1') hud.selectTab('desk');
    else if (e.key === '2') hud.selectTab('terminal');
    else if (e.key === '3') hud.selectTab('collab');
    else if (e.key === 'm' || e.key === 'M') {
      audio.toggleMute();
      state.emit('stateChanged');
    } else if (e.key === 'h' || e.key === 'H') {
      hud.openGuide();
    } else if (e.key === 'Escape') {
      hud.closeGuide();
    }
  });

  // Basic hardware gamepad polling for tab cycling & confirm
  let prevButtons: boolean[] = [];
  const pollGamepad = () => {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads[0];
    if (pad) {
      const pressed = (idx: number) => Boolean(pad.buttons[idx]?.pressed && !prevButtons[idx]);
      if (state.screen === 'title' && pressed(0)) {
        document.getElementById('btn-start-game')?.click();
      } else if (state.screen === 'playing') {
        if (pressed(4)) hud.selectTab('desk');
        if (pressed(5)) hud.selectTab('terminal');
        if (pressed(3)) hud.selectTab('collab');
      }
      prevButtons = pad.buttons.map((b) => Boolean(b?.pressed));
    }
    requestAnimationFrame(pollGamepad);
  };
  requestAnimationFrame(pollGamepad);

  // Expose deterministic window.game handle for automated playtesting & inspection
  window.game = {
    get state() {
      return state.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      for (let i = 0; i < steps; i++) {
        mapScene.update(i * 16.67, 16.67);
      }
    },
    pause() {
      game.scene.pause('MapScene');
    },
    resume() {
      game.scene.resume('MapScene');
    },
    startGame() {
      state.startGame();
      hud.closeGuide();
    },
    publishWeek() {
      state.publishWeek();
    },
    selectTab(tab) {
      hud.selectTab(tab);
    },
  };
}

void boot();

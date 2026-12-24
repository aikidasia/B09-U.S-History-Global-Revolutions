import Phaser from 'phaser';
import { SoundManager } from './audio/soundManager';
import { GameSimulation } from './state/simulation';
import { MapScene } from './scenes/MapScene';
import { BroadsheetUI } from './ui/BroadsheetUI';
import type { GameHandle } from './types';

async function bootstrap(): Promise<void> {
  // Wait for offline Spectral fonts before rendering Canvas/WebGL text
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback serif
    }
  }

  const sim = new GameSimulation();
  const sound = new SoundManager();
  void sound.preload();

  sim.on('sound', (sfx) => sound.play(sfx));

  const ui = new BroadsheetUI(sim, sound);
  const mapScene = new MapScene();
  mapScene.bindSimulation(sim, (prov, cx, cy) => ui.showHoverTooltip(prov, cx, cy));

  const host = document.getElementById('phaser-host')!;
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: host,
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#E8DCC6',
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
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

  // Register deterministic window.game handle for inspection & playtesting
  const syncWindowState = (): GameHandle['state'] => {
    const s = sim.getSnapshot();
    const sel = s.provinces.find((p) => p.id === s.selectedProvinceId) ?? s.provinces[0];
    return {
      screen: s.screen,
      score: s.score,
      lives: s.lives,
      turnIndex: s.turnIndex,
      dateLabel: s.dateLabel,
      taxAuthority: s.taxAuthority,
      literacy: s.literacy,
      unity: s.unity,
      enthusiasm: s.enthusiasm,
      fragmentation: s.fragmentation,
      treasury: s.treasury,
      actionPoints: s.actionPoints,
      selectedProvinceId: s.selectedProvinceId,
      outcome: s.outcome,
      player: { x: sel ? sel.nx : 0.7, y: sel ? sel.ny : 0.6 },
    };
  };

  const handle: GameHandle = {
    get state() {
      return syncWindowState();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      for (let i = 0; i < steps; i++) {
        mapScene.update(performance.now(), 16.667);
      }
    },
    pause() {
      game.scene.pause('MapScene');
    },
    resume() {
      game.scene.resume('MapScene');
    },
    selectProvince(id: string | null) {
      sim.selectProvince(id);
    },
    endTurn() {
      sim.endTurn();
    },
    startGame() {
      sound.unlockAndStartBgm();
      sim.startGame();
    },
    restartGame() {
      sim.reset(true);
    },
  };

  window.game = handle;
}

void bootstrap();

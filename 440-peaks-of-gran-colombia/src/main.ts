import Phaser from 'phaser';
import { AtlasScene } from './scenes/AtlasScene';
import { AudioSystem } from './systems/AudioSystem';
import { CampaignSim } from './systems/CampaignSim';
import { CityId, CoalitionType, RegionId } from './types';
import { HudController } from './ui/HudController';

async function boot(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback serif if font loading fails
    }
  }

  const sim = new CampaignSim();
  const audio = new AudioSystem();
  void audio.preload();

  new HudController(sim, audio);

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#1b2833',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [AtlasScene],
  };

  const phaserGame = new Phaser.Game(config);
  phaserGame.scene.start('AtlasScene', { sim, audio });

  // Handle WebGL context loss gracefully
  phaserGame.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    sim.setPaused(true);
  });

  // Expose deterministic window.game handle for automated verification & playtesting
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    startCampaign() {
      audio.unlockAndStartBgm();
      sim.startCampaign();
    },
    restartCampaign() {
      sim.reset('playing');
    },
    selectCity(id: CityId) {
      sim.selectCity(id);
    },
    dispatchColumn(from: CityId, to: CityId) {
      return sim.dispatchColumn(from, to);
    },
    rallyCoalition(region: RegionId, type: CoalitionType) {
      return sim.rallyCoalition(region, type);
    },
    sendEnvoy(region: RegionId) {
      return sim.sendEnvoy(region);
    },
    braceHazard() {
      return sim.braceHazard();
    },
    chooseDecree(choice: 'federal' | 'centralized') {
      return sim.chooseDecree(choice);
    },
  };
}

void boot();

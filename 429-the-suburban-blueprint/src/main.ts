import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { createAudio } from '@pillowfort/web-kit/audio';
import {
  DistrictParcel,
  GameScreen,
  OverlayMode,
  PolicyState,
  ZoningTool,
} from './types';
import { END_YEAR, MetroSimulation } from './sim/simulation';
import { MetroMapScene } from './scenes/MetroMapScene';
import { HudController } from './ui/HudController';

const SECONDS_PER_YEAR_1X = 1.35;

class SuburbanBlueprintApp {
  private sim: MetroSimulation;
  private bus = new EventEmitter();
  private mapScene: MetroMapScene;
  private hud: HudController;
  private phaserGame: Phaser.Game;
  private audio = createAudio({ bgmVolume: 0.36, sfxVolume: 0.65 });

  private screen: GameScreen = 'title';
  private playing = false;
  private speed: 1 | 2 = 1;
  private yearAccumulator = 0;
  private overlay: OverlayMode = 'zoning';
  private audioInitialized = false;
  private bgmStarted = false;
  private lastTickTime = 0;
  private rafId = 0;

  constructor() {
    this.sim = new MetroSimulation({
      housingCredit: 'redlined',
      tuitionAccess: 'restricted',
      infrastructure: 'highway',
    });

    this.mapScene = new MetroMapScene();
    this.mapScene.bindContext(this.sim, this.bus);
    this.hud = new HudController(this.sim, this.bus);

    this.phaserGame = new Phaser.Game({
      type: Phaser.AUTO,
      parent: 'game-container',
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: '#f5efe2',
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.NO_CENTER,
      },
      render: {
        antialias: true,
        mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      },
      scene: [this.mapScene],
    });

    this.wireEvents();
    this.wireKeyboard();
    this.registerWindowHandle();
    this.hud.setOverlayState(this.overlay);
    this.hud.setToolState('inspect');
    this.hud.showTitle();

    this.lastTickTime = performance.now();
    this.loop(this.lastTickTime);
  }

  private async ensureAudioReady(): Promise<void> {
    this.audio.unlock();
    if (!this.audioInitialized) {
      this.audioInitialized = true;
      await this.audio.load({
        bgm: 'assets/audio/midcentury_bgm.mp3',
        stamp: 'assets/audio/stamp.wav',
        toggle: 'assets/audio/toggle.wav',
        tick: 'assets/audio/tick.wav',
        zone: 'assets/audio/zone.wav',
        milestone: 'assets/audio/milestone.wav',
        report: 'assets/audio/report.wav',
      });
    }
    if (!this.bgmStarted && !this.audio.isMuted()) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 600 });
    }
  }

  private playSfx(key: string): void {
    if (!this.audioInitialized) return;
    this.audio.playSfx(key, { volume: 0.65 });
  }

  private wireEvents(): void {
    this.bus.on('scene:ready', () => {
      this.syncAll();
    });

    this.bus.on('ui:start', ({ preset }: { preset?: 'equitable_transit' | 'redlined_highway' | 'balanced' }) => {
      void this.ensureAudioReady().then(() => this.playSfx('stamp'));
      this.applyPreset(preset ?? 'balanced');
      this.screen = 'playing';
      this.playing = false;
      this.hud.showGameplay();
      this.syncAll();
    });

    this.bus.on('ui:togglePlay', () => {
      void this.ensureAudioReady();
      if (this.sim.year >= END_YEAR) {
        this.hud.showSummary();
        return;
      }
      this.playing = !this.playing;
      this.playSfx('toggle');
      this.hud.setPlaybackState(this.playing, this.speed);
      this.syncWindowState();
    });

    this.bus.on('ui:stepYear', () => {
      void this.ensureAudioReady();
      this.playing = false;
      this.stepOneYear();
    });

    this.bus.on('ui:toggleSpeed', () => {
      void this.ensureAudioReady();
      this.speed = this.speed === 1 ? 2 : 1;
      this.playSfx('toggle');
      this.hud.setPlaybackState(this.playing, this.speed);
    });

    this.bus.on('ui:toggleMute', () => {
      void this.ensureAudioReady();
      const nowMuted = this.audio.toggleMute();
      this.hud.setMuted(nowMuted);
      if (!nowMuted && !this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 400 });
      }
    });

    this.bus.on('ui:reset', ({ preset }: { preset?: 'equitable_transit' | 'redlined_highway' | 'balanced' }) => {
      void this.ensureAudioReady();
      this.resetSimulation(preset);
    });

    this.bus.on('ui:setOverlay', (mode: OverlayMode) => {
      void this.ensureAudioReady();
      this.setOverlay(mode);
    });

    this.bus.on('ui:setTool', (tool: ZoningTool) => {
      void this.ensureAudioReady();
      this.mapScene.setTool(tool);
      this.hud.setToolState(tool);
      this.playSfx('toggle');
    });

    this.bus.on('ui:setPolicy', (partial: Partial<PolicyState>) => {
      void this.ensureAudioReady();
      this.setPolicy(partial);
    });

    this.bus.on('parcel:clicked', ({ parcel, tool }: { parcel: DistrictParcel; tool: ZoningTool }) => {
      void this.ensureAudioReady();
      if (tool !== 'inspect') {
        const changed = this.sim.rezoneParcel(parcel.id, tool);
        if (changed) {
          this.playSfx('zone');
          this.mapScene.refreshMap(true);
        } else {
          this.playSfx('toggle');
        }
      } else {
        this.playSfx('toggle');
      }
      this.hud.updateInspector(parcel);
      this.hud.syncAll(parcel);
      this.syncWindowState();
    });
  }

  private wireKeyboard(): void {
    window.addEventListener('keydown', (e) => {
      if (this.screen === 'title') {
        if (e.code === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          this.bus.emit('ui:start', { preset: 'balanced' });
        }
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        this.bus.emit('ui:togglePlay');
      } else if (e.code === 'KeyN') {
        this.bus.emit('ui:stepYear');
      } else if (e.code === 'Digit1') {
        this.setOverlay('zoning');
      } else if (e.code === 'Digit2') {
        this.setOverlay('redlining');
      } else if (e.code === 'Digit3') {
        this.setOverlay('infrastructure');
      } else if (e.code === 'Digit4') {
        this.setOverlay('wealth');
      } else if (e.code === 'KeyM') {
        this.bus.emit('ui:toggleMute');
      }
    });
  }

  private applyPreset(preset?: 'equitable_transit' | 'redlined_highway' | 'balanced'): void {
    if (preset === 'equitable_transit') {
      this.sim.reset({
        housingCredit: 'equitable',
        tuitionAccess: 'broad',
        infrastructure: 'transit',
      });
    } else if (preset === 'redlined_highway') {
      this.sim.reset({
        housingCredit: 'redlined',
        tuitionAccess: 'restricted',
        infrastructure: 'highway',
      });
    } else {
      // Default balanced starting point (historical 1945 baseline ready for policy experimentation)
      this.sim.reset({
        housingCredit: 'redlined',
        tuitionAccess: 'broad',
        infrastructure: 'transit',
      });
    }
    this.yearAccumulator = 0;
  }

  public resetSimulation(preset?: 'equitable_transit' | 'redlined_highway' | 'balanced'): void {
    this.playing = false;
    this.screen = 'playing';
    this.yearAccumulator = 0;
    if (preset) {
      this.applyPreset(preset);
    } else {
      this.sim.reset();
    }
    this.playSfx('stamp');
    this.hud.showGameplay();
    this.mapScene.refreshMap(true);
    this.syncAll();
  }

  public setPolicy(partial: Partial<PolicyState>): void {
    this.sim.setPolicy(partial);
    this.playSfx('stamp');
    this.mapScene.refreshMap(true);
    this.syncAll();
  }

  public setOverlay(mode: OverlayMode): void {
    this.overlay = mode;
    this.mapScene.setOverlay(mode);
    this.hud.setOverlayState(mode);
    this.playSfx('toggle');
    this.syncWindowState();
  }

  public stepOneYear(): void {
    const prevMilestoneYear = this.sim.recentMilestone?.year ?? 0;
    const snap = this.sim.advanceYear();
    if (!snap) return;

    this.mapScene.refreshMap(true);

    if (this.sim.year >= END_YEAR) {
      this.playing = false;
      this.screen = 'gameover';
      this.playSfx('report');
      this.syncAll();
      this.hud.showSummary();
    } else if (this.sim.recentMilestone && this.sim.recentMilestone.year !== prevMilestoneYear) {
      this.playSfx('milestone');
      this.syncAll();
    } else {
      this.playSfx('tick');
      this.syncAll();
    }
  }

  private getSelectedParcel(): DistrictParcel | null {
    const id = this.mapScene.getSelectedParcelId();
    return this.sim.parcels.find((p) => p.id === id) ?? this.sim.parcels[14] ?? null;
  }

  private syncAll(): void {
    this.hud.setPlaybackState(this.playing, this.speed);
    this.hud.syncAll(this.getSelectedParcel());
    this.syncWindowState();
  }

  private advanceSimulationSeconds(dtSeconds: number): void {
    if (this.screen !== 'playing' || !this.playing) return;
    const stepInterval = SECONDS_PER_YEAR_1X / this.speed;
    this.yearAccumulator += dtSeconds;
    while (this.yearAccumulator >= stepInterval && this.sim.year < END_YEAR) {
      this.yearAccumulator -= stepInterval;
      this.stepOneYear();
      if (this.sim.year >= END_YEAR) {
        this.yearAccumulator = 0;
        break;
      }
    }
  }

  private loop = (now: number): void => {
    const dt = Math.min(0.1, (now - this.lastTickTime) / 1000);
    this.lastTickTime = now;
    this.advanceSimulationSeconds(dt);
    this.rafId = requestAnimationFrame(this.loop);
  };

  private syncWindowState(): void {
    if (!window.game) return;
    const snap = this.sim.getCurrentSnapshot();
    const audit = this.sim.getPolicyAuditSummary();
    window.game.state = {
      screen: this.screen,
      score: audit.score,
      lives: 1,
      year: this.sim.year,
      playing: this.playing,
      overlay: this.overlay,
      policies: { ...this.sim.policies },
      metrics: snap,
      selectedParcelId: this.mapScene.getSelectedParcelId(),
      player: { x: 0, y: 0 },
    };
  }

  private registerWindowHandle(): void {
    const snap = this.sim.getCurrentSnapshot();
    window.game = {
      state: {
        screen: this.screen,
        score: this.sim.getPolicyAuditSummary().score,
        lives: 1,
        year: this.sim.year,
        playing: this.playing,
        overlay: this.overlay,
        policies: { ...this.sim.policies },
        metrics: snap,
        selectedParcelId: this.mapScene.getSelectedParcelId(),
        player: { x: 0, y: 0 },
      },
      sim: (seconds: number) => {
        if (this.screen === 'playing' && !this.playing) {
          this.playing = true;
        }
        this.advanceSimulationSeconds(seconds);
        this.syncWindowState();
      },
      pause: () => {
        this.playing = false;
        this.hud.setPlaybackState(this.playing, this.speed);
        this.syncWindowState();
      },
      resume: () => {
        if (this.screen === 'playing' && this.sim.year < END_YEAR) {
          this.playing = true;
          this.hud.setPlaybackState(this.playing, this.speed);
          this.syncWindowState();
        }
      },
      start: () => {
        this.bus.emit('ui:start', { preset: 'balanced' });
      },
      stepYear: () => {
        this.stepOneYear();
      },
      reset: (preset) => {
        this.resetSimulation(preset);
      },
      setPolicy: (partial) => {
        this.setPolicy(partial);
      },
      setOverlay: (mode) => {
        this.setOverlay(mode);
      },
    };
  }
}

document.fonts.ready.finally(() => {
  new SuburbanBlueprintApp();
});

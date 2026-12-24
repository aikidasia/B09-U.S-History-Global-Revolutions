import Phaser from 'phaser';
import type { ColonyState, Season, TaskKey, TurnReport } from '../types';

interface StationVisual {
  key: TaskKey;
  label: string;
  x: number;
  y: number;
  sprite: Phaser.GameObjects.Image;
  baseScale: number;
  badgeBg: Phaser.GameObjects.Graphics;
  badgeText: Phaser.GameObjects.Text;
  ring: Phaser.GameObjects.Arc;
}

interface SettlerAgent {
  sprite: Phaser.GameObjects.Image;
  task: TaskKey | 'scout' | 'idle';
  homeX: number;
  homeY: number;
  targetX: number;
  targetY: number;
  progress: number;
  dir: 1 | -1;
  speed: number;
  phase: number;
}

interface WeatherParticle {
  sprite: Phaser.GameObjects.Image;
  vx: number;
  vy: number;
  rotSpeed: number;
  life: number;
  maxLife: number;
  kind: 'leaf' | 'snow' | 'pollen' | 'pest' | 'ember';
}

const WORLD_W = 2048;
const WORLD_H = 1024;

// Coordinates carefully matched to the clearing & paths of clearing_autumn.png / clearing_winter.png
const FORT_POS = { x: 845, y: 455 };
const STATION_COORDS: Record<TaskKey, { x: number; y: number; label: string }> = {
  farming: { x: 820, y: 785, label: 'Cornfield' },
  shelter: { x: 575, y: 555, label: 'Well & Palisade' },
  diplomacy: { x: 1125, y: 315, label: 'Trade Camp' },
  gold: { x: 1125, y: 715, label: 'Charter Depot' },
};
const SCOUT_WOODS_POS = { x: 1380, y: 205 };

export class ColonyScene extends Phaser.Scene {
  private bgAutumn!: Phaser.GameObjects.Image;
  private bgWinter!: Phaser.GameObjects.Image;
  private fortSprite!: Phaser.GameObjects.Image;
  private hearthGlow!: Phaser.GameObjects.Arc;
  private councilGlow!: Phaser.GameObjects.Arc;
  private frostVignette!: Phaser.GameObjects.Rectangle;

  private stations: Partial<Record<TaskKey, StationVisual>> = {};
  private settlers: SettlerAgent[] = [];
  private particles: WeatherParticle[] = [];
  private pestBurstTimer = 0;

  private currentSeason: Season = 'spring';
  private targetWinterAlpha = 0;
  private currentState: ColonyState | null = null;
  private onStationClick?: (task: TaskKey) => void;
  private onReady?: () => void;

  private resizeHandler?: () => void;

  constructor() {
    super({ key: 'ColonyScene' });
  }

  setCallbacks(onStationClick: (task: TaskKey) => void, onReady: () => void): void {
    this.onStationClick = onStationClick;
    this.onReady = onReady;
  }

  preload(): void {
    this.load.image('bg_autumn', 'assets/backgrounds/clearing_autumn.png');
    this.load.image('bg_winter', 'assets/backgrounds/clearing_winter.png');
    this.load.image('fort_palisade', 'assets/sprites/fort_palisade.png');
    this.load.image('cornfield', 'assets/sprites/cornfield.png');
    this.load.image('water_well', 'assets/sprites/water_well.png');
    this.load.image('trading_post', 'assets/sprites/trading_post.png');
    this.load.image('gold_panning', 'assets/sprites/gold_panning.png');
    this.load.image('settler_token', 'assets/sprites/settler_token.png');
  }

  create(): void {
    this.stations = {};
    this.settlers = [];
    this.particles = [];
    this.pestBurstTimer = 0;

    this.ensureParticleTextures();

    // Layered terrain backdrops
    this.bgAutumn = this.add.image(WORLD_W / 2, WORLD_H / 2, 'bg_autumn').setDepth(0);
    this.bgWinter = this.add
      .image(WORLD_W / 2, WORLD_H / 2, 'bg_winter')
      .setDepth(1)
      .setAlpha(0);

    // Subtle ground shadows & warm hearth glows
    this.fortSprite = this.add
      .image(FORT_POS.x, FORT_POS.y, 'fort_palisade')
      .setScale(0.76)
      .setDepth(5)
      .setInteractive({ useHandCursor: true });
    this.fortSprite.on('pointerdown', () => this.onStationClick?.('shelter'));

    this.hearthGlow = this.add
      .circle(FORT_POS.x, FORT_POS.y + 8, 42, 0xff9d3b, 0.32)
      .setDepth(6)
      .setBlendMode(Phaser.BlendModes.ADD);

    // Interactive work stations
    this.createStation('farming', 'cornfield', 0.56);
    this.createStation('shelter', 'water_well', 0.68);
    this.createStation('diplomacy', 'trading_post', 0.56);
    this.createStation('gold', 'gold_panning', 0.54);

    this.councilGlow = this.add
      .circle(STATION_COORDS.diplomacy.x - 4, STATION_COORDS.diplomacy.y + 8, 30, 0xff8c2b, 0.28)
      .setDepth(6)
      .setBlendMode(Phaser.BlendModes.ADD);

    // Subtle winter frost tint overlay
    this.frostVignette = this.add
      .rectangle(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, 0x9bc4e8, 0)
      .setDepth(24);

    // Spawn ambient weather particles
    this.seedAmbientParticles();

    // Responsive camera framing
    this.updateCameraLayout();
    this.resizeHandler = () => this.updateCameraLayout();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
        this.resizeHandler = undefined;
      }
    });

    if (this.currentState) {
      this.syncState(this.currentState);
    }

    this.onReady?.();
  }

  private ensureParticleTextures(): void {
    if (!this.textures.exists('p_snow')) {
      const c = this.textures.createCanvas('p_snow', 16, 16);
      if (c) {
        const ctx = c.getContext();
        const grad = ctx.createRadialGradient(8, 8, 1, 8, 8, 7);
        grad.addColorStop(0, 'rgba(255,255,255,0.95)');
        grad.addColorStop(1, 'rgba(220,238,255,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 16, 16);
        c.refresh();
      }
    }
    if (!this.textures.exists('p_leaf')) {
      const c = this.textures.createCanvas('p_leaf', 16, 16);
      if (c) {
        const ctx = c.getContext();
        ctx.fillStyle = '#c85a1c';
        ctx.beginPath();
        ctx.ellipse(8, 8, 6, 3.5, 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6e2c0b';
        ctx.lineWidth = 1;
        ctx.stroke();
        c.refresh();
      }
    }
    if (!this.textures.exists('p_pest')) {
      const c = this.textures.createCanvas('p_pest', 12, 12);
      if (c) {
        const ctx = c.getContext();
        ctx.fillStyle = '#24180f';
        ctx.beginPath();
        ctx.ellipse(6, 6, 4.5, 2.2, -0.3, 0, Math.PI * 2);
        ctx.fill();
        c.refresh();
      }
    }
  }

  private createStation(key: TaskKey, texture: string, scale: number): void {
    const cfg = STATION_COORDS[key];
    const ring = this.add
      .circle(cfg.x, cfg.y, 115, 0xf6e6c2, 0)
      .setStrokeStyle(4, 0xf5dfb1, 0.0)
      .setDepth(4);

    const sprite = this.add
      .image(cfg.x, cfg.y, texture)
      .setScale(scale)
      .setDepth(5)
      .setInteractive({ useHandCursor: true });

    const badgeBg = this.add.graphics().setDepth(18);
    const badgeText = this.add
      .text(cfg.x, cfg.y + 112, `${cfg.label} (0)`, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '20px',
        fontStyle: 'bold',
        color: '#2a1d13',
        align: 'center',
      })
      .setOrigin(0.5)
      .setDepth(19);

    const visual: StationVisual = {
      key,
      label: cfg.label,
      x: cfg.x,
      y: cfg.y,
      sprite,
      baseScale: scale,
      badgeBg,
      badgeText,
      ring,
    };

    sprite.on('pointerover', () => {
      ring.setStrokeStyle(4, 0xfff0c7, 0.85);
      this.tweens.add({
        targets: sprite,
        scale: scale * 1.05,
        duration: 130,
        ease: 'Sine.easeOut',
      });
    });

    sprite.on('pointerout', () => {
      ring.setStrokeStyle(4, 0xfff0c7, 0);
      this.tweens.add({
        targets: sprite,
        scale,
        duration: 130,
        ease: 'Sine.easeOut',
      });
    });

    sprite.on('pointerdown', () => {
      this.onStationClick?.(key);
    });

    this.stations[key] = visual;
    this.redrawStationBadge(visual, 0, false);
  }

  private redrawStationBadge(st: StationVisual, workers: number, frozen: boolean): void {
    const label = frozen ? `${st.label} (Frozen)` : `${st.label}: ${workers}`;
    st.badgeText.setText(label);
    st.badgeText.setColor(frozen ? '#223e59' : '#2a1d13');
    const padX = 14;
    const w = st.badgeText.width + padX * 2;
    const h = 32;
    st.badgeBg.clear();
    st.badgeBg.fillStyle(frozen ? 0xdde9f4 : 0xf4e7cb, 0.92);
    st.badgeBg.lineStyle(2.5, frozen ? 0x365978 : 0x6b4b2b, 0.95);
    st.badgeBg.fillRoundedRect(st.x - w / 2, st.y + 112 - h / 2, w, h, 7);
    st.badgeBg.strokeRoundedRect(st.x - w / 2, st.y + 112 - h / 2, w, h, 7);
  }

  updateCameraLayout(): void {
    const cam = this.cameras?.main;
    if (!cam) return;
    const vw = this.scale.width;
    const vh = this.scale.height;
    if (vw <= 0 || vh <= 0) return;

    const isPortrait = vw <= 720 && vh > vw;
    const isPlaying = this.currentState?.screen === 'playing';

    // Determine visible diorama sub-rect so the settlement centers cleanly beside the ledger
    let visibleW = vw;
    let visibleH = vh;
    let ledgerW = 0;

    if (isPlaying && !isPortrait) {
      ledgerW = Math.max(320, Math.min(455, vw * (vh <= 460 ? 0.46 : 0.38))) + 14;
      visibleW = Math.max(260, vw - ledgerW);
    } else if (isPlaying && isPortrait) {
      visibleH = Math.max(200, vh * 0.44);
    }

    // Focus box covers the settlement clearing (x: 420..1420, y: 150..940)
    const focusW = 1080;
    const focusH = 850;
    const zoomToFitFocus = Math.min(visibleW / focusW, visibleH / focusH);
    const minCoverZoom = Math.max(vw / WORLD_W, vh / WORLD_H);
    const zoom = Math.max(minCoverZoom, Math.min(1.12, zoomToFitFocus));

    cam.setZoom(zoom);

    const centerWorldX = 915;
    const centerWorldY = 540;

    // Shift camera scroll so centerWorld appears in the center of the visible diorama area
    const offsetScreenX = isPlaying && !isPortrait ? ledgerW * 0.5 : 0;
    const offsetScreenY = isPlaying && isPortrait ? (vh - visibleH) * 0.42 : 0;

    const targetCenterX = centerWorldX + offsetScreenX / zoom;
    const targetCenterY = centerWorldY + offsetScreenY / zoom;

    const clampedX = Phaser.Math.Clamp(
      targetCenterX,
      vw / (2 * zoom),
      Math.max(vw / (2 * zoom), WORLD_W - vw / (2 * zoom))
    );
    const clampedY = Phaser.Math.Clamp(
      targetCenterY,
      vh / (2 * zoom),
      Math.max(vh / (2 * zoom), WORLD_H - vh / (2 * zoom))
    );

    cam.centerOn(clampedX, clampedY);
  }

  syncState(state: ColonyState): void {
    this.currentState = state;
    if (!this.bgAutumn || !this.bgWinter) return;

    this.currentSeason = state.season;

    // Seasonal visual shift
    if (state.season === 'spring') {
      this.targetWinterAlpha = 0;
      this.bgAutumn.setTint(0xd8e8c8);
    } else if (state.season === 'summer') {
      this.targetWinterAlpha = 0;
      this.bgAutumn.setTint(0xf4f0d0);
    } else if (state.season === 'autumn') {
      this.targetWinterAlpha = 0.08;
      this.bgAutumn.clearTint();
    } else {
      this.targetWinterAlpha = 1;
      this.bgAutumn.clearTint();
    }

    // Cornfield frozen tint in winter
    const farmSt = this.stations.farming;
    if (farmSt) {
      if (state.season === 'winter') {
        farmSt.sprite.setTint(0x9ab7cc);
      } else {
        farmSt.sprite.clearTint();
      }
      this.redrawStationBadge(farmSt, state.labor.farming, state.season === 'winter');
    }

    if (this.stations.shelter) {
      this.redrawStationBadge(this.stations.shelter, state.labor.shelter, false);
    }
    if (this.stations.diplomacy) {
      this.redrawStationBadge(this.stations.diplomacy, state.labor.diplomacy, false);
    }
    if (this.stations.gold) {
      this.redrawStationBadge(this.stations.gold, state.labor.gold, false);
    }

    // Fort visual wear tint when shelter is critically low
    if (state.meters.shelter < 35) {
      this.fortSprite.setTint(0xc8a48c);
    } else {
      this.fortSprite.clearTint();
    }

    this.rebuildSettlerAgents(state);
    this.updateCameraLayout();
  }

  private rebuildSettlerAgents(state: ColonyState): void {
    // Build desired assignment list
    const assignments: Array<TaskKey | 'scout' | 'idle'> = [];
    for (let i = 0; i < state.labor.farming; i++) assignments.push('farming');
    for (let i = 0; i < state.labor.shelter; i++) assignments.push('shelter');
    for (let i = 0; i < state.labor.diplomacy; i++) assignments.push('diplomacy');
    for (let i = 0; i < state.labor.gold; i++) assignments.push('gold');
    if (state.season === 'winter' && state.scoutingActive) {
      assignments.push('scout', 'scout');
    }
    while (assignments.length < state.settlers) {
      assignments.push('idle');
    }

    // Trim extra sprites
    while (this.settlers.length > assignments.length) {
      const removed = this.settlers.pop();
      removed?.sprite.destroy();
    }

    // Create missing sprites
    while (this.settlers.length < assignments.length) {
      const sp = this.add
        .image(FORT_POS.x, FORT_POS.y + 40, 'settler_token')
        .setScale(0.18)
        .setDepth(12);
      this.settlers.push({
        sprite: sp,
        task: 'idle',
        homeX: FORT_POS.x,
        homeY: FORT_POS.y + 50,
        targetX: FORT_POS.x,
        targetY: FORT_POS.y + 50,
        progress: Math.random(),
        dir: Math.random() > 0.5 ? 1 : -1,
        speed: 0.14 + Math.random() * 0.08,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Update destinations
    assignments.forEach((task, idx) => {
      const agent = this.settlers[idx];
      agent.task = task;
      const spreadAngle = (idx * 2.399) % (Math.PI * 2);
      const spreadR = 26 + (idx % 3) * 14;
      agent.homeX = FORT_POS.x + Math.cos(spreadAngle) * 28;
      agent.homeY = FORT_POS.y + 72 + Math.sin(spreadAngle) * 16;

      if (task === 'idle') {
        agent.targetX = FORT_POS.x + Math.cos(spreadAngle) * 58;
        agent.targetY = FORT_POS.y + 10 + Math.sin(spreadAngle) * 44;
      } else if (task === 'scout') {
        agent.targetX = SCOUT_WOODS_POS.x + Math.cos(spreadAngle) * 40;
        agent.targetY = SCOUT_WOODS_POS.y + Math.sin(spreadAngle) * 30;
      } else {
        const dest = STATION_COORDS[task];
        agent.targetX = dest.x + Math.cos(spreadAngle) * spreadR;
        agent.targetY = dest.y + Math.sin(spreadAngle) * spreadR;
      }
    });
  }

  playTurnFeedback(report: TurnReport): void {
    // Spawn floating parchment callouts over relevant stations
    const { deltas, events } = report;
    if (deltas.food !== 0) {
      const sign = deltas.food > 0 ? '+' : '';
      this.spawnFloatText(
        STATION_COORDS.farming.x,
        STATION_COORDS.farming.y - 45,
        `${sign}${deltas.food} Food`,
        deltas.food > 0 ? '#2b5e24' : '#9b1f18'
      );
    }
    if (deltas.shelter !== 0) {
      const sign = deltas.shelter > 0 ? '+' : '';
      this.spawnFloatText(
        STATION_COORDS.shelter.x,
        STATION_COORDS.shelter.y - 45,
        `${sign}${deltas.shelter} Shelter`,
        deltas.shelter > 0 ? '#3b5878' : '#9b1f18'
      );
    }
    if (deltas.diplomacy > 0) {
      this.spawnFloatText(
        STATION_COORDS.diplomacy.x,
        STATION_COORDS.diplomacy.y - 45,
        `+${deltas.diplomacy} Diplomacy`,
        '#6e345d'
      );
    }
    if (deltas.profit > 0) {
      this.spawnFloatText(
        STATION_COORDS.gold.x,
        STATION_COORDS.gold.y - 45,
        `+${deltas.profit} Profit`,
        '#8c610d'
      );
    }

    for (const ev of events) {
      if (ev.visualEffect === 'pest_swarm') {
        this.pestBurstTimer = 3.2;
        this.spawnPestSwarm();
      } else if (ev.visualEffect === 'freeze') {
        this.cameras.main.shake(260, 0.003);
      } else if (ev.visualEffect === 'starving') {
        this.cameras.main.shake(320, 0.0045);
      }
    }
  }

  private spawnFloatText(x: number, y: number, text: string, color: string): void {
    const label = this.add
      .text(x, y, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '24px',
        fontStyle: 'bold',
        color,
        backgroundColor: 'rgba(247, 237, 214, 0.92)',
        padding: { x: 8, y: 4 },
      })
      .setOrigin(0.5)
      .setDepth(30);

    this.tweens.add({
      targets: label,
      y: y - 58,
      alpha: 0,
      duration: 1450,
      ease: 'Cubic.easeOut',
      onComplete: () => label.destroy(),
    });
  }

  private seedAmbientParticles(): void {
    for (let i = 0; i < 36; i++) {
      const sp = this.add
        .image(Math.random() * WORLD_W, Math.random() * WORLD_H, 'p_leaf')
        .setDepth(22)
        .setAlpha(0.75);
      this.particles.push({
        sprite: sp,
        vx: 14 + Math.random() * 22,
        vy: 12 + Math.random() * 18,
        rotSpeed: (Math.random() - 0.5) * 2.2,
        life: Math.random() * 5,
        maxLife: 5 + Math.random() * 4,
        kind: 'leaf',
      });
    }
  }

  private spawnPestSwarm(): void {
    const cx = STATION_COORDS.farming.x;
    const cy = STATION_COORDS.farming.y;
    for (let i = 0; i < 22; i++) {
      const sp = this.add
        .image(cx + (Math.random() - 0.5) * 240, cy + (Math.random() - 0.5) * 200, 'p_pest')
        .setDepth(25)
        .setScale(1.2);
      this.particles.push({
        sprite: sp,
        vx: (Math.random() - 0.5) * 140,
        vy: (Math.random() - 0.5) * 120,
        rotSpeed: 6,
        life: 0,
        maxLife: 2.8 + Math.random() * 0.8,
        kind: 'pest',
      });
    }
  }

  stepSimulation(dtSeconds: number): void {
    const dt = Math.min(0.1, Math.max(0, dtSeconds));
    const time = this.time.now * 0.001;

    // Smooth seasonal cross-fade
    if (this.bgWinter) {
      const diff = this.targetWinterAlpha - this.bgWinter.alpha;
      this.bgWinter.alpha += diff * Math.min(1, dt * 2.4);
    }

    // Subtle winter frost vignette
    if (this.frostVignette) {
      const targetFrost = this.currentSeason === 'winter' ? 0.14 : 0;
      this.frostVignette.alpha += (targetFrost - this.frostVignette.alpha) * Math.min(1, dt * 2);
    }

    // Flickering hearth & council fires
    if (this.hearthGlow) {
      const pulse = 0.28 + Math.sin(time * 7.5) * 0.06 + Math.sin(time * 13.1) * 0.04;
      this.hearthGlow.setAlpha(pulse);
      this.hearthGlow.setScale(0.95 + Math.sin(time * 6.2) * 0.08);
    }
    if (this.councilGlow) {
      const pulse = 0.24 + Math.cos(time * 6.4) * 0.05;
      this.councilGlow.setAlpha(pulse);
    }

    // Animate settlers walking between fort and assigned work stations
    for (const agent of this.settlers) {
      agent.progress += agent.dir * agent.speed * dt;
      if (agent.progress >= 1) {
        agent.progress = 1;
        agent.dir = -1;
      } else if (agent.progress <= 0) {
        agent.progress = 0;
        agent.dir = 1;
      }
      const easeT = 0.5 - 0.5 * Math.cos(agent.progress * Math.PI);
      const x = Phaser.Math.Linear(agent.homeX, agent.targetX, easeT);
      const y = Phaser.Math.Linear(agent.homeY, agent.targetY, easeT);
      const bob = Math.sin(time * 9 + agent.phase) * 2.5;

      const dx = (agent.targetX - agent.homeX) * agent.dir;
      const dy = (agent.targetY - agent.homeY) * agent.dir;
      const angle = Math.atan2(dy, dx) + Math.PI / 2;

      agent.sprite.setPosition(x, y + bob);
      agent.sprite.setRotation(angle);
    }

    // Ambient & hazard particles
    if (this.pestBurstTimer > 0) {
      this.pestBurstTimer = Math.max(0, this.pestBurstTimer - dt);
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      if (p.kind === 'pest') {
        p.life += dt;
        const cx = STATION_COORDS.farming.x;
        const cy = STATION_COORDS.farming.y;
        p.vx += (cx - p.sprite.x) * 1.6 * dt + (Math.random() - 0.5) * 260 * dt;
        p.vy += (cy - p.sprite.y) * 1.6 * dt + (Math.random() - 0.5) * 260 * dt;
        p.sprite.x += p.vx * dt;
        p.sprite.y += p.vy * dt;
        p.sprite.alpha = Math.max(0, 1 - p.life / p.maxLife);
        if (p.life >= p.maxLife) {
          p.sprite.destroy();
          this.particles.splice(i, 1);
        }
        continue;
      }

      // Switch ambient texture by season
      const wantWinter = this.currentSeason === 'winter';
      if (wantWinter && p.sprite.texture.key !== 'p_snow') {
        p.sprite.setTexture('p_snow');
        p.sprite.setScale(0.75 + Math.random() * 0.85);
        p.vx = -38 - Math.random() * 48;
        p.vy = 48 + Math.random() * 55;
      } else if (!wantWinter && p.sprite.texture.key !== 'p_leaf') {
        p.sprite.setTexture('p_leaf');
        p.sprite.setScale(0.7 + Math.random() * 0.5);
        p.vx = 14 + Math.random() * 20;
        p.vy = 14 + Math.random() * 18;
      }

      p.sprite.x += p.vx * dt;
      p.sprite.y += p.vy * dt;
      p.sprite.rotation += p.rotSpeed * dt;
      p.sprite.alpha = wantWinter
        ? 0.82
        : this.currentSeason === 'autumn'
          ? 0.72
          : 0.28;

      if (p.sprite.x > WORLD_W + 20) p.sprite.x = -16;
      if (p.sprite.x < -20) p.sprite.x = WORLD_W + 16;
      if (p.sprite.y > WORLD_H + 20) p.sprite.y = -16;
    }
  }

  update(_time: number, delta: number): void {
    this.stepSimulation(delta / 1000);
  }
}

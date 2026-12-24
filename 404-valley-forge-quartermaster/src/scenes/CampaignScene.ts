import Phaser from 'phaser';
import {
  BRITISH_PORT_POS,
  DEPOTS,
  ENVOY_END_POS,
  ENVOY_START_POS,
  VALLEY_FORGE_POS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../config';
import type { CampaignAudio } from '../audio';
import type { CampaignSimulation } from '../simulation';
import type { DepotConfig, DepotId, DuelEvent, EnvoyShipEntity, Vec2, WagonEntity } from '../types';

interface Snowflake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

interface CampSoldier {
  angle: number;
  radius: number;
  speed: number;
  duelOffset: number;
}

export class CampaignScene extends Phaser.Scene {
  private sim!: CampaignSimulation;
  private audio!: CampaignAudio;

  private routeGfx!: Phaser.GameObjects.Graphics;
  private patrolRingGfx!: Phaser.GameObjects.Graphics;
  private campfireGfx!: Phaser.GameObjects.Graphics;
  private campSoldiersGfx!: Phaser.GameObjects.Graphics;
  private snowGfx!: Phaser.GameObjects.Graphics;

  private wagonSprites = new Map<number, Phaser.GameObjects.Image>();
  private patrolSprites = new Map<string, Phaser.GameObjects.Image>();
  private envoySprites = new Map<number, Phaser.GameObjects.Image>();
  private depotToggleLabels = new Map<DepotId, Phaser.GameObjects.Text>();
  private depotCooldownBars = new Map<DepotId, Phaser.GameObjects.Graphics>();

  private snowflakes: Snowflake[] = [];
  private soldiers: CampSoldier[] = [];
  private animTime = 0;

  private boundHandlers: Array<{ event: string; fn: (...args: any[]) => void }> = [];
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'CampaignScene' });
  }

  public bindContext(sim: CampaignSimulation, audio: CampaignAudio): void {
    this.sim = sim;
    this.audio = audio;
  }

  public preload(): void {
    this.load.image('map_bg', 'assets/backgrounds/valley_forge_map.png');
    this.load.image('camp_vf', 'assets/sprites/camp_valley_forge.png');
    this.load.image('depot', 'assets/sprites/supply_depot.png');
    this.load.image('british_port', 'assets/sprites/british_port.png');
    this.load.image('wagon', 'assets/sprites/supply_wagon.png');
    this.load.image('patrol', 'assets/sprites/british_patrol.png');
    this.load.image('envoy_ship', 'assets/sprites/envoy_ship.png');
  }

  public create(): void {
    this.wagonSprites.clear();
    this.patrolSprites.clear();
    this.envoySprites.clear();
    this.depotToggleLabels.clear();
    this.depotCooldownBars.clear();
    this.boundHandlers = [];

    this.cameras.main.setBackgroundColor('#1c2229');

    // 1. Parchment Campaign Map Background
    const bg = this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, 'map_bg');
    bg.setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
    bg.setDepth(0);

    // 2. Graphics Layers
    this.routeGfx = this.add.graphics().setDepth(5);
    this.patrolRingGfx = this.add.graphics().setDepth(8);
    this.campfireGfx = this.add.graphics().setDepth(14);
    this.campSoldiersGfx = this.add.graphics().setDepth(15);
    this.snowGfx = this.add.graphics().setDepth(40);

    // 3. Valley Forge Camp
    const camp = this.add.image(VALLEY_FORGE_POS.x, VALLEY_FORGE_POS.y, 'camp_vf');
    camp.setScale(0.46).setDepth(12);
    this.createMapLabel(VALLEY_FORGE_POS.x, VALLEY_FORGE_POS.y + 66, 'VALLEY FORGE CAMP', '#1d3557', '#f7ecd6');

    // 4. British-Held Philadelphia Port
    const port = this.add.image(BRITISH_PORT_POS.x, BRITISH_PORT_POS.y, 'british_port');
    port.setScale(0.42).setDepth(12);
    this.createMapLabel(BRITISH_PORT_POS.x, BRITISH_PORT_POS.y + 62, 'BRITISH PHILADELPHIA', '#9e2a2b', '#fdf1e6');

    // 5. Paris Diplomatic Sea Route Marker
    this.createMapLabel(ENVOY_END_POS.x - 36, ENVOY_END_POS.y - 42, 'SEA ROUTE -> PARIS', '#1d3557', '#f7e6b7');

    // 6. Outlying Supply Depots + Route Toggle Pills
    for (const depot of DEPOTS) {
      this.createDepotVisual(depot);
    }

    // 7. British Patrol Sprites
    for (const patrol of this.sim.patrols) {
      const sp = this.add.image(patrol.x, patrol.y, 'patrol');
      sp.setScale(0.24).setDepth(22);
      this.patrolSprites.set(patrol.id, sp);
    }

    // 8. Initialize Camp Soldiers & Snowflakes
    this.soldiers = [];
    for (let i = 0; i < 10; i++) {
      this.soldiers.push({
        angle: (i / 10) * Math.PI * 2,
        radius: 30 + (i % 2) * 10,
        speed: 0.7 + (i % 3) * 0.15,
        duelOffset: (i % 2 === 0 ? -1 : 1) * 12,
      });
    }

    this.snowflakes = [];
    for (let i = 0; i < 65; i++) {
      this.snowflakes.push({
        x: Math.random() * WORLD_WIDTH,
        y: Math.random() * WORLD_HEIGHT,
        vx: -14 - Math.random() * 18,
        vy: 18 + Math.random() * 24,
        r: 1.3 + Math.random() * 1.8,
        alpha: 0.35 + Math.random() * 0.45,
      });
    }

    // 9. Map Click Handler (for setting custom detour waypoints on selected wagon)
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      if (this.sim.screen !== 'playing' || this.sim.paused) return;
      if (currentlyOver.length > 0) return; // Handled by depot/wagon/toggle click
      if (this.sim.selectedWagonId !== null) {
        this.sim.setWagonCustomWaypoint(this.sim.selectedWagonId, {
          x: pointer.worldX,
          y: pointer.worldY,
        });
        this.audio.playSfx('ui_click', 0.55);
      }
    });

    // 10. Subscribe to Simulation Events for VFX / SFX
    this.subscribeSim('wagon:dispatched', (w: WagonEntity) => {
      this.audio.playSfx('wagon_dispatch', 0.65);
      this.spawnFloatingText(w.x, w.y - 26, `Dispatching ${w.cargoLabel}`, '#f7ecd6', '#2b4c7e');
    });

    this.subscribeSim('wagon:arrived', (_w: WagonEntity, cfg?: DepotConfig) => {
      this.audio.playSfx('wagon_arrive', 0.7);
      if (cfg) {
        const parts: string[] = [];
        if (cfg.rewards.rations) parts.push(`+${cfg.rewards.rations} Rations`);
        if (cfg.rewards.sanitation) parts.push(`+${cfg.rewards.sanitation}% Sanit.`);
        if (cfg.rewards.drill) parts.push(`+${cfg.rewards.drill}% Drill`);
        this.spawnFloatingText(VALLEY_FORGE_POS.x, VALLEY_FORGE_POS.y - 46, parts.join(' '), '#f7f3d4', '#2d5a3d');
      }
    });

    this.subscribeSim('wagon:intercepted', (w: WagonEntity) => {
      this.audio.playSfx('interception_alarm', 0.85);
      this.cameras.main.shake(260, 0.009);
      this.spawnBurst(w.x, w.y, 0xc43c3d, 14);
      this.spawnFloatingText(w.x, w.y - 24, 'CONVOY INTERCEPTED!', '#fff3e6', '#9e2a2b');
    });

    this.subscribeSim('camp:sanitation', () => {
      this.audio.playSfx('sanitation_sweep', 0.7);
      this.spawnBurst(VALLEY_FORGE_POS.x, VALLEY_FORGE_POS.y, 0x7bc5e8, 12);
      this.spawnFloatingText(VALLEY_FORGE_POS.x, VALLEY_FORGE_POS.y - 54, '+24% Sanitation', '#eefaff', '#2b6b8a');
    });

    this.subscribeSim('camp:drill_toggle', (active: boolean) => {
      if (active) this.audio.playSfx('drill_drum', 0.75);
      else this.audio.playSfx('ui_click', 0.5);
    });

    this.subscribeSim('camp:drill_pulse', () => {
      this.audio.playSfx('drill_drum', 0.35);
    });

    this.subscribeSim('camp:duel', (duel: DuelEvent) => {
      this.audio.playSfx('duel_shot', 0.45);
      this.spawnBurst(duel.x, duel.y, 0xf2c572, 8);
      this.spawnFloatingText(duel.x, duel.y - 18, 'DUEL! GRUMBLING!', '#fff0d6', '#9e2a2b');
    });

    this.subscribeSim('envoy:sent', (envoy: EnvoyShipEntity) => {
      this.audio.playSfx('envoy_seal', 0.75);
      this.spawnFloatingText(envoy.x, envoy.y - 30, 'Envoy to Paris!', '#fdf3dc', '#1d3557');
    });

    this.subscribeSim('envoy:resolved', (envoy: EnvoyShipEntity, gain: number) => {
      this.audio.playSfx('envoy_seal', 0.85);
      this.spawnBurst(envoy.x, envoy.y, 0xd4a843, 16);
      this.spawnFloatingText(envoy.x - 30, envoy.y - 24, `+${gain}% French Alliance!`, '#fff8dc', '#2b4c7e');
    });

    this.subscribeSim('route:toggled', (depotId: DepotId) => {
      this.audio.playSfx('ui_click', 0.5);
      this.updateRouteToggleLabel(depotId);
    });

    this.subscribeSim('state:reset', () => {
      this.clearDynamicSprites();
      for (const d of DEPOTS) {
        this.updateRouteToggleLabel(d.id);
      }
    });

    this.subscribeSim('game:over', (victory: boolean) => {
      this.audio.playSfx(victory ? 'victory_fanfare' : 'defeat_toll', 0.85);
    });

    // 11. Responsive Camera Fitting
    this.layoutViewport(this.scale.width, this.scale.height);
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layoutViewport(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
      for (const h of this.boundHandlers) {
        this.sim.off(h.event, h.fn);
      }
      this.boundHandlers = [];
    });
  }

  private subscribeSim(event: string, fn: (...args: any[]) => void): void {
    this.sim.on(event, fn);
    this.boundHandlers.push({ event, fn });
  }

  private layoutViewport(width: number, height: number): void {
    const cam = this.cameras.main;
    if (!cam) return;
    cam.setViewport(0, 0, width, height);

    // Reserve top & bottom space for the parchment HUD bars so the entire map stays clear
    const isShort = height < 460;
    const topSafe = isShort ? 44 : 66;
    const bottomSafe = isShort ? 78 : 108;
    const availW = Math.max(200, width - 16);
    const availH = Math.max(160, height - topSafe - bottomSafe);

    const zoom = Math.min(availW / WORLD_WIDTH, availH / WORLD_HEIGHT);
    cam.setZoom(zoom);

    // Shift camera center slightly so the map sits centered inside the safe middle band
    const verticalOffsetPx = (bottomSafe - topSafe) / 2;
    const verticalOffsetWorld = verticalOffsetPx / zoom;
    cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2 + verticalOffsetWorld);
  }

  private createMapLabel(x: number, y: number, text: string, bgHex: string, fgHex: string): Phaser.GameObjects.Text {
    return this.add
      .text(x, y, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: fgHex,
        backgroundColor: bgHex,
        padding: { left: 7, right: 7, top: 3, bottom: 3 },
      })
      .setOrigin(0.5)
      .setDepth(28);
  }

  private createDepotVisual(depot: DepotConfig): void {
    const sp = this.add.image(depot.pos.x, depot.pos.y, 'depot');
    sp.setScale(0.34).setDepth(12);
    sp.setInteractive({ useHandCursor: true });

    sp.on('pointerdown', () => {
      if (this.sim.screen !== 'playing' || this.sim.paused) return;
      const ok = this.sim.dispatchDepot(depot.id);
      if (!ok) {
        this.audio.playSfx('ui_click', 0.35);
      }
    });

    sp.on('pointerover', () => sp.setScale(0.37));
    sp.on('pointerout', () => sp.setScale(0.34));

    this.createMapLabel(depot.pos.x, depot.pos.y + 52, `${depot.shortName.toUpperCase()} • ${depot.cargoLabel}`, '#2a1e17', '#f7ecd6');

    const cdBar = this.add.graphics().setDepth(29);
    this.depotCooldownBars.set(depot.id, cdBar);

    // Route Toggle Pill directly on the map
    const pill = this.add
      .text(depot.togglePos.x, depot.togglePos.y, '', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#f7ecd6',
        backgroundColor: '#2d5a3d',
        padding: { left: 6, right: 6, top: 3, bottom: 3 },
      })
      .setOrigin(0.5)
      .setDepth(30)
      .setInteractive({ useHandCursor: true });

    pill.on('pointerdown', () => {
      if (this.sim.screen !== 'playing' || this.sim.paused) return;
      this.sim.toggleDepotRoute(depot.id);
    });

    this.depotToggleLabels.set(depot.id, pill);
    this.updateRouteToggleLabel(depot.id);
    pill.setInteractive(
      new Phaser.Geom.Rectangle(-20, -24, Math.max(120, pill.width + 40), Math.max(64, pill.height + 48)),
      Phaser.Geom.Rectangle.Contains
    );
  }

  private updateRouteToggleLabel(depotId: DepotId): void {
    const pill = this.depotToggleLabels.get(depotId);
    if (!pill) return;
    const mode = this.sim.depotRoutes[depotId];
    if (mode === 'direct') {
      pill.setText('ROUTE: DIRECT');
      pill.setStyle({ backgroundColor: '#9e5324', color: '#fff6e5' });
    } else {
      pill.setText('ROUTE: DETOUR');
      pill.setStyle({ backgroundColor: '#2d5a3d', color: '#f4f9f0' });
    }
  }

  private clearDynamicSprites(): void {
    for (const sp of this.wagonSprites.values()) sp.destroy();
    this.wagonSprites.clear();
    for (const sp of this.envoySprites.values()) sp.destroy();
    this.envoySprites.clear();
  }

  private spawnFloatingText(x: number, y: number, message: string, color: string, bg: string): void {
    const txt = this.add
      .text(x, y, message, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color,
        backgroundColor: bg,
        padding: { left: 6, right: 6, top: 2, bottom: 2 },
      })
      .setOrigin(0.5)
      .setDepth(50);

    this.tweens.add({
      targets: txt,
      y: y - 34,
      alpha: 0,
      duration: 1450,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  private spawnBurst(x: number, y: number, color: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const dist = 18 + Math.random() * 34;
      const dot = this.add.circle(x, y, 3 + Math.random() * 2.5, color, 0.9).setDepth(45);
      this.tweens.add({
        targets: dot,
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist,
        alpha: 0,
        scale: 0.2,
        duration: 480 + Math.random() * 260,
        ease: 'Quad.easeOut',
        onComplete: () => dot.destroy(),
      });
    }
  }

  public update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 0.05);
    this.animTime += dt;

    // Advance deterministic simulation
    this.sim.step(dt);

    this.drawRoutes();
    this.drawPatrols();
    this.syncWagons();
    this.syncEnvoys();
    this.drawCampfireAndSoldiers(dt);
    this.drawDepotCooldowns();
    this.drawSnow(dt);
  }

  private drawDashedLine(gfx: Phaser.GameObjects.Graphics, pts: Vec2[], dashLen: number, gapLen: number): void {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy);
      if (len < 1) continue;
      const ux = dx / len;
      const uy = dy / len;
      let d = 0;
      while (d < len) {
        const end = Math.min(len, d + dashLen);
        gfx.beginPath();
        gfx.moveTo(a.x + ux * d, a.y + uy * d);
        gfx.lineTo(a.x + ux * end, a.y + uy * end);
        gfx.strokePath();
        d += dashLen + gapLen;
      }
    }
  }

  private drawRoutes(): void {
    const g = this.routeGfx;
    g.clear();

    // Depot supply routes
    for (const d of DEPOTS) {
      const activeMode = this.sim.depotRoutes[d.id];
      const directPts = [d.pos, ...d.directWaypoints];
      const detourPts = [d.pos, ...d.detourWaypoints];

      // Inactive route faint
      g.lineStyle(2, 0x5c4a38, 0.25);
      this.drawDashedLine(g, activeMode === 'direct' ? detourPts : directPts, 8, 8);

      // Active route crisp
      const activeColor = activeMode === 'direct' ? 0xb85c24 : 0x2d6a4f;
      g.lineStyle(3.5, activeColor, 0.85);
      this.drawDashedLine(g, activeMode === 'direct' ? directPts : detourPts, 10, 7);
    }

    // Paris Sea Route line
    g.lineStyle(3, 0x2b4c7e, 0.72);
    this.drawDashedLine(g, [ENVOY_START_POS, ENVOY_END_POS], 11, 8);

    // Custom wagon detour routes + selection highlight
    for (const w of this.sim.wagons) {
      if (w.customDetour && w.waypointIndex < w.waypoints.length) {
        const remainingPts: Vec2[] = [{ x: w.x, y: w.y }, ...w.waypoints.slice(w.waypointIndex)];
        g.lineStyle(3, 0x1d4e89, 0.9);
        this.drawDashedLine(g, remainingPts, 7, 5);
      }
      if (this.sim.selectedWagonId === w.id) {
        const pulse = 26 + Math.sin(this.animTime * 7) * 3;
        g.lineStyle(3, 0xd4a843, 0.95);
        g.strokeCircle(w.x, w.y, pulse);
      }
    }
  }

  private drawPatrols(): void {
    const g = this.patrolRingGfx;
    g.clear();

    for (const p of this.sim.patrols) {
      // Translucent crimson danger zone
      const pulse = 0.16 + Math.sin(this.animTime * 3.2) * 0.04;
      g.fillStyle(0xb52a2b, pulse);
      g.fillCircle(p.x, p.y, p.detectRadius);
      g.lineStyle(2, 0x9e2a2b, 0.65);
      g.strokeCircle(p.x, p.y, p.detectRadius);

      const sp = this.patrolSprites.get(p.id);
      if (sp) {
        sp.setPosition(p.x, p.y);
        sp.setFlipX(Math.cos(p.angle) < 0);
      }
    }
  }

  private syncWagons(): void {
    const liveIds = new Set<number>();
    for (const w of this.sim.wagons) {
      liveIds.add(w.id);
      let sp = this.wagonSprites.get(w.id);
      if (!sp) {
        sp = this.add.image(w.x, w.y, 'wagon');
        sp.setScale(0.24).setDepth(24);
        sp.setInteractive({ useHandCursor: true });
        const wagonId = w.id;
        sp.on('pointerdown', () => {
          if (this.sim.screen !== 'playing' || this.sim.paused) return;
          const nextSel = this.sim.selectedWagonId === wagonId ? null : wagonId;
          this.sim.selectWagon(nextSel);
          this.audio.playSfx('ui_click', 0.5);
        });
        this.wagonSprites.set(w.id, sp);
      }
      sp.setPosition(w.x, w.y);
      sp.setRotation(w.angle);
    }

    for (const [id, sp] of this.wagonSprites.entries()) {
      if (!liveIds.has(id)) {
        sp.destroy();
        this.wagonSprites.delete(id);
      }
    }
  }

  private syncEnvoys(): void {
    const liveIds = new Set<number>();
    for (const e of this.sim.envoys) {
      liveIds.add(e.id);
      let sp = this.envoySprites.get(e.id);
      if (!sp) {
        sp = this.add.image(e.x, e.y, 'envoy_ship');
        sp.setScale(0.26).setDepth(25);
        this.envoySprites.set(e.id, sp);
      }
      sp.setPosition(e.x, e.y);
    }

    for (const [id, sp] of this.envoySprites.entries()) {
      if (!liveIds.has(id)) {
        sp.destroy();
        this.envoySprites.delete(id);
      }
    }
  }

  private drawCampfireAndSoldiers(dt: number): void {
    const fg = this.campfireGfx;
    fg.clear();

    // Warm glowing campfire aura in Valley Forge center
    const flicker = 1 + Math.sin(this.animTime * 11) * 0.14 + Math.cos(this.animTime * 17) * 0.08;
    fg.fillStyle(0xf59e2d, 0.24);
    fg.fillCircle(VALLEY_FORGE_POS.x, VALLEY_FORGE_POS.y, 26 * flicker);
    fg.fillStyle(0xffc966, 0.42);
    fg.fillCircle(VALLEY_FORGE_POS.x, VALLEY_FORGE_POS.y, 12 * flicker);

    // Continental soldiers marching in drill formation OR breaking into target-practice duels
    const sg = this.campSoldiersGfx;
    sg.clear();

    for (let i = 0; i < this.soldiers.length; i++) {
      const s = this.soldiers[i];
      if (this.sim.drillActive && !this.sim.disciplineBreakdown) {
        s.angle += s.speed * 1.4 * dt;
      } else if (this.sim.disciplineBreakdown) {
        s.angle += Math.sin(this.animTime * 4 + i) * 0.8 * dt;
      } else {
        s.angle += s.speed * 0.25 * dt;
      }

      const r = this.sim.disciplineBreakdown ? s.radius + 14 : s.radius;
      const sx = VALLEY_FORGE_POS.x + Math.cos(s.angle) * r;
      const sy = VALLEY_FORGE_POS.y + Math.sin(s.angle) * (r * 0.86);

      // Blue coat + buff trim dot
      sg.fillStyle(0x1d3557, 1);
      sg.fillCircle(sx, sy, 3.6);
      sg.fillStyle(0xf4e8d1, 1);
      sg.fillCircle(sx, sy - 1.5, 1.5);
    }

    // Active impromptu target-practice duels
    for (const duel of this.sim.duels) {
      // Two facing soldiers + musket smoke puff
      sg.fillStyle(0x1d3557, 1);
      sg.fillCircle(duel.x - 10, duel.y, 4);
      sg.fillCircle(duel.x + 10, duel.y, 4);
      if (duel.timer > 1.2) {
        sg.fillStyle(0xffe08a, 0.9);
        sg.fillCircle(duel.x, duel.y, 5);
      } else {
        sg.fillStyle(0xdcdcdc, 0.65 * (duel.timer / 1.2));
        sg.fillCircle(duel.x, duel.y - (1.2 - duel.timer) * 14, 7);
      }
    }
  }

  private drawDepotCooldowns(): void {
    for (const d of DEPOTS) {
      const g = this.depotCooldownBars.get(d.id);
      if (!g) continue;
      g.clear();
      const cd = this.sim.depotCooldowns[d.id];
      if (cd > 0) {
        const pct = cd / d.cooldownSec;
        const w = 66;
        const x = d.pos.x - w / 2;
        const y = d.pos.y + 66;
        g.fillStyle(0x261b14, 0.7);
        g.fillRect(x, y, w, 6);
        g.fillStyle(0xd4a843, 0.95);
        g.fillRect(x, y, w * (1 - pct), 6);
      }
    }
  }

  private drawSnow(dt: number): void {
    const g = this.snowGfx;
    g.clear();
    for (const f of this.snowflakes) {
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      if (f.x < 0) f.x += WORLD_WIDTH;
      if (f.y > WORLD_HEIGHT) {
        f.y -= WORLD_HEIGHT;
        f.x = Math.random() * WORLD_WIDTH;
      }
      g.fillStyle(0xffffff, f.alpha);
      g.fillCircle(f.x, f.y, f.r);
    }
  }
}

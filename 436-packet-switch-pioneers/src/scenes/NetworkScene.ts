import Phaser from 'phaser';
import { PROTOCOL_COLORS } from '../data/networkData';
import { NetworkSim, pointToSegmentDist } from '../sim/NetworkSim';
import type { SoundEngine } from '../audio/SoundEngine';
import type { HudController } from '../ui/HudController';
import type { NodeEntity } from '../types';

interface NodeVisual {
  sprite: Phaser.GameObjects.Image;
  label: Phaser.GameObjects.Text;
  protoTag: Phaser.GameObjects.Text;
  lastKind: string;
}

export class NetworkScene extends Phaser.Scene {
  private sim!: NetworkSim;
  private soundEngine!: SoundEngine;
  private hud!: HudController;

  private bgImage!: Phaser.GameObjects.Image;
  private linkGfx!: Phaser.GameObjects.Graphics;
  private packetGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;

  private nodeVisuals = new Map<string, NodeVisual>();
  private mapRect = { x: 0, y: 0, w: 1280, h: 640 };

  private draggingFromId: string | null = null;
  private pointerScreen = { x: 0, y: 0 };
  private hoveredNodeId: string | null = null;
  private hoveredLinkId: string | null = null;

  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'NetworkScene' });
  }

  public bindRuntime(sim: NetworkSim, soundEngine: SoundEngine, hud: HudController): void {
    this.sim = sim;
    this.soundEngine = soundEngine;
    this.hud = hud;
  }

  public preload(): void {
    this.load.image('continental_map', 'assets/backgrounds/continental_map.png');
    this.load.image('node_imp', 'assets/sprites/node_imp.png');
    this.load.image('node_hub', 'assets/sprites/node_hub.png');
    this.load.image('node_pc', 'assets/sprites/node_pc.png');
  }

  public create(): void {
    this.nodeVisuals.clear();
    this.draggingFromId = null;
    this.hoveredNodeId = null;
    this.hoveredLinkId = null;

    this.cameras.main.setBackgroundColor('#060a10');

    this.bgImage = this.add.image(0, 0, 'continental_map').setOrigin(0.5, 0.5).setDepth(0);
    this.linkGfx = this.add.graphics().setDepth(2);
    this.packetGfx = this.add.graphics().setDepth(5);
    this.fxGfx = this.add.graphics().setDepth(12);

    this.updateLayout(this.scale.width, this.scale.height);

    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.updateLayout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);

    this.bindPointerInput();

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
        this.resizeHandler = undefined;
      }
      this.nodeVisuals.clear();
    });
  }

  private updateLayout(viewW: number, viewH: number): void {
    if (!this.bgImage) return;
    // Frame the 2:1 continental_map nicely inside the viewport, leaving clean margins for top/bottom HUD
    const imgAspect = 2.0; // 2048x1024
    const topSafe = Math.min(72, viewH * 0.12);
    const bottomSafe = Math.min(76, viewH * 0.14);
    const availW = Math.max(320, viewW);
    const availH = Math.max(200, viewH - topSafe - bottomSafe);

    let drawW = availW;
    let drawH = drawW / imgAspect;
    if (drawH < availH) {
      // Fill height smoothly so there are no awkward black bars on wide screens
      drawH = Math.min(viewH, availH * 1.12);
      drawW = drawH * imgAspect;
    }
    if (drawW > viewW * 1.08) {
      drawW = viewW * 1.04;
      drawH = drawW / imgAspect;
    }

    const cx = viewW * 0.5;
    const cy = topSafe + availH * 0.5;

    this.bgImage.setPosition(cx, cy);
    this.bgImage.setDisplaySize(drawW, drawH);

    this.mapRect = {
      x: cx - drawW * 0.5,
      y: cy - drawH * 0.5,
      w: drawW,
      h: drawH,
    };
  }

  private mapToScreen(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.mapRect.x + nx * this.mapRect.w,
      y: this.mapRect.y + ny * this.mapRect.h,
    };
  }

  private screenToMap(sx: number, sy: number): { nx: number; ny: number } {
    return {
      nx: (sx - this.mapRect.x) / Math.max(1, this.mapRect.w),
      ny: (sy - this.mapRect.y) / Math.max(1, this.mapRect.h),
    };
  }

  private findNodeAtScreen(sx: number, sy: number): NodeEntity | null {
    const hitRadius = Math.max(26, Math.min(38, this.mapRect.w * 0.028));
    let best: NodeEntity | null = null;
    let bestDist = hitRadius;
    for (const node of this.sim.nodes) {
      const p = this.mapToScreen(node.nx, node.ny);
      const d = Math.hypot(sx - p.x, sy - p.y);
      if (d <= bestDist) {
        bestDist = d;
        best = node;
      }
    }
    return best;
  }

  private findLinkAtScreen(sx: number, sy: number): string | null {
    const hitDist = Math.max(14, Math.min(22, this.mapRect.w * 0.016));
    let bestId: string | null = null;
    let bestDist = hitDist;
    for (const link of this.sim.links) {
      const a = this.sim.findNode(link.fromId);
      const b = this.sim.findNode(link.toId);
      if (!a || !b) continue;
      const pa = this.mapToScreen(a.nx, a.ny);
      const pb = this.mapToScreen(b.nx, b.ny);
      const d = pointToSegmentDist(sx, sy, pa.x, pa.y, pb.x, pb.y);
      if (d <= bestDist) {
        bestDist = d;
        bestId = link.id;
      }
    }
    return bestId;
  }

  private bindPointerInput(): void {
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (!this.sim || this.sim.screen !== 'playing') return;
      this.soundEngine.unlockAndStartBgm();
      this.pointerScreen = { x: pointer.x, y: pointer.y };

      const node = this.findNodeAtScreen(pointer.x, pointer.y);
      const linkId = node ? null : this.findLinkAtScreen(pointer.x, pointer.y);

      if (this.sim.tool === 'wire') {
        if (node) {
          this.draggingFromId = node.id;
        } else if (linkId) {
          this.sim.handleLinkClick(linkId);
        }
      } else if (this.sim.tool === 'oscilloscope') {
        if (node) this.sim.handleNodeClick(node.id);
        else if (linkId) this.sim.handleLinkClick(linkId);
        else {
          this.sim.inspectSelection = { type: 'global', id: 'global' };
          this.sim.emitState();
        }
      } else if (this.sim.tool === 'punchcard') {
        const m = this.screenToMap(pointer.x, pointer.y);
        this.sim.triggerPunchCard(m.nx, m.ny);
      } else if (this.sim.tool === 'probe') {
        const m = this.screenToMap(pointer.x, pointer.y);
        this.sim.useCopperProbe(m.nx, m.ny);
      }
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.sim) return;
      this.pointerScreen = { x: pointer.x, y: pointer.y };
      const node = this.findNodeAtScreen(pointer.x, pointer.y);
      this.hoveredNodeId = node ? node.id : null;
      this.hoveredLinkId = node ? null : this.findLinkAtScreen(pointer.x, pointer.y);
    });

    this.input.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      if (!this.sim || this.sim.screen !== 'playing') {
        this.draggingFromId = null;
        return;
      }
      if (this.draggingFromId) {
        const fromId = this.draggingFromId;
        this.draggingFromId = null;
        const targetNode = this.findNodeAtScreen(pointer.x, pointer.y);
        if (targetNode && targetNode.id !== fromId) {
          this.sim.connectNodes(fromId, targetNode.id);
        } else {
          // Simple tap on the same node -> repair if overloaded or inspect
          this.sim.handleNodeClick(fromId);
        }
      }
    });
  }

  public update(_time: number, delta: number): void {
    if (!this.sim) return;
    const dt = Math.min(delta / 1000, 0.05);

    this.sim.step(dt);
    const snap = this.sim.getSnapshot();
    this.hud.update(snap, dt);
    this.soundEngine.updateCongestionDrone(snap.congestion, snap.screen === 'playing' && !snap.paused);

    this.syncNodeVisuals();
    this.renderLinks();
    this.renderPackets();
    this.renderEffects();
  }

  private syncNodeVisuals(): void {
    const activeIds = new Set(this.sim.nodes.map((n) => n.id));
    for (const [id, vis] of this.nodeVisuals.entries()) {
      if (!activeIds.has(id)) {
        vis.sprite.destroy();
        vis.label.destroy();
        vis.protoTag.destroy();
        this.nodeVisuals.delete(id);
      }
    }

    const baseScale = Math.max(0.14, Math.min(0.24, this.mapRect.w / 6200));

    for (const node of this.sim.nodes) {
      const pos = this.mapToScreen(node.nx, node.ny);
      const texKey = node.kind === 'hub' ? 'node_hub' : node.kind === 'pc' ? 'node_pc' : 'node_imp';
      let vis = this.nodeVisuals.get(node.id);

      if (!vis) {
        const sprite = this.add.image(pos.x, pos.y, texKey).setDepth(8);
        const label = this.add
          .text(pos.x, pos.y + 24, node.label, {
            fontFamily: '"Space Mono", monospace',
            fontSize: '11px',
            fontStyle: 'bold',
            color: '#e6f4fa',
            backgroundColor: 'rgba(6, 11, 18, 0.78)',
            padding: { x: 4, y: 1 },
          })
          .setOrigin(0.5, 0)
          .setDepth(10);

        const protoTag = this.add
          .text(pos.x, pos.y - 25, node.protocol, {
            fontFamily: '"Chakra Petch", sans-serif',
            fontSize: '9px',
            fontStyle: 'bold',
            color: '#22e6ff',
          })
          .setOrigin(0.5, 1)
          .setDepth(10);

        vis = { sprite, label, protoTag, lastKind: texKey };
        this.nodeVisuals.set(node.id, vis);
      }

      if (vis.lastKind !== texKey) {
        vis.sprite.setTexture(texKey);
        vis.lastKind = texKey;
      }

      const hoverBoost = this.hoveredNodeId === node.id || this.draggingFromId === node.id ? 1.16 : 1.0;
      const pop = 0.35 + 0.65 * node.spawnAnim;
      const kindScale = node.kind === 'hub' ? 1.15 : node.kind === 'pc' ? 0.88 : 1.0;
      vis.sprite.setPosition(pos.x, pos.y);
      vis.sprite.setScale(baseScale * kindScale * hoverBoost * pop);

      if (node.overloaded) {
        const flash = Math.sin(node.pulsePhase) > 0;
        vis.sprite.setTint(flash ? 0xff5630 : 0xffb020).setTintMode(Phaser.TintModes.MULTIPLY);
      } else {
        vis.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
      }

      const labelOffset = Math.max(20, 128 * baseScale * kindScale + 6);
      vis.label.setPosition(pos.x, pos.y + labelOffset);
      vis.protoTag.setPosition(pos.x, pos.y - labelOffset + 2);
      vis.protoTag.setText(node.protocol);

      const protoHex = PROTOCOL_COLORS[node.protocol] ?? 0x22e6ff;
      vis.protoTag.setColor(`#${protoHex.toString(16).padStart(6, '0')}`);
      vis.protoTag.setVisible(!this.sim.tcpIpAdopted || node.kind === 'hub');
    }
  }

  private renderLinks(): void {
    const g = this.linkGfx;
    g.clear();

    for (const link of this.sim.links) {
      const a = this.sim.findNode(link.fromId);
      const b = this.sim.findNode(link.toId);
      if (!a || !b) continue;

      const pa = this.mapToScreen(a.nx, a.ny);
      const pb = this.mapToScreen(b.nx, b.ny);
      const isHovered = this.hoveredLinkId === link.id;
      const isInspected =
        this.sim.inspectSelection.type === 'link' && this.sim.inspectSelection.id === link.id;

      if (link.cut || link.revealedBreak) {
        // Severed trunk: draw two broken halves + pulsing danger gap
        const mx = (pa.x + pb.x) * 0.5;
        const my = (pa.y + pb.y) * 0.5;
        const dx = pb.x - pa.x;
        const dy = pb.y - pa.y;
        const len = Math.max(1, Math.hypot(dx, dy));
        const gap = Math.min(18, len * 0.22);
        const ux = dx / len;
        const uy = dy / len;

        g.lineStyle(isHovered ? 4.5 : 3, 0xff5630, 0.85);
        g.beginPath();
        g.moveTo(pa.x, pa.y);
        g.lineTo(mx - ux * gap, my - uy * gap);
        g.moveTo(mx + ux * gap, my + uy * gap);
        g.lineTo(pb.x, pb.y);
        g.strokePath();

        // Flashing X marker at cut
        const r = 7;
        g.lineStyle(2.5, 0xffb020, 0.95);
        g.beginPath();
        g.moveTo(mx - r, my - r);
        g.lineTo(mx + r, my + r);
        g.moveTo(mx + r, my - r);
        g.lineTo(mx - r, my + r);
        g.strokePath();
        continue;
      }

      // Healthy / congested / boosted trunk colors
      let color = this.sim.tcpIpAdopted ? 0x38f2b8 : 0x22e6ff;
      if (link.patchBoostTimer > 0) color = 0xffe066;
      else if (link.load > 0.78) color = 0xff7b29;
      else if (link.priority === 'high') color = 0xffb020;
      else if (link.priority === 'avoid') color = 0x566c80;

      // Outer phosphor glow
      const glowW = (link.tier === 2 ? 10 : 6.5) + (isHovered || isInspected ? 3 : 0);
      g.lineStyle(glowW, color, isHovered || isInspected ? 0.34 : 0.16);
      g.beginPath();
      g.moveTo(pa.x, pa.y);
      g.lineTo(pb.x, pb.y);
      g.strokePath();

      // Core trace
      if (link.tier === 2) {
        // High-Capacity T1/Fiber double parallel trace
        const dx = pb.x - pa.x;
        const dy = pb.y - pa.y;
        const len = Math.max(1, Math.hypot(dx, dy));
        const nx = (-dy / len) * 2.4;
        const ny = (dx / len) * 2.4;

        g.lineStyle(2.2, color, 0.92);
        g.beginPath();
        g.moveTo(pa.x + nx, pa.y + ny);
        g.lineTo(pb.x + nx, pb.y + ny);
        g.moveTo(pa.x - nx, pa.y - ny);
        g.lineTo(pb.x - nx, pb.y - ny);
        g.strokePath();
      } else {
        g.lineStyle(isHovered ? 3.2 : 2.1, color, 0.88);
        g.beginPath();
        g.moveTo(pa.x, pa.y);
        g.lineTo(pb.x, pb.y);
        g.strokePath();
      }

      // Subtle copper-probe highlight
      if (link.probeHighlight > 0) {
        g.lineStyle(4, 0xffb020, Math.min(0.8, link.probeHighlight * 0.5));
        g.beginPath();
        g.moveTo(pa.x, pa.y);
        g.lineTo(pb.x, pb.y);
        g.strokePath();
      }
    }

    // Node status rings (overload, data storm, oscilloscope lock)
    for (const node of this.sim.nodes) {
      const p = this.mapToScreen(node.nx, node.ny);
      const isInspected =
        this.sim.inspectSelection.type === 'node' && this.sim.inspectSelection.id === node.id;

      if (node.overloaded) {
        const pulse = 22 + Math.sin(node.pulsePhase) * 5;
        g.lineStyle(3, 0xff5630, 0.9);
        g.strokeCircle(p.x, p.y, pulse);
      } else if (node.stormTimer > 0) {
        const pulse = 24 + Math.sin(node.pulsePhase * 2) * 6;
        g.lineStyle(2.2, 0xffb020, 0.78);
        g.strokeCircle(p.x, p.y, pulse);
      }

      if (isInspected) {
        g.lineStyle(2, 0x22e6ff, 0.9);
        g.strokeCircle(p.x, p.y, 28);
      }
    }

    // Active drag-to-wire preview line
    if (this.draggingFromId) {
      const fromNode = this.sim.findNode(this.draggingFromId);
      if (fromNode) {
        const pa = this.mapToScreen(fromNode.nx, fromNode.ny);
        const snapNode = this.hoveredNodeId && this.hoveredNodeId !== this.draggingFromId
          ? this.sim.findNode(this.hoveredNodeId)
          : null;
        const pb = snapNode ? this.mapToScreen(snapNode.nx, snapNode.ny) : this.pointerScreen;

        g.lineStyle(6, 0x22e6ff, 0.22);
        g.beginPath();
        g.moveTo(pa.x, pa.y);
        g.lineTo(pb.x, pb.y);
        g.strokePath();

        g.lineStyle(2.5, snapNode ? 0xffb020 : 0x22e6ff, 0.95);
        g.beginPath();
        g.moveTo(pa.x, pa.y);
        g.lineTo(pb.x, pb.y);
        g.strokePath();

        g.fillStyle(snapNode ? 0xffb020 : 0x22e6ff, 1);
        g.fillCircle(pb.x, pb.y, 5);
      }
    }
  }

  private renderPackets(): void {
    const g = this.packetGfx;
    g.clear();

    for (const pkt of this.sim.packets) {
      const a = this.sim.findNode(pkt.currentNodeId);
      const b = this.sim.findNode(pkt.nextNodeId);
      if (!a || !b) continue;

      const pa = this.mapToScreen(a.nx, a.ny);
      const pb = this.mapToScreen(b.nx, b.ny);
      const t = pkt.progress;
      const x = pa.x + (pb.x - pa.x) * t;
      const y = pa.y + (pb.y - pa.y) * t;

      const baseColor = PROTOCOL_COLORS[pkt.protocol] ?? 0x22e6ff;
      // Blend toward desaturated gray as packet stalls
      const color = pkt.grayFade > 0.05 ? blendColor(baseColor, 0x6f7c87, pkt.grayFade) : baseColor;
      const alpha = pkt.stalled ? 0.45 + 0.3 * Math.sin(pkt.stallTime * 3.5) : 0.96;

      // Trailing comet wake
      const tailT = Math.max(0, t - (pkt.stalled ? 0.02 : 0.09));
      const tx = pa.x + (pb.x - pa.x) * tailT;
      const ty = pa.y + (pb.y - pa.y) * tailT;

      g.lineStyle(3.2, color, alpha * 0.42);
      g.beginPath();
      g.moveTo(tx, ty);
      g.lineTo(x, y);
      g.strokePath();

      // Outer glow halo
      g.fillStyle(color, alpha * 0.32);
      g.fillCircle(x, y, pkt.stalled ? 6.5 : 8.0);

      // Crisp packet core
      g.fillStyle(pkt.grayFade > 0.6 ? 0x9aa6b2 : 0xffffff, alpha);
      g.fillCircle(x, y, 3.2);
      g.fillStyle(color, alpha);
      g.fillCircle(x, y, 2.2);
    }
  }

  private renderEffects(): void {
    const g = this.fxGfx;
    g.clear();

    for (const s of this.sim.sparks) {
      const p = this.mapToScreen(s.x, s.y);
      const progress = Math.min(1, s.age / s.maxAge);
      const inv = 1 - progress;

      if (s.kind === 'cut' || s.kind === 'overload') {
        // Sharp orange terminal spark flash + radiating arcs
        const r = 10 + progress * 46;
        g.fillStyle(0xff8c1a, inv * 0.48);
        g.fillCircle(p.x, p.y, 18 * inv);
        g.lineStyle(2.5, 0xffb020, inv * 0.95);
        for (let k = 0; k < 8; k++) {
          const ang = (k / 8) * Math.PI * 2 + progress * 0.6;
          g.beginPath();
          g.moveTo(p.x + Math.cos(ang) * (r * 0.35), p.y + Math.sin(ang) * (r * 0.35));
          g.lineTo(p.x + Math.cos(ang) * r, p.y + Math.sin(ang) * r);
          g.strokePath();
        }
      } else if (s.kind === 'probe') {
        // Copper continuity sonar ring
        const r = 12 + progress * (this.mapRect.w * 0.14);
        g.lineStyle(2.6, 0xffb020, inv * 0.9);
        g.strokeCircle(p.x, p.y, r);
        g.lineStyle(1.4, 0x22e6ff, inv * 0.65);
        g.strokeCircle(p.x, p.y, r * 0.65);
      } else if (s.kind === 'patch') {
        // Punch card quick-patch radial matrix sweep
        const r = 18 + progress * (this.mapRect.w * 0.26);
        g.lineStyle(3.5, 0xffb020, inv * 0.9);
        g.strokeCircle(p.x, p.y, r);
        g.fillStyle(0x22e6ff, inv * 0.14);
        g.fillCircle(p.x, p.y, r);
      } else if (s.kind === 'tcpip') {
        // Continental TCP/IP unification shockwave
        const r = 30 + progress * (this.mapRect.w * 0.65);
        g.lineStyle(5, 0x38f2b8, inv * 0.95);
        g.strokeCircle(p.x, p.y, r);
        g.lineStyle(3, 0xffb020, inv * 0.75);
        g.strokeCircle(p.x, p.y, r * 0.78);
      } else if (s.kind === 'repair') {
        const r = 8 + progress * 34;
        g.lineStyle(2.4, 0x38e896, inv * 0.9);
        g.strokeCircle(p.x, p.y, r);
      }
    }
  }
}

function blendColor(c1: number, c2: number, t: number): number {
  const r1 = (c1 >> 16) & 0xff;
  const g1 = (c1 >> 8) & 0xff;
  const b1 = c1 & 0xff;
  const r2 = (c2 >> 16) & 0xff;
  const g2 = (c2 >> 8) & 0xff;
  const b2 = c2 & 0xff;
  const r = Math.round(r1 + (r2 - r1) * t);
  const g = Math.round(g1 + (g2 - g1) * t);
  const b = Math.round(b1 + (b2 - b1) * t);
  return (r << 16) | (g << 8) | b;
}

import type { GameState, MapNodeId } from './types';

interface MapNodeDef {
  id: MapNodeId;
  label: string;
  u: number; // normalized [0..1] on war_room_map.png
  v: number;
  isHub?: boolean;
  isEurope?: boolean;
}

interface CableDef {
  from: MapNodeId;
  to: MapNodeId;
  arcLift: number; // negative bends upward across North Atlantic
  kind: 'atlantic' | 'domestic' | 'frontline';
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
}

const MAP_NODES: MapNodeDef[] = [
  { id: 'washington', label: 'Washington D.C.', u: 0.255, v: 0.562, isHub: true },
  { id: 'antietam', label: 'Antietam', u: 0.236, v: 0.532 },
  { id: 'fort_monroe', label: 'Fort Monroe', u: 0.262, v: 0.608 },
  { id: 'border_states', label: 'Border States', u: 0.178, v: 0.576 },
  { id: 'new_york', label: 'New York', u: 0.285, v: 0.502 },
  { id: 'charleston', label: 'Charleston', u: 0.234, v: 0.665 },
  { id: 'london', label: 'London', u: 0.806, v: 0.362, isEurope: true },
  { id: 'paris', label: 'Paris', u: 0.834, v: 0.442, isEurope: true },
];

const CABLES: CableDef[] = [
  { from: 'washington', to: 'london', arcLift: -0.17, kind: 'atlantic' },
  { from: 'washington', to: 'paris', arcLift: -0.09, kind: 'atlantic' },
  { from: 'washington', to: 'border_states', arcLift: -0.03, kind: 'domestic' },
  { from: 'washington', to: 'new_york', arcLift: -0.025, kind: 'domestic' },
  { from: 'washington', to: 'antietam', arcLift: -0.02, kind: 'frontline' },
  { from: 'washington', to: 'fort_monroe', arcLift: 0.02, kind: 'frontline' },
  { from: 'washington', to: 'charleston', arcLift: 0.04, kind: 'frontline' },
];

export class WarRoomMapRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private bgImg: HTMLImageElement;
  private bgLoaded = false;
  private telegraphImg: HTMLImageElement;
  private telegraphLoaded = false;

  private width = 1280;
  private height = 720;
  private dpr = 1;

  // Cover-fit map rect in CSS pixels
  private mapX = 0;
  private mapY = 0;
  private mapW = 1280;
  private mapH = 720;

  private particles: BurstParticle[] = [];
  private dust: DustMote[] = [];
  private hoveredNode: MapNodeId | null = null;
  private onNodeClick: (nodeId: MapNodeId) => void;

  constructor(canvas: HTMLCanvasElement, onNodeClick: (nodeId: MapNodeId) => void) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D canvas context unavailable');
    this.ctx = ctx;
    this.onNodeClick = onNodeClick;

    this.bgImg = new Image();
    this.bgImg.onload = () => {
      this.bgLoaded = true;
      this.computeMapRect();
    };
    this.bgImg.src = 'assets/backgrounds/war_room_map.png';

    this.telegraphImg = new Image();
    this.telegraphImg.onload = () => {
      this.telegraphLoaded = true;
    };
    this.telegraphImg.src = 'assets/sprites/brass_telegraph.png';

    for (let i = 0; i < 28; i++) {
      this.dust.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.008,
        vy: -0.004 - Math.random() * 0.006,
        r: 1 + Math.random() * 1.8,
        alpha: 0.14 + Math.random() * 0.24,
        phase: Math.random() * Math.PI * 2,
      });
    }

    this.resize();
    this.bindPointerEvents();
  }

  public resize(): void {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(1, window.innerWidth);
    this.height = Math.max(1, window.innerHeight);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.computeMapRect();
  }

  private computeMapRect(): void {
    const imgW = this.bgLoaded && this.bgImg.naturalWidth > 0 ? this.bgImg.naturalWidth : 2048;
    const imgH = this.bgLoaded && this.bgImg.naturalHeight > 0 ? this.bgImg.naturalHeight : 1024;
    const scale = Math.max(this.width / imgW, this.height / imgH);
    this.mapW = imgW * scale;
    this.mapH = imgH * scale;
    this.mapX = (this.width - this.mapW) * 0.5;
    this.mapY = (this.height - this.mapH) * 0.5;
  }

  private nodeToScreen(node: MapNodeDef): { x: number; y: number } {
    return {
      x: this.mapX + node.u * this.mapW,
      y: this.mapY + node.v * this.mapH,
    };
  }

  private getNodeById(id: MapNodeId): MapNodeDef {
    return MAP_NODES.find((n) => n.id === id) ?? MAP_NODES[0];
  }

  private bindPointerEvents(): void {
    this.canvas.addEventListener('pointermove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      this.hoveredNode = this.hitTestNode(px, py);
      this.canvas.style.cursor = this.hoveredNode ? 'pointer' : 'default';
    });

    this.canvas.addEventListener('pointerdown', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const hit = this.hitTestNode(px, py);
      if (hit) {
        this.onNodeClick(hit);
      }
    });
  }

  private hitTestNode(px: number, py: number): MapNodeId | null {
    const hitRadius = 26;
    for (const node of MAP_NODES) {
      const pos = this.nodeToScreen(node);
      const dx = px - pos.x;
      const dy = py - pos.y;
      if (dx * dx + dy * dy <= hitRadius * hitRadius) {
        return node.id;
      }
    }
    return null;
  }

  public spawnStampBurst(nodeId: MapNodeId, color = '#e8c37c'): void {
    const pos = this.nodeToScreen(this.getNodeById(nodeId));
    for (let i = 0; i < 20; i++) {
      const angle = (Math.PI * 2 * i) / 20 + Math.random() * 0.3;
      const speed = 35 + Math.random() * 90;
      this.particles.push({
        x: pos.x,
        y: pos.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.35,
        color,
        size: 2 + Math.random() * 2.8,
      });
    }
  }

  public update(dt: number): void {
    for (const m of this.dust) {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.y < -0.02) m.y = 1.02;
      if (m.x < -0.02) m.x = 1.02;
      if (m.x > 1.02) m.x = -0.02;
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.94;
      p.vy *= 0.94;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
      }
    }
  }

  public render(state: GameState): void {
    const ctx = this.ctx;
    const t = state.elapsed;

    // 1. Dark mahogany backdrop
    ctx.fillStyle = '#160f0c';
    ctx.fillRect(0, 0, this.width, this.height);

    // 2. War-room antique map background
    if (this.bgLoaded) {
      ctx.drawImage(this.bgImg, this.mapX, this.mapY, this.mapW, this.mapH);
    }

    // Subtle warm darkening wash so glowing cables and HUD pop cleanly
    const wash = ctx.createRadialGradient(
      this.width * 0.5,
      this.height * 0.48,
      this.width * 0.14,
      this.width * 0.5,
      this.height * 0.5,
      this.width * 0.72
    );
    wash.addColorStop(0, 'rgba(22, 15, 10, 0.18)');
    wash.addColorStop(0.7, 'rgba(18, 12, 9, 0.42)');
    wash.addColorStop(1, 'rgba(10, 7, 5, 0.72)');
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, this.width, this.height);

    // 3. Collect active dispatch origin nodes
    const activeOrigins = new Set<MapNodeId>(
      state.activeDispatches.map((d) => d.origin)
    );
    const inspectedDispatch = state.activeDispatches.find(
      (d) => d.id === state.inspectedDispatchId
    );
    const inspectedOrigin = inspectedDispatch?.origin ?? null;

    // 4. Draw glowing diplomatic cables
    for (let idx = 0; idx < CABLES.length; idx++) {
      const cable = CABLES[idx];
      const p0 = this.nodeToScreen(this.getNodeById(cable.from));
      const p2 = this.nodeToScreen(this.getNodeById(cable.to));
      const midX = (p0.x + p2.x) * 0.5;
      const midY = (p0.y + p2.y) * 0.5 + cable.arcLift * this.mapH;

      const isHighlighted =
        inspectedOrigin === cable.to ||
        activeOrigins.has(cable.to) ||
        (inspectedOrigin === 'washington' && cable.kind === 'atlantic');

      let strokeColor = '#e8b95c'; // warm telegraph gold
      if (cable.kind === 'atlantic') {
        if (state.meters.euroRisk >= 62) {
          strokeColor = '#ff5c5c'; // crimson danger
        } else if (state.emancipationIssued) {
          strokeColor = '#66e3a4'; // deterred emerald glow
        } else {
          strokeColor = '#57c5d8'; // Atlantic diplomatic cyan
        }
      } else if (cable.to === 'border_states' && state.meters.borderCoalition < 40) {
        strokeColor = '#ff6b57';
      } else if (cable.kind === 'frontline' && state.emancipationIssued) {
        strokeColor = '#74e6ad';
      }

      // Outer glow
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.quadraticCurveTo(midX, midY, p2.x, p2.y);
      ctx.strokeStyle = strokeColor;
      ctx.globalAlpha = isHighlighted ? 0.36 : 0.16;
      ctx.lineWidth = isHighlighted ? 9 : 5;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Core cable line
      ctx.globalAlpha = isHighlighted ? 0.92 : 0.55;
      ctx.lineWidth = isHighlighted ? 2.6 : 1.7;
      ctx.setLineDash(cable.kind === 'atlantic' ? [8, 5] : []);
      ctx.lineDashOffset = -t * (isHighlighted ? 28 : 14);
      ctx.stroke();
      ctx.setLineDash([]);

      // Traveling glowing telegraph signal pulses
      const pulseCount = cable.kind === 'atlantic' ? 3 : 2;
      for (let p = 0; p < pulseCount; p++) {
        const speed = cable.kind === 'atlantic' ? 0.22 : 0.38;
        const progress = (t * speed + idx * 0.19 + p / pulseCount) % 1;
        const pt = this.quadPoint(p0.x, p0.y, midX, midY, p2.x, p2.y, progress);

        const glowR = isHighlighted ? 7.5 : 5;
        const grad = ctx.createRadialGradient(pt.x, pt.y, 0.5, pt.x, pt.y, glowR);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.4, strokeColor);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.globalAlpha = isHighlighted ? 0.98 : 0.72;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, glowR, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 5. Draw city brass pins & labels
    for (const node of MAP_NODES) {
      const pos = this.nodeToScreen(node);
      const isActive = activeOrigins.has(node.id);
      const isHovered = this.hoveredNode === node.id;

      // Pulsing beacon ring for active dispatch origins
      if (isActive && state.screen === 'playing') {
        const pulse = (t * 1.4) % 1;
        const r = 8 + pulse * 18;
        ctx.save();
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = node.isEurope ? '#57c5d8' : '#f5c767';
        ctx.globalAlpha = (1 - pulse) * 0.85;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();
      }

      // Pin base
      const pinR = node.isHub ? 6.5 : isActive || isHovered ? 6 : 4.5;
      ctx.save();
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, pinR + 2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(16, 10, 7, 0.85)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, pinR, 0, Math.PI * 2);
      ctx.fillStyle = node.isHub
        ? '#f5cf7b'
        : isActive
          ? node.isEurope
            ? '#6ee2f5'
            : '#f5b942'
          : '#c99d56';
      ctx.fill();
      ctx.strokeStyle = '#24160d';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Label plate (show key hubs always, plus any active or hovered node)
      const showLabel =
        node.isHub ||
        node.isEurope ||
        node.id === 'border_states' ||
        isActive ||
        isHovered;

      if (showLabel && this.width >= 540) {
        ctx.font = '700 11px SpaceMono, monospace';
        const text = node.label.toUpperCase();
        const tw = ctx.measureText(text).width;
        const padX = 6;
        const boxW = tw + padX * 2;
        const boxH = 18;
        const offsetY =
          node.id === 'washington' || node.id === 'antietam' || node.id === 'new_york'
            ? -24
            : 12;
        const bx = Math.max(8, Math.min(this.width - boxW - 8, pos.x - boxW * 0.5));
        const by = pos.y + offsetY;

        ctx.fillStyle = isActive
          ? 'rgba(30, 20, 14, 0.92)'
          : 'rgba(20, 14, 10, 0.78)';
        ctx.strokeStyle = isActive ? '#e8c37c' : 'rgba(201, 157, 86, 0.45)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, by, boxW, boxH, 3);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isActive ? '#fff2d2' : '#dfd0b4';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, bx + boxW * 0.5, by + boxH * 0.5 + 0.5);
      }
      ctx.restore();
    }

    // 6. Subtle brass telegraph prop on lower-right mahogany border (desktop only)
    if (this.telegraphLoaded && this.width >= 960 && this.height >= 540) {
      const propSize = 96;
      ctx.save();
      ctx.globalAlpha = 0.82;
      ctx.shadowColor = 'rgba(0,0,0,0.65)';
      ctx.shadowBlur = 12;
      ctx.drawImage(
        this.telegraphImg,
        this.width - propSize - 18,
        this.height - propSize - 72,
        propSize,
        propSize
      );
      ctx.restore();
    }

    // 7. Ambient candlelit dust motes
    ctx.save();
    for (const m of this.dust) {
      const flicker = 0.65 + 0.35 * Math.sin(t * 1.8 + m.phase);
      ctx.fillStyle = `rgba(247, 224, 174, ${(m.alpha * flicker).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(m.x * this.width, m.y * this.height, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 8. Stamp burst particles
    ctx.save();
    for (const p of this.particles) {
      const a = Math.max(0, 1 - p.life / p.maxLife);
      ctx.globalAlpha = a;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private quadPoint(
    x0: number,
    y0: number,
    cx: number,
    cy: number,
    x2: number,
    y2: number,
    t: number
  ): { x: number; y: number } {
    const inv = 1 - t;
    return {
      x: inv * inv * x0 + 2 * inv * t * cx + t * t * x2,
      y: inv * inv * y0 + 2 * inv * t * cy + t * t * y2,
    };
  }
}

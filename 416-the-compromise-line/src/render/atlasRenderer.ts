import {
  COMPROMISE_LINE_X_END,
  COMPROMISE_LINE_X_START,
  COMPROMISE_LINE_Y,
  MAP_REGIONS,
  pointInPolygon,
} from '../data/mapRegions';
import type { MapRegionDef, RegionStatus, SimulationState } from '../types';

export const PALETTE = {
  parchment: '#F5EFE2',
  parchmentDeep: '#E8DEC8',
  water: '#EAE4D5',
  ink: '#1F242D',
  inkMuted: '#535A68',
  border: '#B8A88A',
  free: '#3B6E8C',
  freeLight: '#5889A6',
  freeDark: '#244A61',
  slave: '#9E3B3B',
  slaveLight: '#B85656',
  slaveDark: '#6B2222',
  popular: '#C88A36',
  popularLight: '#DDA252',
  popularDark: '#87591A',
  gold: '#B8923A',
  goldBright: '#D4AC4E',
  unorganized: '#D8CCB4',
  foreign: '#E2DAC9',
  ndem: '#697887',
};

interface MapRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export class AtlasRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private width = 640;
  private height = 480;
  private dpr = 1;
  private mapRect: MapRect = { x: 20, y: 170, w: 600, h: 290 };

  public elapsed = 0;
  public seatAnimT = 1;
  public prevFreeSeats = 22;
  public prevSlaveSeats = 22;
  public hoveredRegionId: string | null = null;
  public selectedRegionId: string | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Could not acquire 2D canvas context');
    this.ctx = context;
  }

  public resize(cssW: number, cssH: number): void {
    this.width = Math.max(240, Math.floor(cssW));
    this.height = Math.max(220, Math.floor(cssH));
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
  }

  public triggerSeatTransition(oldFree: number, oldSlave: number): void {
    this.prevFreeSeats = oldFree;
    this.prevSlaveSeats = oldSlave;
    this.seatAnimT = 0;
  }

  public step(dt: number): void {
    this.elapsed += dt;
    if (this.seatAnimT < 1) {
      this.seatAnimT = Math.min(1, this.seatAnimT + dt * 2.2);
    }
  }

  public hitTestRegion(clientX: number, clientY: number): MapRegionDef | null {
    const rect = this.canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const m = this.mapRect;
    if (x < m.x || x > m.x + m.w || y < m.y || y > m.y + m.h) return null;
    const nx = (x - m.x) / m.w;
    const ny = (y - m.y) / m.h;
    for (let i = MAP_REGIONS.length - 1; i >= 0; i--) {
      if (pointInPolygon(nx, ny, MAP_REGIONS[i].points)) {
        return MAP_REGIONS[i];
      }
    }
    return null;
  }

  public render(state: SimulationState, focusRegions: string[]): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    const w = this.width;
    const h = this.height;
    const compact = h < 380 || w < 460;

    // 1. Parchment background & subtle cartographic frame
    ctx.fillStyle = PALETTE.parchment;
    ctx.fillRect(0, 0, w, h);

    // Subtle radial vignette for parchment depth
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.2, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    grad.addColorStop(0, 'rgba(255, 252, 244, 0.35)');
    grad.addColorStop(1, 'rgba(184, 168, 138, 0.22)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const pad = compact ? 8 : 14;
    ctx.strokeStyle = PALETTE.border;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
    ctx.strokeStyle = 'rgba(184, 168, 138, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(pad + 4, pad + 4, w - (pad + 4) * 2, h - (pad + 4) * 2);

    // Compute layout bands: Senate semicircle (top) + Territorial Map (bottom)
    const senateH = Math.round(Math.min(Math.max(h * 0.32, compact ? 102 : 146), compact ? 132 : 196));
    const senateTop = pad + 6;
    const dividerY = senateTop + senateH;

    // Subtle brass divider rule
    ctx.beginPath();
    ctx.moveTo(pad + 14, dividerY);
    ctx.lineTo(w - pad - 14, dividerY);
    ctx.strokeStyle = 'rgba(184, 146, 58, 0.45)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // 2. Render Senate Seat Semicircle
    this.drawSenateChamber(ctx, pad + 10, senateTop, w - (pad + 10) * 2, senateH, state, compact);

    // 3. Compute Map Box preserving clean continental proportions (~1.68:1)
    const availX = pad + 10;
    const availY = dividerY + (compact ? 6 : 10);
    const availW = w - (pad + 10) * 2;
    const availH = h - availY - pad - 8;

    const targetAspect = 1.66;
    let mapW = availW;
    let mapH = mapW / targetAspect;
    if (mapH > availH) {
      mapH = availH;
      mapW = mapH * targetAspect;
    }
    const mapX = availX + (availW - mapW) * 0.5;
    const mapY = availY + (availH - mapH) * 0.5;
    this.mapRect = { x: mapX, y: mapY, w: mapW, h: mapH };

    this.drawMap(ctx, this.mapRect, state, focusRegions, compact);

    ctx.restore();
  }

  private drawSenateChamber(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    state: SimulationState,
    compact: boolean
  ): void {
    const cx = x + w * 0.5;
    const titleSize = compact ? 11 : 13;

    // Header title
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.font = `700 ${titleSize}px "Spectral", Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(`U.S. SENATE BALANCE (${state.year}) · 2 SEATS PER STATE`, cx, y + 2);

    const totalSeats = state.freeSeats + state.slaveSeats;
    const maxRadius = Math.min(w * 0.34, h - (compact ? 46 : 62));
    const baseY = y + h - (compact ? 26 : 34);

    // Subtle chamber arc guides
    ctx.save();
    ctx.strokeStyle = 'rgba(184, 168, 138, 0.35)';
    ctx.lineWidth = 1;
    for (let rFrac = 0.56; rFrac <= 1.01; rFrac += 0.22) {
      ctx.beginPath();
      ctx.arc(cx, baseY, maxRadius * rFrac, Math.PI, 0, false);
      ctx.stroke();
    }
    ctx.restore();

    // Distribute seats across 3 concentric semicircular rows
    const rowFracs = [0.56, 0.78, 1.0];
    const rowWeights = [0.26, 0.34, 0.40];
    const rowCounts = [
      Math.round(totalSeats * rowWeights[0]),
      Math.round(totalSeats * rowWeights[1]),
      0,
    ];
    rowCounts[2] = Math.max(0, totalSeats - rowCounts[0] - rowCounts[1]);

    // Build seat positions ordered left-to-right by angle (PI -> 0) so Free seats sit cleanly on left and Slave on right
    interface SeatPos {
      px: number;
      py: number;
      angle: number;
      row: number;
    }
    const seats: SeatPos[] = [];
    for (let r = 0; r < 3; r++) {
      const count = rowCounts[r];
      const radius = maxRadius * rowFracs[r];
      for (let i = 0; i < count; i++) {
        const t = count === 1 ? 0.5 : i / (count - 1);
        const angle = Math.PI - t * Math.PI; // PI (left) to 0 (right)
        seats.push({
          px: cx + Math.cos(angle) * radius,
          py: baseY - Math.sin(angle) * radius,
          angle,
          row: r,
        });
      }
    }
    seats.sort((a, b) => b.angle - a.angle);

    const seatRadius = Math.max(3.1, Math.min(compact ? 4.4 : 6.0, maxRadius * 0.056));
    const ease = 1 - Math.pow(1 - this.seatAnimT, 3);

    seats.forEach((s, idx) => {
      const isFree = idx < state.freeSeats;
      const isNew =
        (isFree && idx >= this.prevFreeSeats) ||
        (!isFree && idx >= state.freeSeats + this.prevSlaveSeats);
      const scale = isNew ? 0.35 + 0.65 * ease : 1;

      ctx.beginPath();
      ctx.arc(s.px, s.py, seatRadius * scale, 0, Math.PI * 2);
      ctx.fillStyle = isFree ? PALETTE.free : PALETTE.slave;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = isFree ? PALETTE.freeDark : PALETTE.slaveDark;
      ctx.stroke();

      if (isNew && this.seatAnimT < 1) {
        ctx.beginPath();
        ctx.arc(s.px, s.py, seatRadius * (1.2 + (1 - ease) * 1.1), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(184, 146, 58, ${(1 - ease) * 0.85})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    });

    // Central balance fulcrum / tilt beam at chamber podium
    const diff = state.freeSeats - state.slaveSeats;
    const tiltRad = Math.max(-0.24, Math.min(0.24, -diff * 0.035));
    const beamHalf = Math.min(34, maxRadius * 0.34);
    const pivotY = baseY - (compact ? 14 : 20);

    ctx.save();
    ctx.translate(cx, pivotY);
    // Fulcrum triangle
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-6, 10);
    ctx.lineTo(6, 10);
    ctx.closePath();
    ctx.fillStyle = PALETTE.gold;
    ctx.fill();

    // Tilted balance bar
    ctx.rotate(tiltRad);
    ctx.beginPath();
    ctx.moveTo(-beamHalf, 0);
    ctx.lineTo(beamHalf, 0);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();

    // End caps
    ctx.beginPath();
    ctx.arc(-beamHalf, 0, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.free;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(beamHalf, 0, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.slave;
    ctx.fill();
    ctx.restore();

    // Live numeric readout bar along bottom of Senate chamber
    const labelY = baseY + (compact ? 5 : 7);
    const statFont = compact ? 12 : 14;
    ctx.font = `700 ${statFont}px "Spectral", Georgia, serif`;
    ctx.textBaseline = 'top';

    ctx.fillStyle = PALETTE.freeDark;
    ctx.textAlign = 'right';
    ctx.fillText(`${state.freeSeats} FREE`, cx - (compact ? 52 : 68), labelY);

    ctx.fillStyle = PALETTE.slaveDark;
    ctx.textAlign = 'left';
    ctx.fillText(`${state.slaveSeats} SLAVE`, cx + (compact ? 52 : 68), labelY);

    const balanceText =
      diff === 0
        ? 'BALANCED'
        : diff > 0
        ? `FREE +${diff}`
        : `SLAVE +${Math.abs(diff)}`;

    ctx.fillStyle = diff === 0 ? PALETTE.gold : diff > 0 ? PALETTE.free : PALETTE.slave;
    ctx.textAlign = 'center';
    ctx.font = `700 ${compact ? 11 : 12}px "Spectral", Georgia, serif`;
    ctx.fillText(balanceText, cx, labelY + 1);
  }

  private drawMap(
    ctx: CanvasRenderingContext2D,
    m: MapRect,
    state: SimulationState,
    focusRegions: string[],
    compact: boolean
  ): void {
    // Subtle cartographic graticule (latitude / longitude lines)
    ctx.save();
    ctx.strokeStyle = 'rgba(184, 168, 138, 0.28)';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 5; i++) {
      const gx = m.x + (m.w * i) / 6;
      ctx.beginPath();
      ctx.moveTo(gx, m.y);
      ctx.lineTo(gx, m.y + m.h);
      ctx.stroke();
    }
    for (let j = 1; j <= 3; j++) {
      const gy = m.y + (m.h * j) / 4;
      ctx.beginPath();
      ctx.moveTo(m.x, gy);
      ctx.lineTo(m.x + m.w, gy);
      ctx.stroke();
    }
    ctx.restore();

    const pulse = 0.5 + 0.5 * Math.sin(this.elapsed * 3.4);

    // Draw each territorial polygon
    for (const region of MAP_REGIONS) {
      const status = state.regions[region.id] ?? region.initialStatus;
      const isFocus = state.screen === 'playing' && focusRegions.includes(region.id);
      const isHovered = this.hoveredRegionId === region.id || this.selectedRegionId === region.id;

      ctx.save();
      this.tracePolygon(ctx, region.points, m);
      ctx.fillStyle = this.getStatusFill(status, isHovered);
      ctx.fill();

      // Subtle diagonal hatch on Popular Sovereignty or Unorganized territories for instant visual clarity
      if (status === 'popular' || status === 'unorganized') {
        ctx.save();
        ctx.clip();
        ctx.strokeStyle =
          status === 'popular'
            ? 'rgba(135, 89, 26, 0.22)'
            : 'rgba(90, 82, 68, 0.16)';
        ctx.lineWidth = 1;
        const step = 8;
        for (let d = -m.h; d < m.w + m.h; d += step) {
          ctx.beginPath();
          ctx.moveTo(m.x + d, m.y);
          ctx.lineTo(m.x + d - m.h, m.y + m.h);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Crisp region border
      this.tracePolygon(ctx, region.points, m);
      ctx.strokeStyle = isHovered
        ? PALETTE.ink
        : isFocus
        ? `rgba(184, 146, 58, ${0.65 + pulse * 0.35})`
        : 'rgba(31, 36, 45, 0.52)';
      ctx.lineWidth = isHovered ? 2.2 : isFocus ? 2.1 : 1.1;
      ctx.stroke();
      ctx.restore();
    }

    // Dred Scott judicial ripple across western territories
    if (state.dredScottRipple) {
      const cx = m.x + m.w * 0.40;
      const cy = m.y + m.h * 0.44;
      for (let i = 0; i < 2; i++) {
        const phase = (this.elapsed * 0.45 + i * 0.5) % 1;
        const r = phase * m.w * 0.32;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(158, 59, 59, ${(1 - phase) * 0.45})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Draw the 36°30' Missouri Compromise Line
    this.drawCompromiseLine(ctx, m, state, compact);

    // Bleeding Kansas conflict sparks
    if (state.bleedingKansas) {
      const kx = m.x + m.w * 0.47;
      const ky = m.y + m.h * 0.47;
      const ringR = 7 + pulse * 8;
      ctx.save();
      ctx.beginPath();
      ctx.arc(kx, ky, ringR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(158, 59, 59, ${0.85 - pulse * 0.45})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = PALETTE.slaveDark;
      ctx.font = `700 ${compact ? 9 : 10}px "Spectral", Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText('⚡ BLEEDING KANSAS', kx, ky - 11);
      ctx.restore();
    }

    // Region labels (drawn above polygons and lines for crisp readability)
    for (const region of MAP_REGIONS) {
      const status = state.regions[region.id] ?? region.initialStatus;
      const lx = m.x + region.labelPos[0] * m.w;
      const ly = m.y + region.labelPos[1] * m.h;
      const fontSize = compact
        ? region.smallLabel ? 7.2 : 8.2
        : region.smallLabel ? 9.5 : 11;

      ctx.save();
      ctx.font = `700 ${fontSize}px "Spectral", Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const darkBg =
        status === 'free' ||
        status === 'slave' ||
        status === 'rep_1860' ||
        status === 'sdem_1860' ||
        status === 'ndem_1860';

      ctx.fillStyle = darkBg ? '#FAF6EC' : PALETTE.ink;
      if (darkBg) {
        ctx.shadowColor = 'rgba(20, 24, 30, 0.55)';
        ctx.shadowBlur = 2;
      }
      ctx.fillText(region.shortLabel, lx, ly);
      ctx.restore();
    }

    // Decorative Compass Rose (bottom-left Pacific corner)
    this.drawCompassRose(ctx, m.x + m.w * 0.075, m.y + m.h * 0.85, compact ? 13 : 18);

    // Map Legend (bottom-right / bottom-center)
    this.drawLegend(ctx, m, state, compact);

    // Hover / Tap Region Inspector Tooltip
    const activeId = this.hoveredRegionId ?? this.selectedRegionId;
    if (activeId) {
      const reg = MAP_REGIONS.find((r) => r.id === activeId);
      if (reg) {
        this.drawTooltip(ctx, m, reg, state.regions[reg.id] ?? reg.initialStatus);
      }
    }
  }

  private drawCompromiseLine(
    ctx: CanvasRenderingContext2D,
    m: MapRect,
    state: SimulationState,
    compact: boolean
  ): void {
    if (state.lineStatus === 'none') return;

    const y = m.y + COMPROMISE_LINE_Y * m.h;
    const xStart =
      state.lineStatus === 'extended'
        ? m.x + 0.05 * m.w
        : m.x + COMPROMISE_LINE_X_START * m.w;
    const xEnd = m.x + COMPROMISE_LINE_X_END * m.w;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(xStart, y);
    ctx.lineTo(xEnd, y);

    if (state.lineStatus === 'active' || state.lineStatus === 'extended') {
      ctx.strokeStyle = PALETTE.gold;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Subtle glow underlay
      ctx.strokeStyle = 'rgba(212, 172, 78, 0.35)';
      ctx.lineWidth = 7;
      ctx.stroke();
    } else if (state.lineStatus === 'repealed') {
      ctx.setLineDash([7, 6]);
      ctx.strokeStyle = PALETTE.slave;
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.setLineDash([]);

      // Small fracture slash marks
      for (let fx = xStart + 24; fx < xEnd - 16; fx += 38) {
        ctx.beginPath();
        ctx.moveTo(fx - 4, y - 5);
        ctx.lineTo(fx + 4, y + 5);
        ctx.strokeStyle = PALETTE.slaveDark;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    } else if (state.lineStatus === 'struck_down') {
      ctx.setLineDash([4, 7]);
      ctx.strokeStyle = 'rgba(158, 59, 59, 0.72)';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Crisp pill badge on the line
    const badgeText =
      state.lineStatus === 'active'
        ? "36°30' N · MISSOURI COMPROMISE LINE"
        : state.lineStatus === 'extended'
        ? "36°30' N · EXTENDED TO PACIFIC"
        : state.lineStatus === 'repealed'
        ? "36°30' REPEALED (1854)"
        : "36°30' STRUCK DOWN (DRED SCOTT)";

    ctx.font = `700 ${compact ? 8.5 : 10}px "Spectral", Georgia, serif`;
    const tw = ctx.measureText(badgeText).width;
    const bw = tw + 12;
    const bh = compact ? 15 : 17;
    const bx = Math.max(m.x + 6, xStart + (xEnd - xStart) * 0.42 - bw * 0.5);
    const by = y - bh * 0.5;

    ctx.fillStyle =
      state.lineStatus === 'active' || state.lineStatus === 'extended'
        ? '#FAF6EC'
        : '#FBEAE8';
    ctx.strokeStyle =
      state.lineStatus === 'active' || state.lineStatus === 'extended'
        ? PALETTE.gold
        : PALETTE.slave;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 3);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle =
      state.lineStatus === 'active' || state.lineStatus === 'extended'
        ? '#6E5316'
        : PALETTE.slaveDark;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeText, bx + bw * 0.5, by + bh * 0.5 + 0.5);
    ctx.restore();
  }

  private drawCompassRose(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number): void {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = 'rgba(83, 90, 104, 0.48)';
    ctx.fillStyle = 'rgba(184, 146, 58, 0.55)';
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
    ctx.stroke();

    // North-South & East-West needles
    const dirs = [
      [0, -r],
      [r * 0.8, 0],
      [0, r * 0.8],
      [-r * 0.8, 0],
    ];
    dirs.forEach(([dx, dy], i) => {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(dx, dy);
      ctx.strokeStyle = i === 0 ? PALETTE.ink : 'rgba(83, 90, 104, 0.5)';
      ctx.lineWidth = i === 0 ? 1.6 : 1;
      ctx.stroke();
    });

    ctx.fillStyle = PALETTE.inkMuted;
    ctx.font = '700 9px "Spectral", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText('N', 0, -r - 1);
    ctx.restore();
  }

  private drawLegend(
    ctx: CanvasRenderingContext2D,
    m: MapRect,
    state: SimulationState,
    compact: boolean
  ): void {
    const is1860 = Object.values(state.regions).some(
      (s) => s === 'rep_1860' || s === 'sdem_1860' || s === 'cu_1860'
    );

    const items = is1860
      ? [
          { color: PALETTE.free, label: 'Republican' },
          { color: PALETTE.slave, label: 'S. Democrat' },
          { color: PALETTE.popular, label: 'Const. Union' },
          { color: PALETTE.ndem, label: 'N. Democrat' },
        ]
      : [
          { color: PALETTE.free, label: 'Free State' },
          { color: PALETTE.slave, label: 'Slave State' },
          { color: PALETTE.popular, label: 'Pop. Sov. / Contested' },
          { color: PALETTE.unorganized, label: 'Territory' },
        ];

    const fontSize = compact ? 9 : 10.5;
    ctx.save();
    ctx.font = `700 ${fontSize}px "Spectral", Georgia, serif`;

    const sw = compact ? 8 : 10;
    const gap = compact ? 8 : 12;
    let totalW = 14;
    const widths = items.map((it) => {
      const w = sw + 5 + ctx.measureText(it.label).width;
      totalW += w + gap;
      return w;
    });
    totalW -= gap;

    const lx = m.x + Math.max(4, (m.w - totalW) * 0.5);
    const ly = m.y + m.h - (compact ? 17 : 20);
    const lh = compact ? 17 : 20;

    ctx.fillStyle = 'rgba(250, 246, 236, 0.92)';
    ctx.strokeStyle = PALETTE.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(lx, ly, totalW, lh, 4);
    ctx.fill();
    ctx.stroke();

    let curX = lx + 7;
    items.forEach((it, idx) => {
      ctx.fillStyle = it.color;
      ctx.fillRect(curX, ly + (lh - sw) * 0.5, sw, sw);
      ctx.strokeStyle = 'rgba(31, 36, 45, 0.45)';
      ctx.lineWidth = 0.8;
      ctx.strokeRect(curX, ly + (lh - sw) * 0.5, sw, sw);

      ctx.fillStyle = PALETTE.ink;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(it.label, curX + sw + 5, ly + lh * 0.5 + 0.5);
      curX += widths[idx] + gap;
    });
    ctx.restore();
  }

  private drawTooltip(
    ctx: CanvasRenderingContext2D,
    m: MapRect,
    region: MapRegionDef,
    status: RegionStatus
  ): void {
    const statusText = this.getStatusLabel(status);
    const title = `${region.name} — ${statusText}`;
    const note = region.defaultNote;

    ctx.save();
    ctx.font = '700 11px "Spectral", Georgia, serif';
    const w1 = ctx.measureText(title).width;
    ctx.font = '400 10.5px "Spectral", Georgia, serif';
    const w2 = ctx.measureText(note).width;

    const bw = Math.min(m.w - 16, Math.max(w1, w2) + 18);
    const bh = 38;
    const bx = Math.max(m.x + 8, Math.min(m.x + m.w - bw - 8, m.x + region.labelPos[0] * m.w - bw * 0.5));
    const by = Math.max(m.y + 6, m.y + 6);

    ctx.fillStyle = 'rgba(31, 36, 45, 0.94)';
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F5EFE2';
    ctx.font = '700 11px "Spectral", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(title, bx + 9, by + 6, bw - 18);

    ctx.fillStyle = '#D8CCB4';
    ctx.font = '400 10.5px "Spectral", Georgia, serif';
    ctx.fillText(note, bx + 9, by + 21, bw - 18);
    ctx.restore();
  }

  private tracePolygon(ctx: CanvasRenderingContext2D, pts: [number, number][], m: MapRect): void {
    ctx.beginPath();
    pts.forEach(([nx, ny], idx) => {
      const px = m.x + nx * m.w;
      const py = m.y + ny * m.h;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
  }

  private getStatusFill(status: RegionStatus, hovered: boolean): string {
    switch (status) {
      case 'free':
      case 'rep_1860':
        return hovered ? PALETTE.freeLight : PALETTE.free;
      case 'slave':
      case 'sdem_1860':
        return hovered ? PALETTE.slaveLight : PALETTE.slave;
      case 'popular':
      case 'cu_1860':
        return hovered ? PALETTE.popularLight : PALETTE.popular;
      case 'ndem_1860':
        return hovered ? '#7D8D9E' : PALETTE.ndem;
      case 'unorganized':
        return hovered ? '#E5DAC2' : PALETTE.unorganized;
      case 'foreign':
        return hovered ? '#EBE3D3' : PALETTE.foreign;
    }
  }

  private getStatusLabel(status: RegionStatus): string {
    switch (status) {
      case 'free': return 'Free State / Territory';
      case 'slave': return 'Slave State / Territory';
      case 'popular': return 'Popular Sovereignty / Contested';
      case 'unorganized': return 'Federal Territory';
      case 'foreign': return 'Outside U.S. Jurisdiction';
      case 'rep_1860': return '1860: Republican Bloc';
      case 'sdem_1860': return '1860: Southern Democrat Bloc';
      case 'cu_1860': return '1860: Constitutional Union';
      case 'ndem_1860': return '1860: Northern Democrat';
    }
  }
}

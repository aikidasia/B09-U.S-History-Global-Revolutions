import { EMBARGO_QUARTER, SECOND_SHOCK_QUARTER, TOTAL_QUARTERS } from './simulation';
import type { QuarterRecord } from './types';

interface GaugeDisplayState {
  gasLines: number;
  oilPrice: number;
  sprLevel: number;
}

export class DeskRenderer {
  private chartCanvas: HTMLCanvasElement;
  private chartCtx: CanvasRenderingContext2D;
  private gaugesCanvas: HTMLCanvasElement;
  private gaugesCtx: CanvasRenderingContext2D;

  private smooth: GaugeDisplayState = {
    gasLines: 0,
    oilPrice: 3.6,
    sprLevel: 80,
  };

  constructor(chartCanvas: HTMLCanvasElement, gaugesCanvas: HTMLCanvasElement) {
    this.chartCanvas = chartCanvas;
    const cCtx = chartCanvas.getContext('2d');
    if (!cCtx) throw new Error('Could not initialize chart 2D context');
    this.chartCtx = cCtx;

    this.gaugesCanvas = gaugesCanvas;
    const gCtx = gaugesCanvas.getContext('2d');
    if (!gCtx) throw new Error('Could not initialize gauges 2D context');
    this.gaugesCtx = gCtx;
  }

  public resize(): void {
    this.resizeCanvas(this.chartCanvas);
    this.resizeCanvas(this.gaugesCanvas);
  }

  private resizeCanvas(canvas: HTMLCanvasElement): void {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
  }

  public render(
    history: QuarterRecord[],
    dt: number,
    timeSec: number,
    isShockActive: boolean,
    sprActive: boolean
  ): void {
    const latest = history[history.length - 1];
    if (!latest) return;

    // Smoothly interpolate analog gauge needles
    const lerp = Math.min(1, dt * 7.5);
    this.smooth.gasLines += (latest.gasLines - this.smooth.gasLines) * lerp;
    this.smooth.oilPrice += (latest.oilPrice - this.smooth.oilPrice) * lerp;
    this.smooth.sprLevel += (latest.sprLevel - this.smooth.sprLevel) * lerp;

    this.drawMacroChart(history, timeSec);
    this.drawAnalogGauges(latest, timeSec, isShockActive, sprActive);
  }

  private drawMacroChart(history: QuarterRecord[], timeSec: number): void {
    const canvas = this.chartCanvas;
    const ctx = this.chartCtx;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    if (w < 40 || h < 40) return;

    ctx.save();
    ctx.scale(dpr, dpr);

    // Warm 1970s graph paper background
    ctx.fillStyle = '#f8f2e7';
    ctx.fillRect(0, 0, w, h);

    const padL = 38;
    const padR = 14;
    const padT = 22;
    const padB = 24;
    const plotW = Math.max(10, w - padL - padR);
    const plotH = Math.max(10, h - padT - padB);

    const maxY = 20; // 0% to 20%
    const xOf = (q: number) => padL + (q / (TOTAL_QUARTERS - 1)) * plotW;
    const yOf = (val: number) => padT + (1 - Math.min(maxY, Math.max(0, val)) / maxY) * plotH;

    // Shaded Shock Zones (1973 Q4 Embargo & 1979 Q2 Second Shock)
    const drawShockBand = (startQ: number, spanQ: number, label: string) => {
      const bx = xOf(startQ);
      const bw = Math.max(12, xOf(Math.min(TOTAL_QUARTERS - 1, startQ + spanQ)) - bx);
      ctx.fillStyle = 'rgba(201, 52, 43, 0.09)';
      ctx.fillRect(bx, padT, bw, plotH);

      ctx.strokeStyle = 'rgba(201, 52, 43, 0.45)';
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(bx, padT);
      ctx.lineTo(bx, padT + plotH);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#a62c24';
      ctx.font = '700 9.5px SpaceMono, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(label, bx + 3, padT + 10);
    };

    drawShockBand(EMBARGO_QUARTER, 3, '73 EMBARGO');
    drawShockBand(SECOND_SHOCK_QUARTER, 4, '79 SHOCK');

    // Horizontal grid lines (0, 5, 10, 15, 20%)
    ctx.font = '700 10px SpaceMono, monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let pct = 0; pct <= maxY; pct += 5) {
      const y = yOf(pct);
      ctx.strokeStyle = pct === 0 ? '#7d705e' : 'rgba(125, 112, 94, 0.25)';
      ctx.lineWidth = pct === 0 ? 1.4 : 1;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + plotW, y);
      ctx.stroke();

      ctx.fillStyle = '#5e5245';
      ctx.fillText(`${pct}%`, padL - 5, y);
    }

    // Vertical year ticks (1973..1982)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let yr = 1973; yr <= 1982; yr++) {
      const qIdx = (yr - 1973) * 4;
      const x = xOf(qIdx);
      ctx.strokeStyle = 'rgba(125, 112, 94, 0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, padT + plotH);
      ctx.stroke();

      // Show every year on wide screens, every 2 years on narrow screens
      if (w >= 460 || yr % 2 === 1) {
        ctx.fillStyle = '#5e5245';
        ctx.fillText(`'${String(yr).slice(2)}`, x + 4, padT + plotH + 6);
      }
    }

    // Plot area border
    ctx.strokeStyle = '#8b7e6b';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(padL, padT, plotW, plotH);

    // Subtle area fill under Inflation curve
    if (history.length > 1) {
      ctx.beginPath();
      history.forEach((pt, idx) => {
        const px = xOf(pt.quarterIndex);
        const py = yOf(pt.inflation);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      const lastPt = history[history.length - 1];
      ctx.lineTo(xOf(lastPt.quarterIndex), padT + plotH);
      ctx.lineTo(xOf(0), padT + plotH);
      ctx.closePath();
      ctx.fillStyle = 'rgba(217, 93, 36, 0.11)';
      ctx.fill();
    }

    // Draw Teal Unemployment Curve (#1F7A7A)
    this.drawSeries(ctx, history, xOf, (pt) => yOf(pt.unemployment), '#1f7a7a', 2.6);

    // Draw Burnt-Orange Inflation Curve (#D95D24)
    this.drawSeries(ctx, history, xOf, (pt) => yOf(pt.inflation), '#d95d24', 2.8);

    // Active quarter glowing dots
    const latest = history[history.length - 1];
    const lx = xOf(latest.quarterIndex);
    const pulse = 4.2 + Math.sin(timeSec * 5) * 0.9;

    const drawDot = (x: number, y: number, color: string) => {
      ctx.beginPath();
      ctx.arc(x, y, pulse, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = '#fff9f0';
      ctx.stroke();
    };
    drawDot(lx, yOf(latest.unemployment), '#1f7a7a');
    drawDot(lx, yOf(latest.inflation), '#d95d24');

    // Compact Top Legend
    ctx.font = '700 10px SpaceMono, monospace';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    ctx.fillStyle = '#d95d24';
    ctx.fillRect(padL + 4, 8, 12, 4);
    ctx.fillStyle = '#3b2a1e';
    ctx.fillText('INFLATION %', padL + 20, 10);

    const leg2X = padL + 112;
    ctx.fillStyle = '#1f7a7a';
    ctx.fillRect(leg2X, 8, 12, 4);
    ctx.fillStyle = '#3b2a1e';
    ctx.fillText('UNEMPLOYMENT %', leg2X + 16, 10);

    ctx.restore();
  }

  private drawSeries(
    ctx: CanvasRenderingContext2D,
    history: QuarterRecord[],
    xOf: (q: number) => number,
    yOf: (pt: QuarterRecord) => number,
    color: string,
    width: number
  ): void {
    if (history.length === 0) return;
    ctx.beginPath();
    history.forEach((pt, idx) => {
      const px = xOf(pt.quarterIndex);
      const py = yOf(pt);
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  private drawAnalogGauges(
    latest: QuarterRecord,
    timeSec: number,
    isShockActive: boolean,
    sprActive: boolean
  ): void {
    const canvas = this.gaugesCanvas;
    const ctx = this.gaugesCtx;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    if (w < 60 || h < 40) return;

    ctx.save();
    ctx.scale(dpr, dpr);

    // Brushed metal instrument face
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#ebe3d5');
    grad.addColorStop(1, '#d5cbb9');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const colW = w / 3;
    const tremor = isShockActive ? Math.sin(timeSec * 36) * 0.018 : 0;
    const dialCy = h * 0.64;
    const dialR = Math.min(colW * 0.38, h * 0.44);

    // 1. Gas Station Lines / Fuel Shortage Gauge (0-100%)
    this.drawSemiDial(ctx, {
      cx: colW * 0.5,
      cy: dialCy,
      radius: dialR,
      norm: Math.max(0, Math.min(1, this.smooth.gasLines / 100 + tremor)),
      title: 'GAS LINES',
      valueText: `${Math.round(this.smooth.gasLines)}%`,
      minLabel: '0%',
      maxLabel: '100%',
      accentColor: this.smooth.gasLines >= 60 ? '#c9342b' : '#d95d24',
      warnZoneStart: 0.6,
      subBarMode: 'cars',
      subBarRatio: this.smooth.gasLines / 100,
    });

    // 2. Crude Oil Price Dial ($0-$45/bbl)
    this.drawSemiDial(ctx, {
      cx: colW * 1.5,
      cy: dialCy,
      radius: dialR,
      norm: Math.max(0, Math.min(1, this.smooth.oilPrice / 45 + tremor)),
      title: 'OIL PRICE',
      valueText: `$${this.smooth.oilPrice.toFixed(1)}`,
      minLabel: '$0',
      maxLabel: '$45',
      accentColor: isShockActive ? '#c9342b' : '#d95d24',
      warnZoneStart: 0.55,
      subBarMode: 'unit',
      unitText: 'USD / BARREL',
    });

    // 3. Strategic Reserve Gauge (0-100%)
    this.drawSemiDial(ctx, {
      cx: colW * 2.5,
      cy: dialCy,
      radius: dialR,
      norm: Math.max(0, Math.min(1, this.smooth.sprLevel / 100)),
      title: 'OIL RESERVE',
      valueText: `${Math.round(this.smooth.sprLevel)}%`,
      minLabel: 'E',
      maxLabel: 'F',
      accentColor: sprActive ? '#e69d28' : '#1f7a7a',
      warnZoneStart: -1,
      lowWarnEnd: 0.25,
      subBarMode: 'unit',
      unitText: sprActive ? 'VALVE OPEN' : `DEMAND ${Math.round(latest.oilDemand * 100)}%`,
    });

    // Subtle vertical dividers between instruments
    ctx.strokeStyle = 'rgba(90, 78, 63, 0.28)';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(colW * i, 10);
      ctx.lineTo(colW * i, h - 10);
      ctx.stroke();
    }

    ctx.restore();
  }

  private drawSemiDial(
    ctx: CanvasRenderingContext2D,
    cfg: {
      cx: number;
      cy: number;
      radius: number;
      norm: number;
      title: string;
      valueText: string;
      minLabel: string;
      maxLabel: string;
      accentColor: string;
      warnZoneStart: number;
      lowWarnEnd?: number;
      subBarMode: 'cars' | 'unit';
      subBarRatio?: number;
      unitText?: string;
    }
  ): void {
    const r = Math.max(20, cfg.radius);
    const startAngle = Math.PI * 0.88;
    const endAngle = Math.PI * 2.12;
    const sweep = endAngle - startAngle;

    // Dial housing
    ctx.beginPath();
    ctx.arc(cfg.cx, cfg.cy, r, startAngle, endAngle);
    ctx.strokeStyle = '#4a3d31';
    ctx.lineWidth = Math.max(6, r * 0.19);
    ctx.lineCap = 'butt';
    ctx.stroke();

    // Inner track
    ctx.beginPath();
    ctx.arc(cfg.cx, cfg.cy, r, startAngle, endAngle);
    ctx.strokeStyle = '#f8f2e7';
    ctx.lineWidth = Math.max(4, r * 0.14);
    ctx.stroke();

    // Danger / warning zone arc
    if (cfg.warnZoneStart >= 0) {
      ctx.beginPath();
      ctx.arc(cfg.cx, cfg.cy, r, startAngle + sweep * cfg.warnZoneStart, endAngle);
      ctx.strokeStyle = 'rgba(201, 52, 43, 0.55)';
      ctx.lineWidth = Math.max(4, r * 0.14);
      ctx.stroke();
    }
    if (cfg.lowWarnEnd && cfg.lowWarnEnd > 0) {
      ctx.beginPath();
      ctx.arc(cfg.cx, cfg.cy, r, startAngle, startAngle + sweep * cfg.lowWarnEnd);
      ctx.strokeStyle = 'rgba(201, 52, 43, 0.55)';
      ctx.lineWidth = Math.max(4, r * 0.14);
      ctx.stroke();
    }

    // Active value arc
    ctx.beginPath();
    ctx.arc(cfg.cx, cfg.cy, r, startAngle, startAngle + sweep * cfg.norm);
    ctx.strokeStyle = cfg.accentColor;
    ctx.lineWidth = Math.max(3.5, r * 0.11);
    ctx.stroke();

    // Tick marks
    const tickCount = 8;
    for (let i = 0; i <= tickCount; i++) {
      const ang = startAngle + (sweep * i) / tickCount;
      const inner = r - Math.max(4, r * 0.15);
      const outer = r + Math.max(2, r * 0.05);
      ctx.beginPath();
      ctx.moveTo(cfg.cx + Math.cos(ang) * inner, cfg.cy + Math.sin(ang) * inner);
      ctx.lineTo(cfg.cx + Math.cos(ang) * outer, cfg.cy + Math.sin(ang) * outer);
      ctx.strokeStyle = '#3b2a1e';
      ctx.lineWidth = i % 2 === 0 ? 1.5 : 1;
      ctx.stroke();
    }

    // Needle
    const needleAng = startAngle + sweep * cfg.norm;
    const needleLen = r * 0.84;
    ctx.beginPath();
    ctx.moveTo(cfg.cx, cfg.cy);
    ctx.lineTo(cfg.cx + Math.cos(needleAng) * needleLen, cfg.cy + Math.sin(needleAng) * needleLen);
    ctx.strokeStyle = '#1f1813';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Pivot cap
    ctx.beginPath();
    ctx.arc(cfg.cx, cfg.cy, Math.max(4, r * 0.12), 0, Math.PI * 2);
    ctx.fillStyle = '#3b2a1e';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cfg.cx, cfg.cy, Math.max(2, r * 0.05), 0, Math.PI * 2);
    ctx.fillStyle = '#e8dec9';
    ctx.fill();

    // Title above dial
    ctx.fillStyle = '#3b2a1e';
    ctx.font = `700 ${Math.max(9.5, Math.min(12, r * 0.25))}px ChakraPetch, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(cfg.title, cfg.cx, cfg.cy - r - 5);

    // Min / Max tiny labels cleanly tucked under the arc ends
    ctx.font = `700 ${Math.max(8, Math.min(9.5, r * 0.19))}px SpaceMono, monospace`;
    ctx.fillStyle = '#5d5144';
    ctx.textBaseline = 'top';
    ctx.textAlign = 'center';
    ctx.fillText(cfg.minLabel, cfg.cx - r * 0.96, cfg.cy + r * 0.42);
    ctx.fillText(cfg.maxLabel, cfg.cx + r * 0.96, cfg.cy + r * 0.42);

    // Nixie readout box below pivot
    const boxW = Math.max(48, r * 1.15);
    const boxH = Math.max(17, r * 0.4);
    const bx = cfg.cx - boxW / 2;
    const by = cfg.cy + r * 0.24;
    ctx.fillStyle = '#171310';
    ctx.fillRect(bx, by, boxW, boxH);
    ctx.strokeStyle = '#5c4f41';
    ctx.lineWidth = 1;
    ctx.strokeRect(bx, by, boxW, boxH);

    ctx.fillStyle = cfg.accentColor === '#1f7a7a' ? '#49d4cf' : '#ff9842';
    ctx.font = `700 ${Math.max(11, Math.min(14, r * 0.3))}px SpaceMono, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(cfg.valueText, cfg.cx, by + boxH / 2 + 0.5);

    // Sub-bar: either mini car queue LEDs (for Gas Lines) or unit label
    const subY = by + boxH + 7;
    if (cfg.subBarMode === 'cars') {
      const dots = 8;
      const lit = Math.round((cfg.subBarRatio ?? 0) * dots);
      const dotW = Math.min(9, (boxW + 16) / dots - 2);
      const totalW = dots * (dotW + 2) - 2;
      const startX = cfg.cx - totalW / 2;
      for (let i = 0; i < dots; i++) {
        ctx.fillStyle = i < lit ? (i >= 5 ? '#d93829' : '#e68c28') : '#b5aa98';
        ctx.fillRect(startX + i * (dotW + 2), subY - 3, dotW, 6);
      }
    } else if (cfg.unitText) {
      ctx.fillStyle = '#52473b';
      ctx.font = `700 ${Math.max(8.5, Math.min(10, r * 0.2))}px SpaceMono, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.unitText, cfg.cx, subY);
    }
  }
}

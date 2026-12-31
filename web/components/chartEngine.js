/**
 * Interactive TradingView-style HTML5 Canvas Candlestick Chart Engine
 */
export function calcATR(candles, period = 14) {
  if (!candles || candles.length < 2) return 0;
  const trs = [];
  for (let i = 1; i < candles.length; i++) {
    const c = candles[i];
    const prevC = candles[i - 1].c;
    const tr = Math.max(
      c.h - c.l,
      Math.abs(c.h - prevC),
      Math.abs(c.l - prevC)
    );
    trs.push(tr);
  }
  const slice = trs.slice(-period);
  return slice.reduce((a, b) => a + b, 0) / slice.length;
}

export class PriceChart {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.options = {
      decimals: 4,
      pipSize: 0.0001,
      pairLabel: 'EUR/USD • H1',
      minSlots: 0,
      onCandleClick: null,
      onPriceClick: null,
      ...options
    };

    this.candles = [];
    this.zones = [];
    this.lines = [];
    this.markers = [];
    this.tradeBox = null;
    this.atrBand = null;
    this.hoverIdx = -1;
    this.hoverY = -1;
    this.selectedIndices = new Set();

    this._bindEvents();
  }

  setData({
    candles = [],
    zones = [],
    lines = [],
    markers = [],
    tradeBox = null,
    atrBand = null,
    decimals,
    pipSize,
    pairLabel,
    minSlots,
    selectedIndices = []
  }) {
    this.candles = candles;
    this.zones = zones;
    this.lines = lines;
    this.markers = markers;
    this.tradeBox = tradeBox;
    this.atrBand = atrBand;
    if (decimals !== undefined) this.options.decimals = decimals;
    if (pipSize !== undefined) this.options.pipSize = pipSize;
    if (pairLabel !== undefined) this.options.pairLabel = pairLabel;
    if (minSlots !== undefined) this.options.minSlots = minSlots;
    this.selectedIndices = new Set(selectedIndices);
    this.draw();
  }

  _bindEvents() {
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      this.hoverY = y;
      this.hoverIdx = this._xToIndex(x);
      this.draw();
    });

    this.canvas.addEventListener('mouseleave', () => {
      this.hoverIdx = -1;
      this.hoverY = -1;
      this.draw();
    });

    this.canvas.addEventListener('click', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (this.options.onPriceClick) {
        const { pad, plotH } = this._getLayout();
        if (y >= pad.top && y <= pad.top + plotH) {
          const { minP, maxP } = this._getPriceBounds();
          const price = maxP - ((y - pad.top) / plotH) * (maxP - minP || 1);
          this.options.onPriceClick(price);
        }
      }

      if (this.options.onCandleClick) {
        const idx = this._xToIndex(x);
        if (idx >= 0 && idx < this.candles.length) {
          this.options.onCandleClick(idx, this.candles[idx]);
        }
      }
    });

    if (typeof ResizeObserver !== 'undefined') {
      this._ro = new ResizeObserver(() => this.draw());
      this._ro.observe(this.canvas);
    }
  }

  destroy() {
    if (this._ro) this._ro.disconnect();
  }

  _getLayout() {
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(rect.width || 600, 320);
    const h = Math.max(rect.height || 360, 220);
    const pad = { top: 34, right: 78, bottom: 32, left: 16 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;
    return { w, h, pad, plotW, plotH };
  }

  _getPriceBounds() {
    let minP = Infinity;
    let maxP = -Infinity;
    for (const c of this.candles) {
      if (c.l < minP) minP = c.l;
      if (c.h > maxP) maxP = c.h;
    }
    for (const z of this.zones) {
      if (z.low < minP) minP = z.low;
      if (z.high > maxP) maxP = z.high;
    }
    for (const l of this.lines) {
      if (l.price < minP) minP = l.price;
      if (l.price > maxP) maxP = l.price;
    }
    if (this.tradeBox) {
      minP = Math.min(minP, this.tradeBox.sl, this.tradeBox.tp, this.tradeBox.entry);
      maxP = Math.max(maxP, this.tradeBox.sl, this.tradeBox.tp, this.tradeBox.entry);
    }
    if (this.atrBand) {
      minP = Math.min(minP, this.atrBand.low);
      maxP = Math.max(maxP, this.atrBand.high);
    }
    if (!isFinite(minP) || !isFinite(maxP)) {
      return { minP: 1.0, maxP: 1.1 };
    }
    const span = Math.max(maxP - minP, this.options.pipSize * 10);
    return {
      minP: minP - span * 0.12,
      maxP: maxP + span * 0.12
    };
  }

  _getSlotCount() {
    return Math.max(this.candles.length, this.options.minSlots || 0, 1);
  }

  _getXLayout(plotW, padLeft) {
    const n = Math.max(this.candles.length, 1);
    const slotCount = this._getSlotCount();
    const maxStep = 34;
    const step = Math.min(plotW / slotCount, maxStep);
    const totalW = step * n;
    const originX = this.options.minSlots > 0
      ? padLeft
      : padLeft + Math.max(0, (plotW - totalW) / 2);
    return { step, originX };
  }

  _xToIndex(x) {
    if (!this.candles.length) return -1;
    const { pad, plotW } = this._getLayout();
    const { step, originX } = this._getXLayout(plotW, pad.left);
    const idx = Math.floor((x - originX) / step);
    if (idx < 0 || idx >= this.candles.length) return -1;
    return idx;
  }

  draw() {
    const dpr = window.devicePixelRatio || 1;
    const { w, h, pad, plotW, plotH } = this._getLayout();
    if (this.canvas.width !== Math.round(w * dpr) || this.canvas.height !== Math.round(h * dpr)) {
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
    }

    const ctx = this.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Background
    ctx.fillStyle = '#131722';
    ctx.fillRect(0, 0, w, h);

    const { minP, maxP } = this._getPriceBounds();
    const pSpan = maxP - minP || 1;
    const toY = (p) => pad.top + ((maxP - p) / pSpan) * plotH;
    const yToPrice = (y) => maxP - ((y - pad.top) / plotH) * pSpan;

    // Grid & Price Axis
    const gridSteps = 5;
    ctx.font = '11px SFMono-Regular, Consolas, monospace';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= gridSteps; i++) {
      const p = minP + (pSpan * i) / gridSteps;
      const y = toY(p);
      ctx.strokeStyle = '#1e2433';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(pad.left + plotW, y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#787b86';
      ctx.textAlign = 'left';
      ctx.fillText(p.toFixed(this.options.decimals), pad.left + plotW + 8, y);
    }

    // Zones (Support / Resistance / Demand / Supply)
    for (const z of this.zones) {
      const yTop = toY(z.high);
      const yBot = toY(z.low);
      const zH = Math.max(yBot - yTop, 4);
      const color = z.color || '#2962ff';
      ctx.fillStyle = z.fill || 'rgba(41, 98, 255, 0.16)';
      ctx.fillRect(pad.left, yTop, plotW, zH);

      ctx.strokeStyle = color;
      ctx.lineWidth = 1.2;
      ctx.setLineDash(z.dashed === false ? [] : [5, 4]);
      ctx.strokeRect(pad.left, yTop, plotW, zH);
      ctx.setLineDash([]);

      if (z.label) {
        ctx.font = 'bold 10px -apple-system, sans-serif';
        const tw = ctx.measureText(z.label).width + 12;
        ctx.fillStyle = color;
        ctx.fillRect(pad.left + 8, yTop - 16, tw, 16);
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'left';
        ctx.fillText(z.label, pad.left + 14, yTop - 8);
      }
    }

    // ATR Buffer Band
    if (this.atrBand) {
      const y1 = toY(this.atrBand.high);
      const y2 = toY(this.atrBand.low);
      ctx.fillStyle = 'rgba(245, 158, 11, 0.13)';
      ctx.fillRect(pad.left, y1, plotW, Math.max(y2 - y1, 3));
      ctx.strokeStyle = '#f59e0b';
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(pad.left, y2);
      ctx.lineTo(pad.left + plotW, y2);
      ctx.stroke();
      ctx.setLineDash([]);
      if (this.atrBand.label) {
        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 10px -apple-system, sans-serif';
        ctx.fillText(this.atrBand.label, pad.left + 10, (y1 + y2) / 2);
      }
    }

    // Horizontal reference / Liquidity lines
    const { step, originX } = this._getXLayout(plotW, pad.left);
    for (const l of this.lines) {
      const y = toY(l.price);
      const startX = l.startIdx !== undefined
        ? originX + (l.startIdx + 0.5) * step
        : pad.left;
      const endX = l.endIdx !== undefined
        ? originX + (l.endIdx + 0.5) * step
        : pad.left + plotW;

      ctx.strokeStyle = l.color || '#f59e0b';
      ctx.lineWidth = l.width || 1.5;
      ctx.setLineDash(l.dashed ? [6, 4] : []);
      ctx.beginPath();
      ctx.moveTo(startX, y);
      ctx.lineTo(endX, y);
      ctx.stroke();
      ctx.setLineDash([]);

      if (l.label) {
        ctx.fillStyle = l.color || '#f59e0b';
        ctx.font = 'bold 10px -apple-system, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(l.label, endX - 4, y - 8);
      }
    }

    // Trade Box (Entry / SL / TP)
    if (this.tradeBox) {
      const tb = this.tradeBox;
      const yE = toY(tb.entry);
      const ySL = toY(tb.sl);
      const yTP = toY(tb.tp);
      const boxLeft = tb.startIdx !== undefined
        ? originX + (tb.startIdx + 0.5) * step
        : pad.left + plotW * 0.45;
      const boxW = pad.left + plotW - boxLeft;

      // Reward area
      ctx.fillStyle = 'rgba(8, 153, 129, 0.14)';
      ctx.fillRect(boxLeft, Math.min(yE, yTP), boxW, Math.abs(yTP - yE));

      // Risk area
      ctx.fillStyle = 'rgba(242, 54, 69, 0.14)';
      ctx.fillRect(boxLeft, Math.min(yE, ySL), boxW, Math.abs(ySL - yE));

      const drawTag = (y, text, color) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(boxLeft, y);
        ctx.lineTo(pad.left + plotW, y);
        ctx.stroke();

        ctx.fillStyle = color;
        ctx.fillRect(pad.left + plotW + 3, y - 9, 72, 18);
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(text, pad.left + plotW + 6, y);
      };

      drawTag(yE, `${tb.entry.toFixed(this.options.decimals)}`, '#2962ff');
      drawTag(yTP, `TP ${tb.tp.toFixed(this.options.decimals)}`, '#089981');
      drawTag(ySL, `SL ${tb.sl.toFixed(this.options.decimals)}`, '#f23645');
    }

    // Candles
    const n = this.candles.length;
    const bodyW = Math.max(Math.min(step * 0.72, 24), 5);

    for (let i = 0; i < n; i++) {
      const c = this.candles[i];
      const cx = originX + (i + 0.5) * step;
      const isBull = c.c >= c.o;
      const color = isBull ? '#089981' : '#f23645';

      const yH = toY(c.h);
      const yL = toY(c.l);
      const yO = toY(c.o);
      const yC = toY(c.c);

      // Selected highlight
      if (this.selectedIndices.has(i)) {
        ctx.fillStyle = 'rgba(41, 98, 255, 0.18)';
        ctx.fillRect(cx - step * 0.45, pad.top, step * 0.9, plotH);
      }

      // Wick
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx, yH);
      ctx.lineTo(cx, yL);
      ctx.stroke();

      // Body
      const topY = Math.min(yO, yC);
      const bodyH = Math.max(Math.abs(yC - yO), 2);
      ctx.fillStyle = color;
      ctx.fillRect(cx - bodyW / 2, topY, bodyW, bodyH);

      // Time ticks
      if (n <= 18 || i % Math.ceil(n / 10) === 0) {
        ctx.fillStyle = '#787b86';
        ctx.font = '10px -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(c.t || `${i + 1}`, cx, pad.top + plotH + 16);
      }
    }

    // Markers (SH, SL, BOS, CHoCH, Pinbar, Sweep)
    for (const m of this.markers) {
      if (m.idx < 0 || m.idx >= n) continue;
      const c = this.candles[m.idx];
      const cx = originX + (m.idx + 0.5) * step;
      const y = m.pos === 'top' ? toY(c.h) - 16 : toY(c.l) + 16;

      if (m.circle) {
        ctx.strokeStyle = m.color || '#f59e0b';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.arc(cx, m.pos === 'top' ? toY(c.h) : toY(c.l), 13, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.font = 'bold 10px -apple-system, sans-serif';
      const tw = ctx.measureText(m.text).width + 10;
      ctx.fillStyle = m.bg || 'rgba(30, 34, 45, 0.92)';
      ctx.strokeStyle = m.color || '#f59e0b';
      ctx.lineWidth = 1;
      ctx.fillRect(cx - tw / 2, y - 9, tw, 18);
      ctx.strokeRect(cx - tw / 2, y - 9, tw, 18);

      ctx.fillStyle = m.color || '#f59e0b';
      ctx.textAlign = 'center';
      ctx.fillText(m.text, cx, y);
    }

    // Crosshair & OHLC HUD
    if (this.hoverIdx >= 0 && this.hoverIdx < n) {
      const c = this.candles[this.hoverIdx];
      const cx = originX + (this.hoverIdx + 0.5) * step;

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, pad.top);
      ctx.lineTo(cx, pad.top + plotH);
      if (this.hoverY >= pad.top && this.hoverY <= pad.top + plotH) {
        ctx.moveTo(pad.left, this.hoverY);
        ctx.lineTo(pad.left + plotW, this.hoverY);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      if (this.hoverY >= pad.top && this.hoverY <= pad.top + plotH) {
        const hp = yToPrice(this.hoverY);
        ctx.fillStyle = '#363a45';
        ctx.fillRect(pad.left + plotW + 3, this.hoverY - 9, 72, 18);
        ctx.fillStyle = '#fff';
        ctx.font = '10px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(hp.toFixed(this.options.decimals), pad.left + plotW + 6, this.hoverY);
      }

      const d = this.options.decimals;
      const rangePips = Math.round((c.h - c.l) / this.options.pipSize);
      const hudText = `${this.options.pairLabel}  [${c.t || ''}]  O:${c.o.toFixed(d)}  H:${c.h.toFixed(d)}  L:${c.l.toFixed(d)}  C:${c.c.toFixed(d)}  (Biên độ: ${rangePips} pip)`;
      ctx.fillStyle = 'rgba(30, 34, 45, 0.9)';
      ctx.fillRect(pad.left, 6, Math.min(plotW, 680), 22);
      ctx.fillStyle = '#d1d4dc';
      ctx.font = '11px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(hudText, pad.left + 8, 17);
    } else {
      ctx.fillStyle = '#9598a1';
      ctx.font = 'bold 11px -apple-system, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`${this.options.pairLabel} — Rê chuột lên nến để đọc thông số OHLC`, pad.left + 4, 17);
    }
  }
}

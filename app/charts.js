// charts.js — hand-rolled SVG chart renderers for NusaData (no framework, no network).
// Each renderer takes a container element and a plain config object, draws an inline
// <svg> that scales with the page (viewBox), and wires its own interactivity:
// hover tooltips and clickable legend toggles.
import { fmtNum } from './format.js';

const NS = 'http://www.w3.org/2000/svg';

function el(name, attrs = {}, parent) {
  const node = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (parent) parent.appendChild(node);
  return node;
}

function tipLayer(container) {
  const tip = document.createElement('div');
  tip.className = 'chart-tip';
  container.querySelector('.chart-box').appendChild(tip);
  return {
    show(html, x, y) {
      tip.innerHTML = html;
      tip.style.display = 'block';
      const box = container.getBoundingClientRect();
      const tw = tip.offsetWidth;
      tip.style.left = Math.min(x - box.left + 12, box.width - tw - 8) + 'px';
      tip.style.top = (y - box.top - 10) + 'px';
    },
    hide() { tip.style.display = 'none'; },
  };
}

// lineChart(container, { series: [{name,color,points:[{x,y}]}], yLabel, unit })
// Interactivity: vertical hover guide with per-series tooltip; legend buttons
// toggle each series on/off.
export function lineChart(container, cfg) {
  const W = 640, H = 300, M = { l: 52, r: 14, t: 16, b: 34 };
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': cfg.title || 'Line chart' });
  const box = container.querySelector('.chart-box') || container;
  box.appendChild(svg);
  const all = cfg.series.flatMap(s => s.points);
  const xs = all.map(p => p.x), ys = all.map(p => p.y);
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  let y0 = Math.min(...ys), y1 = Math.max(...ys);
  const pad = (y1 - y0 || 1) * 0.08;
  y0 -= pad; y1 += pad;
  const px = x => M.l + (x - x0) / (x1 - x0 || 1) * (W - M.l - M.r);
  const py = y => H - M.b - (y - y0) / (y1 - y0 || 1) * (H - M.t - M.b);
  // gridlines + y ticks
  for (let i = 0; i <= 4; i++) {
    const v = y0 + (y1 - y0) * i / 4, y = py(v);
    el('line', { x1: M.l, x2: W - M.r, y1: y, y2: y, stroke: '#e2dccb', 'stroke-width': 1 }, svg);
    el('text', { x: M.l - 6, y: y + 4, 'text-anchor': 'end', 'font-size': 10, fill: '#6d7d7d' }, svg)
      .textContent = Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : v.toFixed(1);
  }
  // x ticks: ~6 evenly spaced years
  const step = Math.max(1, Math.round((x1 - x0) / 6));
  for (let x = x0; x <= x1; x += step) {
    el('text', { x: px(x), y: H - M.b + 16, 'text-anchor': 'middle', 'font-size': 10, fill: '#6d7d7d' }, svg)
      .textContent = x;
  }
  const active = new Map(cfg.series.map(s => [s.name, true]));
  const paths = new Map();
  function draw() {
    for (const p of paths.values()) p.remove();
    paths.clear();
    for (const s of cfg.series) {
      if (!active.get(s.name)) continue;
      const d = s.points.map((p, i) => (i ? 'L' : 'M') + px(p.x).toFixed(1) + ' ' + py(p.y).toFixed(1)).join(' ');
      paths.set(s.name, el('path', { d, fill: 'none', stroke: s.color, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, svg));
      for (const p of s.points) {
        el('circle', { cx: px(p.x), cy: py(p.y), r: 2.4, fill: s.color }, svg);
      }
    }
  }
  draw();
  // hover guide
  const guide = el('line', { y1: M.t, y2: H - M.b, stroke: '#b8860b', 'stroke-dasharray': '3 3', visibility: 'hidden' }, svg);
  const tip = tipLayer(container.parentElement || container);
  svg.addEventListener('mousemove', ev => {
    const r = svg.getBoundingClientRect();
    const dataX = x0 + (ev.clientX - r.left) / r.width * (W - M.l - M.r) / (W - M.l - M.r) * (x1 - x0);
    const cx = x0 + Math.min(Math.max((ev.clientX - r.left) / r.width * (W - M.l - M.r) + M.l * 0 , 0), 1) * 0; // noop guard
    const xq = Math.round(x0 + ((ev.clientX - r.left - M.l / r.width * M.l) / (r.width - M.l / r.width * M.l)) * (x1 - x0));
    const year = Math.min(x1, Math.max(x0, Math.round(xq)));
    guide.setAttribute('x1', px(year)); guide.setAttribute('x2', px(year));
    guide.setAttribute('visibility', 'visible');
    const rows = cfg.series.filter(s => active.get(s.name)).map(s => {
      const pt = s.points.reduce((a, b) => Math.abs(b.x - year) < Math.abs(a.x - year) ? b : a);
      return `<b style="color:${s.color}">${s.name}</b> ${pt.x}: ${fmtNum(pt.y)}${cfg.unit || ''}`;
    }).join('<br>');
    tip.show(rows || 'No series selected', ev.clientX, ev.clientY);
  });
  svg.addEventListener('mouseleave', () => { guide.setAttribute('visibility', 'hidden'); tip.hide(); });
  // legend
  const legend = container.querySelector('.legend');
  if (legend) {
    for (const s of cfg.series) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.innerHTML = `<span class="swatch" style="background:${s.color}"></span>${s.name}`;
      btn.setAttribute('aria-pressed', 'true');
      btn.addEventListener('click', () => {
        const on = !active.get(s.name);
        active.set(s.name, on);
        btn.classList.toggle('off', !on);
        btn.setAttribute('aria-pressed', String(on));
        draw();
      });
      legend.appendChild(btn);
    }
  }
}

// barChart(container, { data: [{label,value,source?}], color, unit })
// Horizontal bars, value printed at bar end.
export function barChart(container, cfg) {
  const W = 640, rowH = 30, M = { l: 150, r: 70, t: 8 };
  const H = M.t + cfg.data.length * rowH + 12;
  const max = Math.max(...cfg.data.map(d => d.value));
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': cfg.title || 'Bar chart' });
  (container.querySelector('.chart-box') || container).appendChild(svg);
  cfg.data.forEach((d, i) => {
    const y = M.t + i * rowH;
    const w = (d.value / max) * (W - M.l - M.r);
    el('rect', { x: M.l, y, width: w, height: rowH - 10, rx: 5, fill: d.color || cfg.color || '#0e7c7b' }, svg);
    const label = el('text', { x: M.l - 8, y: y + rowH / 2 - 3, 'text-anchor': 'end', 'font-size': 11, fill: '#14343b' }, svg);
    label.textContent = d.label;
    const val = el('text', { x: M.l + w + 6, y: y + rowH / 2 - 3, 'font-size': 11, fill: '#3d5a60', 'font-variant-numeric': 'tabular-nums' }, svg);
    val.textContent = fmtNum(d.value) + (cfg.unit || '');
    if (d.source) {
      const src = el('text', { x: M.l - 8, y: y + rowH / 2 + 8, 'text-anchor': 'end', 'font-size': 8, fill: '#9aa39f' }, svg);
      src.textContent = d.source;
    }
  });
}

// donutChart(container, { segments: [{label,value,color}], centerLabel })
// Interactivity: hovering a wedge highlights it and shows its share in a tooltip.
export function donutChart(container, cfg) {
  const S = 260, R = 92, r = 56, cx = S / 2, cy = S / 2;
  const total = cfg.segments.reduce((a, s) => a + s.value, 0);
  const svg = el('svg', { viewBox: `0 0 ${S} ${S}`, role: 'img', 'aria-label': cfg.title || 'Donut chart' });
  (container.querySelector('.chart-box') || container).appendChild(svg);
  const tip = tipLayer(container.parentElement || container);
  let angle = -Math.PI / 2;
  for (const s of cfg.segments) {
    const frac = s.value / total;
    const a2 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1o = cx + R * Math.cos(angle), y1o = cy + R * Math.sin(angle);
    const x2o = cx + R * Math.cos(a2), y2o = cy + R * Math.sin(a2);
    const x1i = cx + r * Math.cos(a2), y1i = cy + r * Math.sin(a2);
    const x2i = cx + r * Math.cos(angle), y2i = cy + r * Math.sin(angle);
    const d = `M ${x1o} ${y1o} A ${R} ${R} 0 ${large} 1 ${x2o} ${y2o} L ${x1i} ${y1i} A ${r} ${r} 0 ${large} 0 ${x2i} ${y2i} Z`;
    const wedge = el('path', { d, fill: s.color, stroke: '#fff', 'stroke-width': 1.5 }, svg);
    wedge.addEventListener('mousemove', ev => {
      wedge.setAttribute('opacity', '0.82');
      tip.show(`<b>${s.label}</b><br>${fmtNum(s.value)} · ${(frac * 100).toFixed(1)}%`, ev.clientX, ev.clientY);
    });
    wedge.addEventListener('mouseleave', () => { wedge.setAttribute('opacity', '1'); tip.hide(); });
    angle = a2;
  }
  const center = el('text', { x: cx, y: cy - 2, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#14343b' }, svg);
  center.textContent = cfg.centerLabel || fmtNum(total);
  const sub = el('text', { x: cx, y: cy + 16, 'text-anchor': 'middle', 'font-size': 9, fill: '#6d7d7d' }, svg);
  sub.textContent = cfg.centerSub || '';
}

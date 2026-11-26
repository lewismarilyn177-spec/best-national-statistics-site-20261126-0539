// Tiny SVG chart builders for Nusantara Data. No libraries; each returns a DOM node.

const NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, children = []) {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  for (const c of children) n.appendChild(c);
  return n;
}

function text(x, y, str, cls, anchor = 'middle') {
  const t = el('text', { x, y, class: cls || '', 'text-anchor': anchor });
  t.textContent = str;
  return t;
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const r = v / p;
  const step = r <= 1.2 ? 1.2 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10;
  return step * p;
}

const PALETTE = ['#e8a13c', '#4fa3a5', '#c9524f', '#7d8fc9', '#9bbf65', '#b06ab0'];

export function lineChart(host, series, opts = {}) {
  const W = opts.width || 640, H = opts.height || 260;
  const m = { l: 58, r: 12, t: opts.legend === false ? 14 : 30, b: opts.legend === false ? 30 : 34 };
  const xs = [...new Set(series.flatMap(s => s.points.map(p => p[0])))].sort((a, b) => a - b);
  const ys = series.flatMap(s => s.points.map(p => p[1]));
  let y0 = opts.zero ? Math.min(0, Math.min(...ys)) : Math.min(...ys);
  y0 = Math.min(y0, 0) * 1.05;
  const y1 = niceMax(Math.max(...ys) * 1.08);
  const px = x => m.l + ((x - xs[0]) / (xs[xs.length - 1] - xs[0] || 1)) * (W - m.l - m.r);
  const py = y => m.t + (1 - (y - y0) / (y1 - y0 || 1)) * (H - m.t - m.b);
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart', role: 'img' });
  for (const t of [0, 0.25, 0.5, 0.75, 1]) {
    const y = y0 + t * (y1 - y0);
    svg.appendChild(el('line', { x1: m.l, x2: W - m.r, y1: py(y), y2: py(y), class: 'grid' }));
    svg.appendChild(text(m.l - 6, py(y) + 4, fmtTick(y), 'tick', 'end'));
  }
  const ystep = Math.max(1, Math.round(xs.length / 7));
  xs.forEach((x, i) => {
    if (i % ystep === 0 || i === xs.length - 1) svg.appendChild(text(px(x), H - 8, x, 'tick'));
  });
  series.forEach((s, si) => {
    const d = s.points.map((p, i) => `${i ? 'L' : 'M'}${px(p[0]).toFixed(1)},${py(p[1]).toFixed(1)}`).join('');
    if (s.area) {
      const a = `${d}L${px(s.points.at(-1)[0])},${py(y0)}L${px(s.points[0][0])},${py(y0)}Z`;
      svg.appendChild(el('path', { d: a, fill: s.color || PALETTE[si % 6], opacity: 0.14 }));
    }
    svg.appendChild(el('path', { d, fill: 'none', stroke: s.color || PALETTE[si % 6], 'stroke-width': 2.2, 'stroke-linejoin': 'round' }));
    for (const p of s.points) svg.appendChild(el('circle', { cx: px(p[0]), cy: py(p[1]), r: 2.6, fill: s.color || PALETTE[si % 6] }));
  });
  if (opts.legend !== false) {
    const lg = el('g', { class: 'legend' });
    series.forEach((s, si) => {
      const yy = 8;
      const lx = 58 + si * (W - 68) / series.length;
      lg.appendChild(el('rect', { x: lx, y: yy - 6, width: 9, height: 9, rx: 2, fill: s.color || PALETTE[si % 6] }));
      const t = text(lx + 13, yy + 3, s.name, 'legend-text', 'start');
      lg.appendChild(t);
    });
    svg.appendChild(lg);
  }
  host.innerHTML = '';
  host.appendChild(svg);
  return svg;
}

export function barChart(host, rows, opts = {}) {
  const W = opts.width || 640, H = opts.height || 60 + rows.length * 30;
  const max = Math.max(...rows.map(r => r.value));
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart', role: 'img' });
  const lw = opts.labelWidth || 130;
  const bw = W - lw - 60;
  rows.forEach((r, i) => {
    const y = 12 + i * 30;
    svg.appendChild(el('rect', { x: lw, y, width: (r.value / max) * bw, height: 18, rx: 3, fill: r.color || PALETTE[i % 6] }));
    svg.appendChild(text(lw - 8, y + 13, r.label, 'tick', 'end'));
    svg.appendChild(text(lw + (r.value / max) * bw + 6, y + 13, fmtNum(r.value) + (opts.unit || ''), 'tick', 'start'));
  });
  host.innerHTML = '';
  host.appendChild(svg);
  return svg;
}

export function donutChart(host, slices, opts = {}) {
  const size = 200, r = 74, cx = size / 2, cy = size / 2;
  const total = slices.reduce((a, s) => a + s.value, 0);
  const svg = el('svg', { viewBox: `0 0 ${size} ${size}`, class: 'chart donut', role: 'img' });
  let a0 = -Math.PI / 2;
  slices.forEach((s, i) => {
    const frac = s.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0v = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1v = cy + r * Math.sin(a1);
    svg.appendChild(el('path', {
      d: `M${x0.toFixed(2)},${y0v.toFixed(2)} A${r},${r} 0 ${large} 1 ${x1.toFixed(2)},${y1v.toFixed(2)}`,
      fill: 'none', stroke: s.color || PALETTE[i % 6], 'stroke-width': 30, 'stroke-linecap': 'butt',
    }));
    a0 = a1;
  });
  svg.appendChild(text(cx, cy - 4, fmtNum(total, 1), 'donut-total'));
  svg.appendChild(text(cx, cy + 16, opts.center || '', 'donut-label'));
  host.innerHTML = '';
  host.appendChild(svg);
  return svg;
}

export function fmtNum(v, digits = 0) {
  if (Math.abs(v) >= 1000) {
    const units = [['b', 1e9], ['m', 1e6], ['k', 1e3]];
    for (const [u, f] of units) if (Math.abs(v) >= f) return (v / f).toFixed(v / f >= 100 ? 0 : 1) + u;
  }
  return v.toLocaleString('en-US', { maximumFractionDigits: digits });
}

function fmtTick(v) {
  if (Math.abs(v) >= 1e6) return fmtNum(v);
  if (Number.isInteger(v)) return v.toLocaleString('en-US');
  return v.toFixed(v < 1 ? 2 : 1);
}

export function dataTable(headers, rows) {
  const t = document.createElement('table');
  t.className = 'data-table';
  const hr = t.insertRow();
  headers.forEach(h => { const c = document.createElement('th'); c.textContent = h; hr.appendChild(c); });
  rows.forEach(r => {
    const tr = t.insertRow();
    r.forEach((cell, i) => {
      const c = tr.insertCell();
      if (i === 0) c.className = 'cell-key';
      c.textContent = typeof cell === 'number' ? fmtNum(cell, cell % 1 ? 2 : 0) : cell;
    });
  });
  return t;
}

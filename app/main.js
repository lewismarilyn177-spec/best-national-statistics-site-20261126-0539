// Nusantara Data — hash router and shared view helpers.
import { population, economy, livelihood, education, environment, provinces, sources } from './data.js';
import { fmtNum } from './charts.js';

const NAV = [
  { hash: '#/overview', label: 'Overview' },
  { hash: '#/population', label: 'Population' },
  { hash: '#/economy', label: 'Economy' },
  { hash: '#/livelihood', label: 'Livelihoods' },
  { hash: '#/education', label: 'Education' },
  { hash: '#/environment', label: 'Environment' },
  { hash: '#/regions', label: 'Provinces' },
  { hash: '#/sources', label: 'Sources & methods' },
];

export function renderNav() {
  const side = document.getElementById('side');
  side.innerHTML = '';
  for (const item of NAV) {
    const a = document.createElement('a');
    a.href = item.hash;
    a.textContent = item.label;
    a.dataset.hash = item.hash;
    side.appendChild(a);
  }
  const note = document.createElement('p');
  note.className = 'nav-note';
  note.textContent = 'Figures compiled from BPS, Bank Indonesia and line-ministry releases. Each chart cites its source and latest year.';
  side.appendChild(note);
}

export function setActiveNav(hash) {
  document.querySelectorAll('#side a').forEach(a => a.classList.toggle('active', a.dataset.hash === hash));
}

export function h(tag, attrs = {}, ...children) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') n.className = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  for (const c of children) n.append(c);
  return n;
}

export function page(title, lede) {
  const frag = document.createDocumentFragment();
  frag.append(h('h1', {}, title));
  if (lede) frag.append(h('p', { class: 'lede' }, lede));
  return frag;
}

// KPI card with latest value and change vs previous observation.
export function kpi(label, series, unit, digits = 0) {
  const ys = series.years || series.points.map(p => p[0]);
  const vs = series.values || series.points.map(p => p[1]);
  const last = vs.at(-1), prev = vs.at(-2);
  const delta = ((last - prev) / Math.abs(prev)) * 100;
  const cls = delta >= 0 ? 'up' : 'down';
  const arrow = delta >= 0 ? '▲' : '▼';
  return h('div', { class: 'kpi' },
    h('div', { class: 'k-label' }, label),
    h('div', { class: 'k-value' }, last.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })),
    h('div', { class: `k-delta ${cls}` }, `${arrow} ${Math.abs(delta).toFixed(1)}% vs ${ys.at(-2)} · ${ys.at(-1)}`),
    h('div', { class: 'src-note' }, `${unit} — ${series.source || ''}`),
  );
}

// Card with a chart plus its source line.
export function chartCard(title, unitText, mountChart, series) {
  const body = h('div', { class: 'chart-slot' });
  const card = h('section', { class: 'card' },
    h('div', { class: 'card-head' }, h('h3', {}, title), h('span', { class: 'unit' }, unitText)),
    body,
  );
  mountChart(body);
  if (series) body.append(h('p', { class: 'src-note' }, `Source: ${series.source} · updated ${series.updated}`));
  return card;
}

// A year-range slider control; onChange re-renders charts in scope.
export function yearRange(seriesList, onApply) {
  const allYears = [...new Set(seriesList.flatMap(s => s.years))].sort((a, b) => a - b);
  const lo = h('input', { type: 'range', min: allYears[0], max: allYears.at(-1), value: allYears[0], 'aria-label': 'Start year' });
  const loVal = h('span', { class: 'range-val' }, String(allYears[0]));
  lo.addEventListener('input', () => { loVal.textContent = lo.value; });
  const apply = h('button', { type: 'button' }, 'Apply');
  apply.addEventListener('click', () => onApply(Number(lo.value)));
  const wrap = h('div', { class: 'controls' },
    h('label', {}, 'From year'), lo, loVal, apply,
  );
  return wrap;
}

export function linesToPoints(obj, fromYear = null) {
  return obj.years
    .map((y, i) => [y, obj.values ? obj.values[i] : obj[obj.keys?.[i]]])
    .filter(([, v]) => v != null)
    .filter(([y]) => fromYear == null || y >= fromYear);
}

export const allSeries = { population, economy, livelihood, education, environment, provinces, sources };

// ---- Hash router: each section is a lazily imported view module. ----
const VIEWS = {
  '#/overview': () => import('./views/overview.js'),
  '#/population': () => import('./views/population.js'),
  '#/economy': () => import('./views/economy.js'),
  '#/livelihood': () => import('./views/livelihood.js'),
  '#/education': () => import('./views/education.js'),
  '#/environment': () => import('./views/environment.js'),
  '#/regions': () => import('./views/regions.js'),
  '#/sources': () => import('./views/sources.js'),
};

const viewEl = document.getElementById('view');

async function route() {
  const hash = location.hash || '#/overview';
  const load = VIEWS[hash];
  setActiveNav(hash);
  document.getElementById('side').classList.remove('open');
  document.getElementById('menu-btn').setAttribute('aria-expanded', 'false');
  if (!load) {
    viewEl.replaceChildren(page('Not found', 'That section does not exist. Use the navigation to return.'));
    return;
  }
  const mod = await load();
  viewEl.replaceChildren();
  viewEl.append(mod.render());
  viewEl.focus();
}

document.getElementById('menu-btn').addEventListener('click', () => {
  const side = document.getElementById('side');
  const open = side.classList.toggle('open');
  document.getElementById('menu-btn').setAttribute('aria-expanded', String(open));
});

renderNav();
window.addEventListener('hashchange', route);
route();

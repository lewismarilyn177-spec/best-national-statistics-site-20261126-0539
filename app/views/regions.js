// Provinces — the largest provinces, sortable by population or income.
import { provinces } from '../data.js';
import { barChart, dataTable } from '../charts.js';
import { page, h } from '../main.js';

export function render() {
  const frag = page('Provinces',
    'The ten largest provinces by population. Sort the table, or switch the bar chart between people and output per person.');

  const sel = h('select', { 'aria-label': 'Chart metric' },
    h('option', { value: 'pop' }, 'Population (millions)'),
    h('option', { value: 'gdp' }, 'GDP per capita (USD)'));
  const barBody = h('div', { class: 'chart-slot' });

  function draw(metric) {
    const rows = provinces.map(p => ({ label: p.name, value: metric === 'pop' ? p.pop_m : p.gdp_pc_usd }));
    barChart(barBody, rows, { unit: metric === 'pop' ? ' m' : ' USD', labelWidth: 110, height: 60 + rows.length * 30 });
  }
  sel.addEventListener('change', () => draw(sel.value));

  frag.append(h('section', { class: 'card' },
    h('div', { class: 'card-head' }, h('h3', {}, 'Largest provinces'), h('span', { class: 'unit' }, 'BPS 2024 estimates'), sel),
    barBody,
    h('p', { class: 'src-note' }, 'Source: BPS provincial estimates, 2024.'),
  ));

  const tableCard = h('section', { class: 'card' },
    h('div', { class: 'card-head' }, h('h3', {}, 'All listed provinces'), h('span', { class: 'unit' }, 'click a header to sort')));
  const table = dataTable(
    ['Province', 'Capital', 'Population (m)', 'GDP per capita (USD)'],
    provinces.map(p => [p.name, p.capital, p.pop_m, p.gdp_pc_usd]),
  );
  table.querySelectorAll('th').forEach((th, idx) => {
    th.style.cursor = 'pointer';
    th.title = 'Sort by this column';
    th.addEventListener('click', () => {
      const tb = table.tBodies[0];
      const rows = [...tb.rows];
      const asc = th.dataset.dir !== 'asc';
      th.dataset.dir = asc ? 'asc' : 'desc';
      rows.sort((a, b) => {
        const va = a.cells[idx].textContent, vb = b.cells[idx].textContent;
        const na = Number(va.replace(/,/g, '')), nb = Number(vb.replace(/,/g, ''));
        const cmp = !isNaN(na) && !isNaN(nb) ? na - nb : va.localeCompare(vb);
        return asc ? cmp : -cmp;
      });
      rows.forEach(r => tb.appendChild(r));
    });
  });
  tableCard.append(table, h('p', { class: 'src-note' }, 'Source: BPS provincial estimates, 2024.'));
  frag.append(tableCard);

  draw('pop');
  return frag;
}

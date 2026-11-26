// Economy — output, prices and trade, with a GDP-growth vs inflation toggle.
import { economy } from '../data.js';
import { lineChart, dataTable } from '../charts.js';
import { page, chartCard, yearRange, h, linesToPoints } from '../main.js';

export function render() {
  const frag = page('Economy',
    'National accounts and prices. Switch the annual-cycle chart between output growth and inflation; the from-year control redraws every panel.');

  const perCapBody = h('div', { class: 'chart-slot' });
  const cycleBody = h('div', { class: 'chart-slot' });
  const exportBody = h('div', { class: 'chart-slot' });
  let mode = 'growth';

  function draw(fromYear) {
    const f = o => linesToPoints(o).filter(([y]) => y >= fromYear);
    lineChart(perCapBody, [{ name: 'GDP per capita (USD)', points: f(economy.gdp_per_capita_usd) }], { zero: true });
    lineChart(cycleBody, [{
      name: mode === 'growth' ? 'GDP growth (%/yr)' : 'Inflation (%/yr)',
      area: true,
      points: f(mode === 'growth' ? economy.gdp_growth_pct : economy.inflation_pct),
    }], { zero: true });
    lineChart(exportBody, [{ name: 'Exports (billion USD)', points: f(economy.exports_usd_bn) }], { zero: true });
  }

  const modeBtn = h('button', { type: 'button' }, 'Show inflation');
  modeBtn.addEventListener('click', () => {
    mode = mode === 'growth' ? 'inflation' : 'growth';
    modeBtn.textContent = mode === 'growth' ? 'Show inflation' : 'Show GDP growth';
    draw(2014);
  });

  frag.append(
    chartCard('GDP per capita', economy.gdp_per_capita_usd.unit, () => {}, { source: economy.source, updated: economy.updated }),
    h('section', { class: 'card' },
      h('div', { class: 'card-head' },
        h('h3', {}, 'Annual cycle'), h('span', { class: 'unit' }, '% year on year'),
        modeBtn),
      cycleBody,
      h('p', { class: 'src-note' }, `Source: ${economy.source}. The toggle switches the series; the pandemic year 2020 stands out in both.`),
    ),
    chartCard('Merchandise exports', economy.exports_usd_bn.unit, () => {}, { source: economy.source, updated: economy.updated }),
  );
  // Place the prepared slots into their cards, then draw once.
  document.createElement('div');
  const cards = frag.querySelectorAll('.chart-slot');
  cards[0].replaceWith(perCapBody);
  cards[1].replaceWith(exportBody);
  draw(1990);

  const tableCard = h('section', { class: 'card' },
    h('div', { class: 'card-head' }, h('h3', {}, 'Last eleven years'), h('span', { class: 'unit' }, 'growth, prices, exports')));
  tableCard.append(dataTable(
    ['Year', 'GDP growth (%)', 'Inflation (%)', 'Exports (USD bn)'],
    economy.gdp_growth_pct.years.map((y, i) => [
      String(y),
      economy.gdp_growth_pct.values[i],
      economy.inflation_pct.values[i],
      economy.exports_usd_bn.years.includes(y) ? economy.exports_usd_bn.values[economy.exports_usd_bn.years.indexOf(y)] : '—',
    ]),
  ));
  tableCard.append(h('p', { class: 'src-note' }, `Source: ${economy.source}, updated ${economy.updated}.`));
  frag.append(tableCard);
  return frag;
}

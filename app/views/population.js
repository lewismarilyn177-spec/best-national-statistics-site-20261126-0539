// Population — totals, structure and movement, with a working from-year filter.
import { population } from '../data.js';
import { lineChart, dataTable } from '../charts.js';
import { page, chartCard, yearRange, h, linesToPoints } from '../main.js';

export function render() {
  const frag = page('Population',
    'How Indonesia grew, urbanised and aged. Every chart below re-draws when you set a start year — the control acts on the whole section.');
  let charts = [];

  function draw(fromYear) {
    charts.forEach(c => c.innerHTML = '');
    const filt = obj => linesToPoints(obj).filter(([y]) => y >= fromYear);
    lineChart(charts[0], [{ name: 'Total (thousand)', area: true, points: filt({ years: population.years, values: population.total }) }], { zero: true });
    lineChart(charts[1], [
      { name: 'Urban share (%)', points: filt({ years: population.years, values: population.urban_share }) },
      { name: 'Annual growth (%)', points: filt({ years: population.years, values: population.growth_pct }) },
    ]);
    lineChart(charts[2], [{ name: 'Median age (years)', points: filt({ years: population.years, values: population.median_age }) }], { zero: true });
  }

  frag.append(
    yearRange([{ years: population.years }], from => draw(from)),
    chartCard('Total population', population.unit, body => charts.push(body), { source: population.source, updated: population.updated }),
    chartCard('Urbanisation and annual growth', '% of residents / % per year', body => charts.push(body), { source: population.source, updated: population.updated }),
    chartCard('Median age', 'years', body => charts.push(body), { source: population.source, updated: population.updated }),
  );

  const tableWrap = h('section', { class: 'card' },
    h('div', { class: 'card-head' }, h('h3', {}, 'Recent observations'), h('span', { class: 'unit' }, 'census and projection years')),
  );
  tableWrap.append(dataTable(
    ['Year', 'Total (thousand)', 'Urban (%)', 'Growth (%/yr)', 'Median age'],
    population.years.slice(-8).map((y, i) => {
      const j = population.years.indexOf(y);
      return [String(y), population.total[j], population.urban_share[j], population.growth_pct[j], population.median_age[j]];
    }),
  ));
  tableWrap.append(h('p', { class: 'src-note' }, `Source: ${population.source}, updated ${population.updated}.`));
  frag.append(tableWrap);

  draw(1990);
  return frag;
}

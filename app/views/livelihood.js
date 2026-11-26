// Livelihoods — poverty, inequality, health and connectivity.
import { livelihood } from '../data.js';
import { lineChart, dataTable } from '../charts.js';
import { page, chartCard, yearRange, h, linesToPoints } from '../main.js';

export function render() {
  const frag = page('Livelihoods',
    'Living standards from the national socio-economic survey: poverty, inequality, health outcomes and connectivity.');
  let charts = [];
  function draw(fromYear) {
    const f = o => linesToPoints(o).filter(([y]) => y >= fromYear);
    lineChart(charts[0], [{ name: 'Poverty rate (%)', area: true, points: f(livelihood.poverty_rate_pct) }], { zero: true });
    lineChart(charts[1], [{ name: 'Gini ratio', points: f(livelihood.gini_ratio) }], { zero: true });
    lineChart(charts[2], [{ name: 'Life expectancy (years)', points: f(livelihood.life_expectancy) }], { zero: true });
    lineChart(charts[3], [{ name: 'Internet users (%)', points: f(livelihood.internet_users_pct) }], { zero: true });
  }

  frag.append(
    yearRange([{ years: livelihood.poverty_rate_pct.years }], from => draw(from)),
    chartCard('Poverty rate', livelihood.poverty_rate_pct.unit, body => charts.push(body), { source: livelihood.source, updated: livelihood.updated }),
    chartCard('Gini ratio (expenditure)', livelihood.gini_ratio.unit, body => charts.push(body), { source: livelihood.source, updated: livelihood.updated }),
    chartCard('Life expectancy at birth', livelihood.life_expectancy.unit, body => charts.push(body), { source: livelihood.source, updated: livelihood.updated }),
    chartCard('Internet use', livelihood.internet_users_pct.unit, body => charts.push(body), { source: livelihood.source, updated: livelihood.updated }),
  );
  draw(1990);
  return frag;
}

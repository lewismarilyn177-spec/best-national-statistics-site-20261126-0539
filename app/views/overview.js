// Overview — headline KPIs and a cross-section of national trends.
import { population, economy, livelihood, environment } from '../data.js';
import { lineChart, fmtNum } from '../charts.js';
import { page, kpi, chartCard, h, linesToPoints } from '../main.js';

export function render() {
  const frag = page('Indonesia at a glance',
    'Headline figures for the country, each traced to its statistical source. Explore Population, Economy, Livelihoods, Education, Environment and Provinces from the menu.');
  frag.append(
    h('div', { class: 'kpis' },
      kpi('Population (million)', { years: population.years, values: population.total.map(v => v / 1000), source: 'BPS, 2024' }, 'million people', 1),
      kpi('GDP per capita', economy.gdp_per_capita_usd, 'USD (2024)'),
      kpi('Poverty rate', livelihood.poverty_rate_pct, '% of population (2024)', 2),
      kpi('Electricity access', environment.electricity_access_pct, '% of households (2024)', 1),
    ),
  );

  frag.append(chartCard('Population, 1990–2024', 'thousand people', body => {
    lineChart(body, [{
      name: 'Total population',
      area: true,
      points: linesToPoints({ years: population.years, values: population.total }),
    }], { zero: true });
  }, { source: population.source, updated: population.updated }));

  frag.append(chartCard('Growth, prices and poverty since 2014', '% per year', body => {
    lineChart(body, [
      { name: 'GDP growth', points: linesToPoints(economy.gdp_growth_pct) },
      { name: 'Inflation', points: linesToPoints(economy.inflation_pct) },
      { name: 'Poverty rate', points: linesToPoints(livelihood.poverty_rate_pct) },
    ], { zero: true });
  }, { source: 'BPS; Bank Indonesia', updated: 2024 }));

  frag.append(h('section', { class: 'card' },
    h('div', { class: 'card-head' }, h('h3', {}, 'What moved most, 1990 → 2024'), h('span', { class: 'unit' }, 'selected indicators')),
    (() => {
      const rows = [
        ['Population', population.total[0], population.total.at(-1), 'thousand people'],
        ['GDP per capita', economy.gdp_per_capita_usd.values[0], economy.gdp_per_capita_usd.values.at(-1), 'USD'],
        ['Life expectancy', livelihood.life_expectancy.values[0], livelihood.life_expectancy.values.at(-1), 'years'],
        ['Urban share', population.urban_share[0], population.urban_share.at(-1), '%'],
        ['Internet users', livelihood.internet_users_pct.values[0], livelihood.internet_users_pct.values.at(-1), '%'],
      ].map(([label, a, b, unit]) => {
        const tr = document.createElement('tr');
        const mult = (b / a);
        tr.innerHTML = `<td class="cell-key">${label}</td><td>${fmtNum(a)}</td><td>${fmtNum(b)}</td><td>×${mult.toFixed(1)}</td><td>${unit}</td>`;
        return tr;
      });
      const t = document.createElement('table');
      t.className = 'data-table';
      t.innerHTML = '<tr><th>Indicator</th><th>1990</th><th>2024</th><th>Change</th><th>Unit</th></tr>';
      for (const r of rows) t.appendChild(r);
      return t;
    })(),
    h('p', { class: 'src-note' }, `Sources: ${population.source}; ${economy.source}; ${livelihood.source}`),
  ));
  return frag;
}

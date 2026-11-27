// pages/overview.js — the index dashboard: headline KPIs and one chart per topic.
import { renderKpis } from '../kpis.js';
import { lineChart, donutChart } from '../charts.js';
import * as pop from '../data/population.js';
import * as econ from '../data/economy.js';
import * as health from '../data/health.js';

renderKpis(document.querySelector('#kpi-section'), [
  pop.keyFigures[0], econ.keyFigures[0], econ.keyFigures[1],
  econ.keyFigures[2], health.keyFigures[0], econ.keyFigures[6],
]);

lineChart(document.querySelector('#pop-card'), {
  title: 'Population of Indonesia, 1971–2023',
  series: [{ name: 'Population', color: '#0e7c7b', points: pop.censusSeries.points }],
  unit: 'm',
});

lineChart(document.querySelector('#gdp-card'), {
  title: 'Real GDP growth, 2018–2024',
  series: [
    { name: 'GDP growth', color: '#0e7c7b', points: econ.gdpGrowth.points },
    { name: 'Inflation', color: '#e4572e', points: econ.inflation.points },
  ],
  unit: '%',
});

donutChart(document.querySelector('#age-card'), {
  title: 'Age structure, 2023',
  segments: pop.ageStructure.segments,
  centerLabel: '278.7m',
  centerSub: 'people, 2023',
});

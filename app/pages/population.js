// pages/population.js — the population topic page: history, age structure, provinces.
import { renderKpis, renderTable } from '../kpis.js';
import { lineChart, donutChart, barChart } from '../charts.js';
import * as pop from '../data/population.js';

renderKpis(document.querySelector('#kpi-section'), pop.keyFigures);

lineChart(document.querySelector('#history-chart'), {
  title: 'Population at each census, 1971–2023',
  series: [
    { name: 'Observed (censuses)', color: '#0e7c7b', points: pop.censusSeries.points },
    { name: 'Projected (BPS)', color: '#e4572e', points: pop.projections.points },
  ],
  unit: 'm',
});

donutChart(document.querySelector('#age-chart'), {
  title: 'Age structure, 2023',
  segments: pop.ageStructure.segments,
  centerLabel: '278.7m',
  centerSub: 'people, 2023',
});

barChart(document.querySelector('#provinces-chart'), {
  title: 'Largest provinces by population, 2023',
  data: pop.largestProvinces.data,
  unit: 'm',
});

renderTable(document.querySelector('#table-section'), {
  caption: pop.censusSeries.source + '.',
  headers: ['Census year', 'Population (millions)'],
  rows: pop.censusSeries.points.map(p => ({ cells: [p.x, p.y.toFixed(1)] })),
});

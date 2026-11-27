// pages/environment.js — the environment topic page: forests, energy, waste.
import { renderKpis, renderTable } from '../kpis.js';
import { lineChart, donutChart } from '../charts.js';
import * as env from '../data/environment.js';

renderKpis(document.querySelector('#kpi-section'), env.keyFigures);

lineChart(document.querySelector('#forest-chart'), {
  title: 'Primary forest loss, 2015–2022',
  series: [{ name: 'Forest loss', color: '#e4572e', points: env.forestLoss.points }],
  unit: ' Mha',
});

donutChart(document.querySelector('#energy-chart'), {
  title: 'Electricity generation by source, 2023',
  segments: env.energyMix.segments,
  centerLabel: '88 GW',
  centerSub: 'installed capacity',
});

renderTable(document.querySelector('#table-section'), {
  caption: env.wasteTable.caption,
  headers: ['Waste stream', 'Share of municipal waste'],
  rows: env.wasteTable.rows.map(r => ({ cells: [r.stream, r.share] })),
});

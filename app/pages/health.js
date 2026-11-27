// pages/health.js — the health topic page: outcomes, immunization, facilities.
import { renderKpis, renderTable } from '../kpis.js';
import { lineChart, donutChart, barChart } from '../charts.js';
import * as health from '../data/health.js';

renderKpis(document.querySelector('#kpi-section'), health.keyFigures);

lineChart(document.querySelector('#life-chart'), {
  title: 'Life expectancy at birth, 2000–2023',
  series: [{ name: 'Life expectancy', color: '#0e7c7b', points: health.lifeExpectancy.points }],
  unit: ' yrs',
});

barChart(document.querySelector('#immunization-chart'), {
  title: 'Childhood immunization coverage, 2022',
  data: health.immunization.data,
  unit: '%',
});

donutChart(document.querySelector('#spending-chart'), {
  title: 'Health spending by financing source, 2022',
  segments: health.healthFinancing.segments,
  centerLabel: '2.9%',
  centerSub: 'of GDP on health',
});

renderTable(document.querySelector('#table-section'), {
  caption: health.facilitiesTable.caption,
  headers: ['Facility / indicator', 'Figure', 'Note'],
  rows: health.facilitiesTable.rows.map(r => ({ cells: [r.item, r.value, r.note] })),
});

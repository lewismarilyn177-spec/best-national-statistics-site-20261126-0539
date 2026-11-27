// pages/education.js — the education topic page: schooling, enrollment, attainment.
import { renderKpis, renderTable } from '../kpis.js';
import { lineChart, barChart } from '../charts.js';
import * as edu from '../data/education.js';

renderKpis(document.querySelector('#kpi-section'), edu.keyFigures);

lineChart(document.querySelector('#schooling-chart'), {
  title: 'Mean years of schooling of adults, 2000–2023',
  series: [{ name: 'Mean years of schooling', color: '#0e7c7b', points: edu.meanSchooling.points }],
  unit: ' yrs',
});

barChart(document.querySelector('#enrollment-chart'), {
  title: 'Gross enrollment rate by education level, 2023',
  data: edu.enrollmentByLevel.data,
  unit: '%',
});

renderTable(document.querySelector('#table-section'), {
  caption: edu.attainmentTable.caption,
  headers: ['Highest level attained (population 15+)', 'Share'],
  rows: edu.attainmentTable.rows.map(r => ({ cells: [r.level, r.share] })),
});

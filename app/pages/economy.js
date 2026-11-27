// pages/economy.js — the economy topic page: growth, inflation, trade, macro table.
import { renderKpis, renderTable } from '../kpis.js';
import { lineChart, donutChart, barChart } from '../charts.js';
import * as econ from '../data/economy.js';

renderKpis(document.querySelector('#kpi-section'), econ.keyFigures);

lineChart(document.querySelector('#growth-chart'), {
  title: 'Real GDP growth and consumer inflation, 2018–2024',
  series: [
    { name: 'GDP growth', color: '#0e7c7b', points: econ.gdpGrowth.points },
    { name: 'Inflation', color: '#e4572e', points: econ.inflation.points },
  ],
  unit: '%',
});

donutChart(document.querySelector('#exports-chart'), {
  title: 'Merchandise exports by category, 2023',
  segments: econ.exportComposition.segments,
  centerLabel: 'US$258.8bn',
  centerSub: 'exports, 2023',
});

donutChart(document.querySelector('#labour-chart'), {
  title: 'Employment by sector, 2023',
  segments: econ.labourBySector.segments,
  centerLabel: '137m',
  centerSub: 'workers, 2023',
});

barChart(document.querySelector('#gdp-chart'), {
  title: 'GDP per capita, US$',
  data: [
    { label: '2020', value: 3890, source: 'World Bank' },
    { label: '2021', value: 4340, source: 'World Bank' },
    { label: '2022', value: 4780, source: 'World Bank' },
    { label: '2023', value: 4940, source: 'World Bank' },
  ],
});

renderTable(document.querySelector('#table-section'), {
  caption: econ.macroTable.caption,
  headers: ['Year', 'GDP growth', 'Inflation', 'Exports', 'Poverty rate'],
  rows: econ.macroTable.rows.map(r => ({ cells: [r.year, r.gdp, r.infl, r.exports, r.poverty] })),
});

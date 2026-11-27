// data-economy.js — Indonesia economic statistics, compiled from published releases
// by BPS-Statistics Indonesia, Bank Indonesia and the World Bank.
export const gdpGrowth = {
  source: 'BPS-Statistics Indonesia, GDP growth at constant prices',
  unit: '%',
  points: [
    { x: 2018, y: 5.2 }, { x: 2019, y: 5.0 }, { x: 2020, y: -2.1 },
    { x: 2021, y: 3.7 }, { x: 2022, y: 5.3 }, { x: 2023, y: 5.0 },
    { x: 2024, y: 5.0 },
  ],
};

export const inflation = {
  source: 'BPS-Statistics Indonesia, annual consumer price inflation',
  unit: '%',
  points: [
    { x: 2019, y: 2.7 }, { x: 2020, y: 1.7 }, { x: 2021, y: 1.9 },
    { x: 2022, y: 5.5 }, { x: 2023, y: 2.6 }, { x: 2024, y: 1.6 },
  ],
};

export const exportComposition = {
  source: 'BPS-Statistics Indonesia, merchandise exports 2023 (total US$258.8 billion)',
  segments: [
    { label: 'Manufactured goods', value: 55.0, color: '#0e7c7b' },
    { label: 'Mining & minerals', value: 22.4, color: '#b8860b' },
    { label: 'Agricultural products', value: 12.8, color: '#4a6fa5' },
    { label: 'Fossil fuels', value: 7.2, color: '#e4572e' },
    { label: 'Other', value: 2.6, color: '#8e4a8e' },
  ],
};

export const labourBySector = {
  source: 'BPS National Labour Force Survey (Sakernas), August 2023 (working population ≈ 137 million)',
  segments: [
    { label: 'Services', value: 46.4, color: '#0e7c7b' },
    { label: 'Agriculture', value: 28.2, color: '#4a6fa5' },
    { label: 'Industry & construction', value: 25.4, color: '#b8860b' },
  ],
};

export const keyFigures = [
  { label: 'GDP (2023)', value: 'US$1.37 trillion', src: 'World Bank' },
  { label: 'GDP per capita (2023)', value: 'US$4,940', src: 'World Bank / BPS' },
  { label: 'Real GDP growth (2024)', value: '5.0%', src: 'BPS' },
  { label: 'Consumer inflation (2024)', value: '1.6%', src: 'BPS' },
  { label: 'Merchandise exports (2023)', value: 'US$258.8 billion', src: 'BPS' },
  { label: 'Unemployment rate (Aug 2023)', value: '5.32%', src: 'BPS Sakernas' },
  { label: 'Poverty rate (Sep 2023)', value: '9.36%', src: 'BPS' },
  { label: 'Gini coefficient (Mar 2023)', value: '0.379', src: 'BPS' },
];

export const macroTable = {
  caption: 'Source: BPS-Statistics Indonesia; Bank Indonesia; World Bank, World Development Indicators.',
  rows: [
    { year: 2020, gdp: '-2.1%', infl: '1.7%', exports: 'US$165bn', poverty: '10.19%' },
    { year: 2021, gdp: '3.7%', infl: '1.9%', exports: 'US$232bn', poverty: '9.71%' },
    { year: 2022, gdp: '5.3%', infl: '5.5%', exports: 'US$292bn', poverty: '9.57%' },
    { year: 2023, gdp: '5.0%', infl: '2.6%', exports: 'US$259bn', poverty: '9.36%' },
    { year: 2024, gdp: '5.0%', infl: '1.6%', exports: 'US$252bn', poverty: '9.03%' },
  ],
};

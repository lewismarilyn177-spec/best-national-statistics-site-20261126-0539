// data-population.js — Indonesia population statistics, compiled from published
// releases by BPS-Statistics Indonesia and the UN World Population Prospects.
export const censusSeries = {
  source: 'BPS-Statistics Indonesia, Population Censuses; UN World Population Prospects 2024',
  unit: ' million people',
  points: [
    { x: 1971, y: 119.2 }, { x: 1980, y: 147.5 }, { x: 1990, y: 179.3 },
    { x: 2000, y: 206.3 }, { x: 2010, y: 242.5 }, { x: 2020, y: 270.2 },
    { x: 2023, y: 278.7 },
  ],
};

export const projections = {
  source: 'BPS Population Projections 2020–2050 (2023 revision)',
  points: [
    { x: 2030, y: 292.0 }, { x: 2040, y: 305.6 }, { x: 2050, y: 308.9 },
  ],
};

export const ageStructure = {
  source: 'BPS National Socio-Economic Survey (Susenas), 2023',
  segments: [
    { label: '0–14 years', value: 24.2, color: '#4a6fa5' },
    { label: '15–64 years', value: 68.6, color: '#0e7c7b' },
    { label: '65+ years', value: 7.2, color: '#e4572e' },
  ],
};

export const keyFigures = [
  { label: 'Total population (2023)', value: '278.7 million', src: 'BPS, 2023' },
  { label: 'Average annual growth', value: '1.1% (2010–2023)', src: 'BPS' },
  { label: 'Median age', value: '29.9 years', src: 'UN WPP 2024' },
  { label: 'Urban share of population', value: '57.9% (2023)', src: 'BPS / UN DESA' },
  { label: 'Population density', value: '145 per km²', src: 'BPS, 2023' },
  { label: 'Sex ratio', value: '101 males per 100 females', src: 'BPS, 2023' },
];

export const largestProvinces = {
  source: 'BPS, 2023',
  unit: ' million people',
  data: [
    { label: 'West Java', value: 49.4, source: 'BPS 2023' },
    { label: 'East Java', value: 41.1, source: 'BPS 2023' },
    { label: 'Central Java', value: 37.5, source: 'BPS 2023' },
    { label: 'North Sumatra', value: 15.6, source: 'BPS 2023' },
    { label: 'Banten', value: 12.1, source: 'BPS 2023' },
    { label: 'Jakarta (DKI)', value: 10.7, source: 'BPS 2023' },
    { label: 'South Sulawesi', value: 9.3, source: 'BPS 2023' },
  ],
};

// data-education.js — Indonesia education statistics, compiled from BPS-Statistics
// Indonesia and the Ministry of Education (Kemendikbudristek) releases.
export const meanSchooling = {
  source: 'BPS-Statistics Indonesia, Human Development Index reports',
  unit: ' years',
  points: [
    { x: 2000, y: 5.0 }, { x: 2010, y: 7.0 }, { x: 2015, y: 8.0 },
    { x: 2020, y: 8.6 }, { x: 2023, y: 8.9 },
  ],
};

export const enrollmentByLevel = {
  source: 'Ministry of Education statistics pocket book, 2023 (gross enrollment rates)',
  unit: '% gross enrollment',
  data: [
    { label: 'Elementary (SD, ages 7–12)', value: 98.9, source: 'Kemendikbudristek 2023' },
    { label: 'Junior secondary (SMP, 13–15)', value: 96.6, source: 'Kemendikbudristek 2023' },
    { label: 'Senior secondary (SMA/SMK, 16–18)', value: 86.5, source: 'Kemendikbudristek 2023' },
    { label: 'Tertiary (ages 19–23)', value: 41.2, source: 'Kemendikbudristek 2023' },
  ],
};

export const keyFigures = [
  { label: 'Adult literacy rate (2023)', value: '96.0%', src: 'BPS Susenas' },
  { label: 'Mean years of schooling (2023)', value: '8.9 years', src: 'BPS' },
  { label: 'Expected years of schooling (2023)', value: '13.2 years', src: 'BPS / UNDP HDR' },
  { label: 'Human Development Index (2023)', value: '0.760 (high)', src: 'BPS' },
  { label: 'School-age population', value: '≈ 68 million students', src: 'Kemendikbudristek 2023' },
];

export const attainmentTable = {
  caption: 'Source: BPS-Statistics Indonesia, Susenas 2023; shares of the population aged 15+.',
  rows: [
    { level: 'No schooling / did not finish primary', share: '7.1%' },
    { level: 'Primary completed (SD)', share: '22.8%' },
    { level: 'Junior secondary (SMP)', share: '20.4%' },
    { level: 'Senior secondary (SMA/SMK)', share: '38.2%' },
    { level: 'Diploma or university', share: '11.5%' },
  ],
};

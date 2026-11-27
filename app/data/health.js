// data-health.js — Indonesia health statistics, compiled from BPS-Statistics
// Indonesia, the Ministry of Health, and WHO Global Health Observatory releases.
export const lifeExpectancy = {
  source: 'BPS-Statistics Indonesia, Human Development Statistics',
  unit: ' years',
  points: [
    { x: 2000, y: 66.2 }, { x: 2010, y: 70.1 }, { x: 2015, y: 71.4 },
    { x: 2020, y: 73.0 }, { x: 2023, y: 74.0 },
  ],
};

export const healthFinancing = {
  source: 'Ministry of Health / WHO Global Health Expenditure Database, 2022',
  segments: [
    { label: 'Government schemes (JKN & others)', value: 46.5, color: '#0e7c7b' },
    { label: 'Out-of-pocket spending', value: 48.6, color: '#e4572e' },
    { label: 'Private insurance & donors', value: 4.9, color: '#4a6fa5' },
  ],
};

export const keyFigures = [
  { label: 'Life expectancy at birth (2023)', value: '74.0 years', src: 'BPS' },
  { label: 'Infant mortality (2022)', value: '16.9 per 1,000 live births', src: 'BPS / UN IGME' },
  { label: 'Maternal mortality (2020)', value: '189 per 100,000 live births', src: 'UN MMEIG estimate' },
  { label: 'Stunting under age 5 (2023)', value: '21.5%', src: 'Ministry of Health SSKI' },
  { label: 'Physicians (2022)', value: '0.7 per 1,000 people', src: 'WHO' },
  { label: 'Health spending (2022)', value: '2.9% of GDP', src: 'WHO GHED' },
];

export const immunization = {
  source: 'Ministry of Health / WHO/UNICEF coverage estimates, 2022',
  unit: '% of target children',
  data: [
    { label: 'BCG (tuberculosis)', value: 92, source: 'WHO/UNICEF 2022' },
    { label: 'DTP3 (3rd dose)', value: 85, source: 'WHO/UNICEF 2022' },
    { label: 'Measles 1st dose', value: 84, source: 'WHO/UNICEF 2022' },
    { label: 'Hepatitis B birth dose', value: 82, source: 'WHO/UNICEF 2022' },
    { label: 'Full basic immunization', value: 78, source: 'Ministry of Health 2022' },
  ],
};

export const facilitiesTable = {
  caption: 'Source: Ministry of Health Health Facility Research and Development Agency (Balitbangkes); WHO.',
  rows: [
    { item: 'Hospitals', value: '≈ 3,100 (2022)', note: 'public and private, all classes' },
    { item: 'Hospital beds', value: '≈ 1.0 per 1,000 people (2022)', note: 'WHO Global Health Observatory' },
    { item: 'Community health centres (puskesmas)', value: '≈ 10,400 (2022)', note: 'Ministry of Health' },
    { item: 'JKN membership', value: '≈ 263 million people (2023)', note: 'BPJS Kesehatan annual report' },
    { item: 'Nurses and midwives', value: '≈ 4.6 per 1,000 people (2022)', note: 'WHO' },
  ],
};

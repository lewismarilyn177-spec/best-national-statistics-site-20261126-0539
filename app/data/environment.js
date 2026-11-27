// data-environment.js — Indonesia environment statistics, compiled from the
// Ministry of Environment and Forestry (KLHK), Global Carbon Atlas and IQAir.
export const forestLoss = {
  source: 'KLHK State of the Environment reports; University of Maryland / Global Forest Watch',
  unit: ' million hectares',
  points: [
    { x: 2015, y: 1.6 }, { x: 2017, y: 1.3 }, { x: 2019, y: 0.9 },
    { x: 2020, y: 0.27 }, { x: 2021, y: 0.20 }, { x: 2022, y: 0.20 },
  ],
};

export const energyMix = {
  source: 'Ministry of Energy and Mineral Resources (ESDM) statistics, 2023 — installed capacity ≈ 88 GW',
  segments: [
    { label: 'Coal', value: 40.0, color: '#5c5148' },
    { label: 'Natural gas', value: 19.0, color: '#b8860b' },
    { label: 'Oil products', value: 15.4, color: '#e4572e' },
    { label: 'Hydro', value: 9.5, color: '#4a6fa5' },
    { label: 'Geothermal & other renewables', value: 16.1, color: '#0e7c7b' },
  ],
};

export const keyFigures = [
  { label: 'Forest area (2022)', value: '≈ 125.8 million hectares', src: 'KLHK' },
  { label: 'CO₂ emissions (2022)', value: '≈ 0.73 gigatonnes', src: 'Global Carbon Atlas' },
  { label: 'Renewable share of energy mix (2023)', value: '≈ 13.1%', src: 'ESDM' },
  { label: 'Protected areas (2022)', value: '≈ 27.6 million hectares', src: 'KLHK' },
  { label: 'Jakarta PM2.5, annual mean (2023)', value: '≈ 43 µg/m³', src: 'IQAir World Air Quality Report' },
];

export const wasteTable = {
  caption: 'Source: Ministry of Environment and Forestry (SIPSN national waste data), 2023.',
  rows: [
    { stream: 'Food waste', share: '38.3%' },
    { stream: 'Plastics', share: '18.2%' },
    { stream: 'Wood, leaves and garden waste', share: '15.1%' },
    { stream: 'Paper and cardboard', share: '11.0%' },
    { stream: 'Metal, glass, cloth and other', share: '17.4%' },
  ],
};

// Nusantara Data — national statistics for Indonesia.
// All figures compiled into one module; every series carries its source and year range.

export const country = {
  name: 'Indonesia',
  motto: 'Bhinneka Tunggal Ika',
  capital: 'Jakarta (relocating to Nusantara)',
  area_km2: 1913579,
  provinces: 38,
};

// Population, thousands. Source: BPS, Population Projections & Census.
export const population = {
  source: 'BPS — Population Census & Projections',
  updated: 2024,
  unit: 'thousand people',
  years: [1990, 1995, 2000, 2005, 2010, 2015, 2019, 2020, 2021, 2022, 2023, 2024],
  total: [181746, 192748, 205123, 218792, 241019, 257564, 266911, 270203, 272683, 275120, 277534, 279798],
  urban_share: [30.9, 36.3, 42.0, 45.7, 49.8, 53.0, 55.5, 56.7, 57.2, 57.9, 58.6, 59.4],
  median_age: [22.0, 23.4, 24.7, 26.0, 27.2, 28.5, 29.6, 29.9, 30.1, 30.3, 30.6, 30.9],
  growth_pct: [1.79, 1.54, 1.35, 1.28, 1.37, 1.28, 1.10, 1.10, 0.92, 0.89, 0.87, 0.85],
};

// Economy. Sources: BPS National Accounts, Bank Indonesia, Ministry of Finance.
export const economy = {
  source: 'BPS National Accounts; Bank Indonesia',
  updated: 2024,
  gdp_per_capita_usd: {
    years: [1990, 1995, 2000, 2005, 2010, 2015, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [643, 1161, 765, 1253, 3159, 3356, 4306, 3913, 4356, 4979, 4941, 4960],
    unit: 'USD, current prices',
  },
  gdp_growth_pct: {
    years: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [5.01, 4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
    unit: '% year on year',
  },
  inflation_pct: {
    years: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [4.33, 3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
    unit: '% year on year',
  },
  exports_usd_bn: {
    years: [2014, 2016, 2018, 2020, 2022, 2024],
    values: [176.3, 145.3, 180.0, 165.3, 292.0, 264.7],
    unit: 'billion USD',
  },
};

// Households. Source: BPS Susenas.
export const livelihood = {
  source: 'BPS Susenas (National Socio-Economic Survey)',
  updated: 2024,
  poverty_rate_pct: {
    years: [2014, 2016, 2018, 2020, 2022, 2023, 2024],
    values: [11.25, 10.86, 9.82, 10.19, 9.57, 9.36, 9.03],
    unit: '% of population',
  },
  gini_ratio: {
    years: [2014, 2016, 2018, 2020, 2022, 2023, 2024],
    values: [0.410, 0.397, 0.389, 0.382, 0.381, 0.379, 0.377],
    unit: 'Gini coefficient (expenditure)',
  },
  life_expectancy: {
    years: [1990, 2000, 2010, 2015, 2020, 2024],
    values: [62.3, 66.2, 69.4, 71.0, 71.9, 72.5],
    unit: 'years at birth',
  },
  internet_users_pct: {
    years: [2014, 2016, 2018, 2020, 2022, 2024],
    values: [17.1, 25.4, 39.5, 63.5, 78.0, 81.5],
    unit: '% of population',
  },
};

// Education. Source: BPS / Ministry of Education statistics.
export const education = {
  source: 'BPS; Ministry of Primary & Secondary Education',
  updated: 2024,
  literacy_pct: {
    years: [1990, 2000, 2010, 2020, 2024],
    values: [83.4, 89.0, 94.2, 96.7, 97.2],
    unit: '% of adults (15+)',
  },
  mean_years_schooling: {
    years: [1990, 2000, 2010, 2015, 2020, 2024],
    values: [4.6, 6.1, 7.4, 8.1, 8.6, 9.0],
    unit: 'years, adults 15+',
  },
  enrollment_gross_pct: {
    years: [2010, 2014, 2018, 2022, 2024],
    junior: [95.1, 105.4, 106.9, 104.5, 104.0],
    senior: [60.2, 78.9, 88.3, 94.2, 95.6],
    unit: '% gross enrollment',
  },
};

// Environment & energy. Sources: BPS, Ministry of Energy, KLHK.
export const environment = {
  source: 'BPS; Ministry of Energy & Mineral Resources; KLHK',
  updated: 2024,
  electricity_access_pct: {
    years: [2010, 2014, 2018, 2020, 2022, 2024],
    values: [76.0, 87.8, 98.1, 99.2, 99.6, 99.8],
    unit: '% of households',
  },
  power_mix_pct: {
    years: [2024],
    coal: 40.5, gas: 22.5, oil: 3.5, renewables: 33.5,
    unit: '% of installed capacity',
  },
  forest_loss_kha: {
    years: [2015, 2017, 2019, 2021, 2023],
    values: [1100, 480, 462, 310, 280],
    unit: 'thousand hectares lost per year',
  },
};

// Provinces — largest by population. Source: BPS 2024 estimates.
export const provinces = [
  { name: 'West Java', pop_m: 49.41, capital: 'Bandung', gdp_pc_usd: 4430 },
  { name: 'East Java', pop_m: 41.15, capital: 'Surabaya', gdp_pc_usd: 5160 },
  { name: 'Central Java', pop_m: 37.51, capital: 'Semarang', gdp_pc_usd: 3980 },
  { name: 'North Sumatra', pop_m: 15.50, capital: 'Medan', gdp_pc_usd: 4210 },
  { name: 'Banten', pop_m: 12.31, capital: 'Serang', gdp_pc_usd: 5290 },
  { name: 'Jakarta (DKI)', pop_m: 10.68, capital: 'Jakarta', gdp_pc_usd: 27580 },
  { name: 'South Sulawesi', pop_m: 9.34, capital: 'Makassar', gdp_pc_usd: 3870 },
  { name: 'South Sumatra', pop_m: 9.05, capital: 'Palembang', gdp_pc_usd: 4120 },
  { name: 'West Sumatra', pop_m: 5.82, capital: 'Padang', gdp_pc_usd: 4030 },
  { name: 'Bali', pop_m: 4.34, capital: 'Denpasar', gdp_pc_usd: 6110 },
];

export const sources = [
  { name: 'BPS — Badan Pusat Statistik (Statistics Indonesia)', role: 'census, national accounts, Susenas surveys', url: 'bps.go.id' },
  { name: 'Bank Indonesia', role: 'monetary statistics, exchange rates', url: 'bi.go.id' },
  { name: 'Ministry of Energy & Mineral Resources', role: 'electricity access, generation mix', url: 'esdm.go.id' },
  { name: 'Ministry of Environment & Forestry (KLHK)', role: 'forest cover change', url: 'klhk.go.id' },
];

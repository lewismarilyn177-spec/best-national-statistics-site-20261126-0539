// Environment — electrification, the power mix and forest loss.
import { environment } from '../data.js';
import { lineChart, donutChart, barChart } from '../charts.js';
import { page, chartCard, h, linesToPoints } from '../main.js';

export function render() {
  const frag = page('Environment',
    'Energy and land. The power mix is drawn from the 2024 capacity split; electrification and forest loss carry their own series.');

  const mixBody = h('div', { class: 'chart-slot' });
  const mixSlices = [
    { label: 'Coal', value: environment.power_mix_pct.coal },
    { label: 'Gas', value: environment.power_mix_pct.gas },
    { label: 'Oil', value: environment.power_mix_pct.oil },
    { label: 'Renewables', value: environment.power_mix_pct.renewables },
  ];
  mixBody.append(donutChart(mixBody, mixSlices, { center: 'capacity 2024' }));
  const mixLegend = h('ul', { class: 'sources-list' },
    mixSlices.map(s => h('li', {}, `${s.label} — ${s.value}% of installed capacity`)));

  frag.append(
    chartCard('Electricity access', environment.electricity_access_pct.unit,
      body => lineChart(body, [{ name: 'Households with electricity (%)', area: true, points: linesToPoints(environment.electricity_access_pct) }], { zero: true, max: 100 }),
      { source: environment.source, updated: environment.updated }),
    h('section', { class: 'card' },
      h('div', { class: 'card-head' }, h('h3', {}, 'Installed power mix, 2024'), h('span', { class: 'unit' }, '% of capacity')),
      mixBody, mixLegend,
      h('p', { class: 'src-note' }, `Source: ${environment.source}, updated ${environment.updated}.`)),
    chartCard('Forest loss', environment.forest_loss_kha.unit,
      body => barChart(body, environment.forest_loss_kha.years.map((y, i) => ({ label: String(y), value: environment.forest_loss_kha.values[i] })), { unit: ' kha' }),
      { source: environment.source, updated: environment.updated }),
  );
  return frag;
}

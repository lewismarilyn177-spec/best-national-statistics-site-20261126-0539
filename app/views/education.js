// Education — literacy, schooling years and enrollment with a level picker.
import { education } from '../data.js';
import { lineChart, barChart, dataTable } from '../charts.js';
import { page, chartCard, h, linesToPoints } from '../main.js';

export function render() {
  const frag = page('Education',
    'Schooling outcomes. Pick an enrollment level to redraw the enrollment chart; literacy and years of schooling are shown alongside.');

  const sel = h('select', { 'aria-label': 'Enrollment level' },
    h('option', { value: 'junior' }, 'Junior secondary (SMP)'),
    h('option', { value: 'senior' }, 'Senior secondary (SMA)'));
  const enrollBody = h('div', { class: 'chart-slot' });

  function drawEnroll(level) {
    lineChart(enrollBody, [{
      name: level === 'junior' ? 'Junior secondary' : 'Senior secondary',
      area: true,
      points: linesToPoints({ years: education.enrollment_gross_pct.years, values: education.enrollment_gross_pct[level] }),
    }], { zero: true, max: 120 });
  }
  sel.addEventListener('change', () => drawEnroll(sel.value));

  frag.append(
    h('section', { class: 'card' },
      h('div', { class: 'card-head' },
        h('h3', {}, 'Gross enrollment'), h('span', { class: 'unit' }, education.enrollment_gross_pct.unit), sel),
      enrollBody,
      h('p', { class: 'src-note' }, `Source: ${education.source}, updated ${education.updated}. Gross enrollment above 100% includes pupils outside the official age band.`),
    ),
    chartCard('Adult literacy', education.literacy_pct.unit, body => lineChart(body, [{ name: 'Literacy (%)', points: linesToPoints(education.literacy_pct) }], { zero: true, max: 100 }), { source: education.source, updated: education.updated }),
    chartCard('Mean years of schooling', education.mean_years_schooling.unit, body => lineChart(body, [{ name: 'Years', points: linesToPoints(education.mean_years_schooling) }], { zero: true }), { source: education.source, updated: education.updated }),
  );

  const provCard = h('section', { class: 'card' },
    h('div', { class: 'card-head' }, h('h3', {}, 'Path so far'), h('span', { class: 'unit' }, '1990 → 2024 milestones')));
  provCard.append(dataTable(
    ['Year', 'Literacy (%)', 'Mean years of schooling'],
    education.literacy_pct.years.map((y, i) => {
      const j = education.mean_years_schooling.years.indexOf(y);
      return [String(y), education.literacy_pct.values[i], j >= 0 ? education.mean_years_schooling.values[j] : '—'];
    }),
  ));
  frag.append(provCard);

  drawEnroll('junior');
  return frag;
}

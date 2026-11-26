// Sources & methods — where every figure comes from and how to read them.
import { sources, country } from '../data.js';
import { page, h } from '../main.js';

export function render() {
  const frag = page('Sources & methods',
    'Every figure on Nusantara Data is compiled from a published statistical release and carries its source and year in place.');

  frag.append(h('section', { class: 'card' },
    h('div', { class: 'card-head' }, h('h3', {}, 'Statistical sources'), h('span', { class: 'unit' }, 'cited on every chart')),
    h('ul', { class: 'sources-list' },
      sources.map(s => h('li', {},
        h('b', {}, s.name), ' — ', s.role, ` (${s.url}).`)),
    )));

  frag.append(h('section', { class: 'card' },
    h('div', { class: 'card-head' }, h('h3', {}, 'Reading the figures')),
    h('ul', {},
      h('li', {}, `Population is stated in thousands of people; provincial populations in millions. The country covers ${country.area_km2.toLocaleString('en-US')} km² across ${country.provinces} provinces.`),
      h('li', {}, 'Gross enrollment can exceed 100% because pupils outside the official age band are counted in.'),
      h('li', {}, 'The Gini ratio here is an expenditure-based measure: higher means more unequal consumption.'),
      h('li', {}, 'Series are observed at uneven intervals; charts join observations with straight segments, so mid-year points interpolate.'),
    )));

  frag.append(h('section', { class: 'card' },
    h('div', { class: 'card-head' }, h('h3', {}, 'About this site')),
    h('p', {}, 'Nusantara Data is an original, self-contained reference: its charts are drawn by its own code, its content ships with the site, and nothing is fetched from another origin. The design, text and figures were written for this site.'),
    h('p', { class: 'src-note' }, `National motto: ${country.motto} · capital: ${country.capital}.`),
  ));
  return frag;
}

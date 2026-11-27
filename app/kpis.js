// kpis.js — shared renderers for KPI cards and sourced data tables.
export function renderKpis(container, figures) {
  const grid = container.querySelector('.kpi-grid');
  for (const f of figures) {
    const card = document.createElement('div');
    card.className = 'kpi';
    const v = document.createElement('div');
    v.className = 'value'; v.textContent = f.value;
    const l = document.createElement('div');
    l.className = 'label'; l.textContent = f.label;
    const s = document.createElement('div');
    s.className = 'src'; s.textContent = 'Source: ' + f.src;
    card.append(v, l, s);
    grid.appendChild(card);
  }
}

export function renderTable(container, { caption, rows, headers }) {
  const table = container.querySelector('table.data');
  const headRow = table.querySelector('thead tr');
  for (const h of headers) {
    const th = document.createElement('th');
    th.scope = 'col'; th.textContent = h;
    headRow.appendChild(th);
  }
  const body = table.querySelector('tbody');
  for (const r of rows) {
    const tr = document.createElement('tr');
    for (const cell of (r.cells || Object.values(r))) {
      const td = document.createElement('td');
      td.textContent = cell;
      if (/^[\d.,%\sUS$μµ/−+~≈-]+$/.test(cell)) td.className = 'num';
      tr.appendChild(td);
    }
    body.appendChild(tr);
  }
  if (caption) table.querySelector('caption').textContent = caption;
}

// format.js — number and date formatting helpers for NusaData.
export function fmtNum(v, digits = 1) {
  if (v == null || Number.isNaN(v)) return '—';
  const abs = Math.abs(v);
  if (abs >= 1e12) return (v / 1e12).toFixed(digits) + ' trillion';
  if (abs >= 1e9) return (v / 1e9).toFixed(digits) + ' billion';
  if (abs >= 1e6) return (v / 1e6).toFixed(digits) + ' million';
  if (abs >= 1e4) return v.toLocaleString('en-US', { maximumFractionDigits: 0 });
  return v.toLocaleString('en-US', { maximumFractionDigits: digits });
}

export function fmtPct(v, digits = 1) {
  return v == null ? '—' : v.toFixed(digits) + '%';
}

export function fmtYear(year) {
  return String(year);
}

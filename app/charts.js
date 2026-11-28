// Hearth Budget — hand-drawn SVG charts. No chart library: a donut and a bar
// chart are a few dozen lines of SVG, and they keep the first load tiny.

import { money, moneyShort } from './format.js';

// A donut of spending by category. `items` are { label, color, value }.
export function donut(items, size = 220) {
  const total = items.reduce((s, i) => s + i.value, 0) || 1;
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const arcs = items
    .map((item) => {
      const frac = item.value / total;
      const dash = frac * circumference;
      const gap = Math.max(0, dash - 3);
      const el = `<circle cx="110" cy="110" r="${radius}" fill="none" stroke="${item.color}" stroke-width="30" stroke-dasharray="${gap.toFixed(1)} ${(circumference - gap).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
      offset += dash;
      return el;
    })
    .join('');
  return `<svg viewBox="0 0 220 220" width="${size}" height="${size}" role="img" aria-label="Spending by category">
    <circle cx="110" cy="110" r="${radius}" fill="none" stroke="#eee7d8" stroke-width="30" />
    ${arcs}
    <text x="110" y="104" text-anchor="middle" class="donut-total">${money(total)}</text>
    <text x="110" y="126" text-anchor="middle" class="donut-label">spent in November</text>
  </svg>`;
}

// Vertical bars for the six-month trend. `months` are { month, spent }.
export function trendBars(months, height = 180) {
  const max = Math.max(...months.map((m) => m.spent)) * 1.1;
  const width = 520;
  const gap = 18;
  const barW = (width - gap * (months.length + 1)) / months.length;
  const bars = months
    .map((m, i) => {
      const h = Math.max(6, (m.spent / max) * (height - 34));
      const x = gap + i * (barW + gap);
      const y = height - 26 - h;
      const current = i === months.length - 1;
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="6" fill="${current ? '#2f6b4f' : '#c9d6c2'}" />
      <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" class="bar-value">${moneyShort(m.spent)}</text>
      <text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="bar-label">${m.month}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="trend-svg" role="img" aria-label="Monthly spending, last six months">${bars}</svg>`;
}

// A horizontal progress bar: value against a budget, with an over-budget state.
export function budgetBar(spent, budget) {
  const ratio = budget > 0 ? spent / budget : 0;
  const width = Math.min(100, ratio * 100);
  const over = ratio > 1;
  return `<div class="meter"><div class="meter-fill ${over ? 'over' : ''}" style="width:${width.toFixed(1)}%"></div></div>`;
}

// A goal progress ring, small enough to sit beside the goal's numbers.
export function goalRing(saved, target, color, size = 84) {
  const ratio = target > 0 ? Math.min(1, saved / target) : 0;
  const r = 34;
  const c = 2 * Math.PI * r;
  return `<svg viewBox="0 0 84 84" width="${size}" height="${size}" role="img" aria-label="${Math.round(ratio * 100)} percent saved">
    <circle cx="42" cy="42" r="${r}" fill="none" stroke="#eee7d8" stroke-width="9" />
    <circle cx="42" cy="42" r="${r}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(ratio * c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 42 42)" />
    <text x="42" y="47" text-anchor="middle" class="ring-pct">${Math.round(ratio * 100)}%</text>
  </svg>`;
}

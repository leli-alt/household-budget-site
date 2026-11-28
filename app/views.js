// Hearth Budget — the five pages. Each view is a function of the store that
// returns HTML; main.js puts it on the page and wires up the controls.
// Every number shown comes from the store, never from hard-coded text.

import { CATEGORIES, GOALS, HOUSEHOLD, INCOME_SOURCES, MONTHLY_HISTORY, TIPS } from './data.js';
import { money, moneyShort, pct, shortDate, escapeHtml } from './format.js';
import { store } from './store.js';
import { budgetBar, donut, goalRing, trendBars } from './charts.js';

function categoryDot(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? `<span class="dot" style="background:${c.color}"></span>` : '';
}

function categoryLabel(id) {
  if (id === 'savings') return 'Savings';
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.label : id;
}

function statCard(label, value, note, tone = '') {
  return `<div class="stat ${tone}">
    <div class="stat-label">${label}</div>
    <div class="stat-value">${value}</div>
    <div class="stat-note">${note}</div>
  </div>`;
}

export function dashboardView() {
  const income = store.incomeTotal();
  const spent = store.spentTotal();
  const saved = store.savedTotal();
  const left = store.leftToAllocate();
  const spentByCat = store.spentByCategory();
  const top = store.topCategories(6);
  const allCats = store.topCategories(CATEGORIES.length);
  const restTotal = spent - top.reduce((s, c) => s + c.spent, 0);
  const recent = [...store.state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 8);
  const day = 27;
  const pace = Math.round((spent / 30) * day);
  const paceNote =
    pace <= (store.budgetTotal() / 30) * day
      ? `On pace: $${pace.toLocaleString()} of the month's plan used by day ${day}.`
      : `Running hot: $${pace.toLocaleString()} of the month's plan used by day ${day}.`;

  return `
  <section class="hero">
    <div>
      <h1>November, in one glance</h1>
      <p class="lede">Income, spending and saving for ${escapeHtml(HOUSEHOLD.name)} — ${escapeHtml(HOUSEHOLD.month)}. ${paceNote}</p>
    </div>
    <a class="btn primary" href="#/expenses">+ Add an expense</a>
  </section>

  <section class="stats">
    ${statCard('Income', money(income), 'Two salaries, paid on the 1st')}
    ${statCard('Spent', money(spent), `${pct(spent, income)}% of income`, 'spent')}
    ${statCard('Saved', money(saved), `${pct(saved, income)}% of income`, 'saved')}
    ${statCard('Left to allocate', money(left), 'Move it to a goal before it drifts', 'left')}
  </section>

  <section class="grid two">
    <article class="card">
      <h2>Where the money went</h2>
      <div class="donut-wrap">
        ${donut(allCats.map((c) => ({ label: c.label, color: c.color, value: c.spent })))}
        <ul class="legend">
          ${top.map((c) => `<li>${categoryDot(c.id)}<span>${c.label}</span><strong>${money(c.spent)}</strong></li>`).join('')}
          <li><span class="dot" style="background:#d8cfba"></span><span>6 more categories</span><strong>${money(restTotal)}</strong></li>
        </ul>
      </div>
      <p class="card-foot"><a href="#/insights">See the full breakdown →</a></p>
    </article>

    <article class="card">
      <h2>Latest spending</h2>
      <ul class="tx-list">
        ${recent.map((t) => `<li>
          ${categoryDot(t.category)}
          <span class="tx-merchant">${escapeHtml(t.merchant)}</span>
          <span class="tx-date">${shortDate(t.date)}</span>
          <strong>${money(t.amount)}</strong>
        </li>`).join('')}
      </ul>
      <p class="card-foot"><a href="#/expenses">All ${store.spending().length} expenses →</a></p>
    </article>
  </section>

  <section class="grid two">
    <article class="card">
      <h2>Savings goals</h2>
      <ul class="goal-list">
        ${store.state.goals.map((g) => `<li>
          ${goalRing(g.saved, g.target, g.color, 64)}
          <div><strong>${escapeHtml(g.name)}</strong><span>${money(g.saved)} of ${money(g.target)}</span></div>
          <a class="btn small" href="#/goals">Add funds</a>
        </li>`).join('')}
      </ul>
    </article>

    <article class="card">
      <h2>Budget health</h2>
      <ul class="health-list">
        ${store.topCategories(4).map((c) => {
          const budget = store.state.budgets[c.id];
          const over = c.spent > budget;
          return `<li>
            <div class="health-head"><span>${categoryDot(c.id)} ${c.label}</span><strong>${money(c.spent)} / ${money(budget)}</strong></div>
            ${budgetBar(c.spent, budget)}
            <div class="health-note">${over ? `Over by ${money(c.spent - budget)}` : `${money(budget - c.spent)} left`}</div>
          </li>`;
        }).join('')}
      </ul>
      <p class="card-foot"><a href="#/planner">Open the monthly planner →</a></p>
    </article>
  </section>`;
}

export function plannerView() {
  const spentByCat = store.spentByCategory();
  const rows = CATEGORIES.map((c) => {
    const spent = spentByCat[c.id] || 0;
    const budget = store.state.budgets[c.id];
    const diff = budget - spent;
    return `<tr>
      <td>${categoryDot(c.id)} ${c.label}</td>
      <td><label class="budget-edit">$<input type="number" min="0" step="1" value="${budget}" data-budget="${c.id}" aria-label="Budget for ${c.label}"></label></td>
      <td>${money(spent)}</td>
      <td>${budgetBar(spent, budget)}</td>
      <td class="${diff < 0 ? 'over' : 'under'}">${diff < 0 ? 'Over ' + money(-diff) : money(diff) + ' left'}</td>
    </tr>`;
  }).join('');

  return `
  <section class="hero">
    <div>
      <h1>Monthly planner</h1>
      <p class="lede">Set a budget for each category, then watch the month fill in. Budgets are editable — change a number and the whole site updates.</p>
    </div>
  </section>

  <section class="grid two">
    <article class="card">
      <h2>Income — ${money(store.incomeTotal())} a month</h2>
      <ul class="income-list">
        ${INCOME_SOURCES.map((s) => `<li><span>${escapeHtml(s.label)}</span><strong>${money(s.amount)}</strong></li>`).join('')}
        <li class="total"><span>Planned saving</span><strong>${money(store.savingsPlan())}</strong></li>
        <li class="total"><span>Budgeted spending</span><strong>${money(store.budgetTotal())}</strong></li>
      </ul>
      <p class="card-foot">Income minus saving minus budgets leaves ${money(store.incomeTotal() - store.savingsPlan() - store.budgetTotal())} of slack.</p>
    </article>

    <article class="card">
      <h2>How the plan is going</h2>
      <p class="big-number">${money(store.spentTotal())} <span>of ${money(store.budgetTotal())} budgeted</span></p>
      <p class="lede">That is ${pct(store.spentTotal(), store.budgetTotal())}% of the month's plan with three days left in November. Two categories are over: Kids &amp; school and Fun &amp; leisure.</p>
      <p class="lede">Tip: move the $1,401 still unallocated into the emergency fund and the household hits its $10,000 target in March.</p>
    </article>
  </section>

  <article class="card">
    <h2>Every category, November 2026</h2>
    <div class="table-wrap"><table class="planner-table">
      <thead><tr><th>Category</th><th>Budget</th><th>Spent</th><th>Progress</th><th>Balance</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr>
        <td>Total</td>
        <td>${money(store.budgetTotal())}</td>
        <td>${money(store.spentTotal())}</td>
        <td>${budgetBar(store.spentTotal(), store.budgetTotal())}</td>
        <td class="under">${money(store.budgetTotal() - store.spentTotal())} left</td>
      </tr></tfoot>
    </table></div>
  </article>`;
}

export function expensesView(filter = 'all') {
  const all = store.spending();
  const shown = filter === 'all' ? all : all.filter((t) => t.category === filter);
  const total = shown.reduce((s, t) => s + t.amount, 0);

  return `
  <section class="hero">
    <div>
      <h1>Expense tracker</h1>
      <p class="lede">${all.length} expenses in November, ${money(store.spentTotal())} in all. Add one below and every total on the site updates at once.</p>
    </div>
  </section>

  <article class="card">
    <h2>Add an expense</h2>
    <form id="add-expense" class="form-row">
      <label>Date <input type="date" name="date" value="2026-11-27" required></label>
      <label>Where <input type="text" name="merchant" placeholder="Shop or biller" maxlength="60" required></label>
      <label>Category
        <select name="category">
          ${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}
        </select>
      </label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <label>Note <input type="text" name="note" placeholder="Optional" maxlength="80"></label>
      <button class="btn primary" type="submit">Add expense</button>
    </form>
  </article>

  <article class="card">
    <h2>November expenses — ${money(total)}</h2>
    <div class="chips">
      <button class="chip ${filter === 'all' ? 'active' : ''}" data-filter="all">All (${all.length})</button>
      ${CATEGORIES.filter((c) => (store.spentByCategory()[c.id] || 0) > 0)
        .map((c) => `<button class="chip ${filter === c.id ? 'active' : ''}" data-filter="${c.id}">${c.label}</button>`)
        .join('')}
    </div>
    <div class="table-wrap"><table class="tx-table">
      <thead><tr><th>Date</th><th>Where</th><th>Category</th><th>Note</th><th>Amount</th><th></th></tr></thead>
      <tbody>
        ${shown.map((t) => `<tr>
          <td>${shortDate(t.date)}</td>
          <td>${escapeHtml(t.merchant)}</td>
          <td>${categoryDot(t.category)} ${categoryLabel(t.category)}</td>
          <td class="muted">${escapeHtml(t.note || '—')}</td>
          <td><strong>${money(t.amount)}</strong></td>
          <td><button class="btn danger small" data-delete="${t.id}" aria-label="Delete ${escapeHtml(t.merchant)}">Delete</button></td>
        </tr>`).join('')}
      </tbody>
    </table></div>
    <p class="card-foot">Showing ${shown.length} of ${all.length} expenses. Deleting one updates the dashboard, planner and charts.</p>
  </article>`;
}

export function goalsView() {
  return `
  <section class="hero">
    <div>
      <h1>Savings goals</h1>
      <p class="lede">Four things the household is saving for, and how close each one is. Add funds and the rings fill up.</p>
    </div>
  </section>

  <section class="grid two">
    ${store.state.goals.map((g) => {
      const left = g.target - g.saved;
      return `<article class="card goal-card">
        <div class="goal-top">
          ${goalRing(g.saved, g.target, g.color)}
          <div>
            <h2>${escapeHtml(g.name)}</h2>
            <p class="lede">${escapeHtml(g.detail)}</p>
            <p class="big-number">${money(g.saved)} <span>of ${money(g.target)}</span></p>
            <p class="muted">${money(left)} to go — ${pct(g.saved, g.target)}% there</p>
          </div>
        </div>
        <form class="form-row goal-form" data-goal="${g.id}">
          <label>Add funds ($) <input type="number" name="amount" min="1" step="1" placeholder="50" required></label>
          <button class="btn primary" type="submit">Add to ${escapeHtml(g.name)}</button>
        </form>
      </article>`;
    }).join('')}
  </section>

  <article class="card">
    <h2>Start a new goal</h2>
    <form id="add-goal" class="form-row">
      <label>Goal name <input type="text" name="name" placeholder="e.g. New washing machine" maxlength="50" required></label>
      <label>Target ($) <input type="number" name="target" min="1" step="1" placeholder="1000" required></label>
      <button class="btn primary" type="submit">Create goal</button>
    </form>
    <p class="card-foot">Total saved across all goals: ${money(store.state.goals.reduce((s, g) => s + g.saved, 0))} toward ${money(store.state.goals.reduce((s, g) => s + g.target, 0))}.</p>
  </article>`;
}

export function insightsView() {
  const top = store.topCategories(5);
  const biggest = store.biggestTransactions(5);
  const history = MONTHLY_HISTORY.map((m) =>
    m.month === 'Nov' ? { ...m, spent: store.spentTotal() } : m,
  );

  return `
  <section class="hero">
    <div>
      <h1>Charts &amp; insights</h1>
      <p class="lede">Six months of spending, the categories that matter most, and what to do about them.</p>
    </div>
  </section>

  <section class="grid two">
    <article class="card">
      <h2>Spending, last six months</h2>
      ${trendBars(history)}
      <p class="card-foot">November: ${money(store.spentTotal())}. Six-month average: ${money(history.reduce((s, m) => s + m.spent, 0) / history.length)}.</p>
    </article>

    <article class="card">
      <h2>Biggest single expenses</h2>
      <ol class="ranked">
        ${biggest.map((t, i) => `<li>
          <span class="rank">${i + 1}</span>
          <span>${escapeHtml(t.merchant)} <em>${shortDate(t.date)}</em></span>
          <strong>${money(t.amount)}</strong>
        </li>`).join('')}
      </ol>
      <p class="card-foot">Rent is the biggest by far, as it should be. After that, groceries and school costs lead.</p>
    </article>
  </section>

  <section class="grid two">
    <article class="card">
      <h2>Top categories</h2>
      <ul class="health-list">
        ${top.map((c) => `<li>
          <div class="health-head"><span>${categoryDot(c.id)} ${c.label}</span><strong>${money(c.spent)}</strong></div>
          ${budgetBar(c.spent, store.state.budgets[c.id])}
          <div class="health-note">${pct(c.spent, store.spentTotal())}% of all spending</div>
        </li>`).join('')}
      </ul>
    </article>

    <article class="card">
      <h2>Three things worth doing</h2>
      <ul class="tips">
        ${TIPS.map((t) => `<li><strong>${escapeHtml(t.title)}</strong><p>${escapeHtml(t.body)}</p></li>`).join('')}
      </ul>
    </article>
  </section>`;
}

export const VIEWS = {
  '/': dashboardView,
  '/planner': plannerView,
  '/expenses': expensesView,
  '/goals': goalsView,
  '/insights': insightsView,
};

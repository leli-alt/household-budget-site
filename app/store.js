// Hearth Budget — the household's money, in one place.
// Loads the seed data on first visit, keeps every edit in localStorage, and
// answers every "how much?" question the views ask. Nothing leaves the browser.

import { CATEGORIES, GOALS, INCOME_SOURCES, SAVINGS_PLAN, TRANSACTIONS } from './data.js';

const STORAGE_KEY = 'hearth-budget-v1';

function loadStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function seed() {
  return {
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    goals: GOALS.map((g) => ({ ...g })),
  };
}

export const store = {
  state: loadStored() || seed(),

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Private mode or a read-only file: the site keeps working in memory.
    }
  },

  reset() {
    this.state = seed();
    this.save();
  },

  incomeTotal() {
    return INCOME_SOURCES.reduce((sum, s) => sum + s.amount, 0);
  },

  savingsPlan() {
    return SAVINGS_PLAN;
  },

  // Spending only: the savings transfer is saving, not spending.
  spending() {
    return this.state.transactions.filter((t) => t.category !== 'savings');
  },

  spentTotal() {
    return this.spending().reduce((sum, t) => sum + t.amount, 0);
  },

  savedTotal() {
    return this.state.transactions
      .filter((t) => t.category === 'savings')
      .reduce((sum, t) => sum + t.amount, 0);
  },

  leftToAllocate() {
    return this.incomeTotal() - this.spentTotal() - this.savedTotal();
  },

  budgetTotal() {
    return CATEGORIES.reduce((sum, c) => sum + (this.state.budgets[c.id] ?? c.budget), 0);
  },

  spentByCategory() {
    const out = {};
    for (const c of CATEGORIES) out[c.id] = 0;
    for (const t of this.spending()) {
      if (out[t.category] !== undefined) out[t.category] += t.amount;
    }
    return out;
  },

  topCategories(limit = 5) {
    const spent = this.spentByCategory();
    return CATEGORIES.map((c) => ({ ...c, spent: spent[c.id] || 0 }))
      .sort((a, b) => b.spent - a.spent)
      .slice(0, limit);
  },

  biggestTransactions(limit = 5) {
    return [...this.spending()].sort((a, b) => b.amount - a.amount).slice(0, limit);
  },

  addTransaction({ date, merchant, category, amount, note }) {
    const id = 'u' + Date.now().toString(36);
    this.state.transactions.push({ id, date, merchant, category, amount: Number(amount), note: note || '' });
    this.state.transactions.sort((a, b) => (a.date < b.date ? 1 : -1));
    this.save();
    return id;
  },

  deleteTransaction(id) {
    this.state.transactions = this.state.transactions.filter((t) => t.id !== id);
    this.save();
  },

  setBudget(categoryId, amount) {
    this.state.budgets[categoryId] = Math.max(0, Number(amount) || 0);
    this.save();
  },

  addToGoal(goalId, amount) {
    const goal = this.state.goals.find((g) => g.id === goalId);
    if (!goal) return;
    goal.saved = Math.min(goal.target, goal.saved + Math.max(0, Number(amount) || 0));
    this.save();
  },

  addGoal(name, target) {
    const id = 'g' + Date.now().toString(36);
    this.state.goals.push({ id, name, detail: 'Added by the household', saved: 0, target: Number(target) || 0, color: '#2f6b4f' });
    this.save();
    return id;
  },
};

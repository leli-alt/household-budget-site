// Hearth Budget — the router and the wiring.
// Hash routes (#/, #/planner, #/expenses, #/goals, #/insights) so every page
// is reached by a link and the back button works. All controls are wired here
// with event delegation, so a re-render never loses a handler.

import { VIEWS } from './views.js';
import { store } from './store.js';

const app = document.getElementById('app');
let expenseFilter = 'all';

function currentRoute() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1).split('?')[0] || '/';
  return VIEWS[path] ? path : '/';
}

function render() {
  const route = currentRoute();
  const view = VIEWS[route];
  app.innerHTML = route === '/expenses' ? view(expenseFilter) : view();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + route);
  });
  window.scrollTo(0, 0);
}

function rerenderKeepScroll() {
  const y = window.scrollY;
  render();
  window.scrollTo(0, y);
}

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (form.id === 'add-expense') {
    event.preventDefault();
    const data = new FormData(form);
    store.addTransaction({
      date: data.get('date'),
      merchant: data.get('merchant').trim(),
      category: data.get('category'),
      amount: data.get('amount'),
      note: data.get('note').trim(),
    });
    expenseFilter = 'all';
    window.location.hash = '#/expenses';
    render();
  }
  if (form.id === 'add-goal') {
    event.preventDefault();
    const data = new FormData(form);
    store.addGoal(data.get('name').trim(), data.get('target'));
    render();
  }
  if (form.classList.contains('goal-form')) {
    event.preventDefault();
    const data = new FormData(form);
    store.addToGoal(form.dataset.goal, data.get('amount'));
    form.reset();
    rerenderKeepScroll();
  }
});

document.addEventListener('click', (event) => {
  const del = event.target.closest('[data-delete]');
  if (del) {
    store.deleteTransaction(del.dataset.delete);
    render();
    return;
  }
  const chip = event.target.closest('[data-filter]');
  if (chip) {
    expenseFilter = chip.dataset.filter;
    render();
  }
});

document.addEventListener('change', (event) => {
  const input = event.target.closest('[data-budget]');
  if (input) {
    store.setBudget(input.dataset.budget, input.value);
    rerenderKeepScroll();
  }
});

document.getElementById('reset-data').addEventListener('click', () => {
  store.reset();
  expenseFilter = 'all';
  window.location.hash = '#/';
  render();
});

window.addEventListener('hashchange', render);
render();

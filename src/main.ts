import { addTodo, countActive, filterTodos, removeTodo, toggleTodo } from './todos.ts';
import { renderCount, renderLatest, renderTodos } from './render.ts';
import type { Filter, Todo } from './types.ts';

const form = document.querySelector('form');
const input = document.querySelector('input');
const list = document.querySelector('ul');
const count = document.querySelector('#todo-count');
const latest = document.querySelector('#todo-latest');

if (!form || !input || !list || !count || !latest) {
  throw new Error('Sidan saknar ett element som appen behöver');
}

const filters: Filter[] = ['all', 'active', 'done'];

let todos: Todo[] = [
  { id: crypto.randomUUID(), text: 'Handla mjölk', done: false },
  { id: crypto.randomUUID(), text: 'Plugga TypeScript', done: true },
  { id: crypto.randomUUID(), text: 'Ring mormor', done: false },
];
let currentFilter: Filter = 'all';

const update = (nextTodos: Todo[]): void => {
  todos = nextTodos;
  render();
};

const render = (): void => {
  renderLatest(latest, todos);
  renderCount(count, countActive(todos));
  renderTodos(list, filterTodos(todos, currentFilter), {
    onToggle: (id) => update(toggleTodo(todos, id)),
    onRemove: (id) => update(removeTodo(todos, id)),
  });

  for (const filter of filters) {
    const button = document.querySelector(`#filter-${filter}`);
    button?.classList.toggle('active', filter === currentFilter);
  }
};

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  update(addTodo(todos, text));
  form.reset();
  input.focus();
});

for (const filter of filters) {
  document.querySelector(`#filter-${filter}`)?.addEventListener('click', () => {
    currentFilter = filter;
    render();
  });
}

render();

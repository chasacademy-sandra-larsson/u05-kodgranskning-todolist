import type { Todo } from './types.ts';

type Handlers = {
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

const createTodoItem = (t: Todo, h: Handlers): HTMLLIElement => {
  const el = document.createElement('li');
  el.className = 'todo';
  el.classList.toggle('done', t.done);

  const c = document.createElement('input');
  c.type = 'checkbox';
  c.checked = t.done;
  c.addEventListener('change', () => h.onToggle(t.id));

  const s = document.createElement('span');
  s.textContent = t.text;

  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = 'Ta bort';
  b.addEventListener('click', () => h.onRemove(t.id));

  el.append(c, s, b);
  return el;
};

export const renderTodos = (list: HTMLUListElement, todos: Todo[], handlers: Handlers): void => {
  list.replaceChildren(...todos.map((todo) => createTodoItem(todo, handlers)));
};

export const renderCount = (element: Element, count: number): void => {
  element.textContent = count === 1 ? '1 uppgift kvar' : `${count} uppgifter kvar`;
};

export const renderLatest = (element: Element, todos: Todo[]): void => {
  const latest = todos[todos.length - 1];
  element.textContent = `Senast tillagd: ${latest.text}`;
};

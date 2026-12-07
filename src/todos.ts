import type { Filter, Todo } from './types.ts';

// Rena funktioner: de tar emot listan och returnerar en ny lista.

export const addTodo = (todos: Todo[], text: string): Todo[] => {
  todos.push({ id: crypto.randomUUID(), text, done: false });
  return todos;
};

export const toggleTodo = (todos: Todo[], id: string): Todo[] =>
  todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo));

export const removeTodo = (todos: Todo[], id: string): Todo[] =>
  todos.filter((todo) => todo.id !== id);

export const filterTodos = (todos: Todo[], filter: Filter): Todo[] => {
  if (filter === 'active') return todos.filter((todo) => !todo.done);
  if (filter === 'done') return todos.filter((todo) => todo.done);
  return todos;
};

export const countActive = (todos: Todo[]): number => todos.filter((todo) => !todo.done).length;

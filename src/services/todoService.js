const KEY = "todos";

export const getTodos = () => {
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const saveTodos = (todos) => {
  localStorage.setItem(KEY, JSON.stringify(todos));
};

export const getTodoById = (id) => {
  return getTodos().find((t) => t.id === id);
};

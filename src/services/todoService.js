const STORAGE_KEY = "todos";

const delay = (ms = 500) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const getTodos = async () => {
  await delay();

  const data = localStorage?.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveTodos = async (todos) => {
  await delay();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  return todos;
};


export const getTodoById = async (id) => {
  const todos = await getTodos();
  return todos.find((t) => t.id === id);
};


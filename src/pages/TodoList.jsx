import { useEffect, useState } from "react";
import { getTodos, saveTodos } from "../services/todoService";
import { Link } from "react-router-dom";
import TodoCard from "../components/TodoCard";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const fetchTodos = async () => {
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (error) {
      alert("Failed to fetch todos");
    } finally {
      setLoading(false);
    }
  };

  fetchTodos();
}, []);


  const deleteTodo = async (id) => {
  if (!window.confirm("Delete this todo?")) return;

  const updated = todos.filter((t) => t.id !== id);
  await saveTodos(updated);
  setTodos(updated);
};

const toggleStatus = async (id) => {
  const updated = todos.map((t) =>
    t.id === id
      ? { ...t, status: t.status === "pending" ? "completed" : "pending" }
      : t
  );

  await saveTodos(updated);
  setTodos(updated);
};


  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-black">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-3xl font-bold text-black">My Todos</h1>

        <Link
          to="/todos/create"
          className="border border-black px-6 py-2 rounded-full hover:bg-black hover:text-white transition"
        >
          Create Todo
        </Link>
      </div>

      {/* Todo Grid */}
      {todos.length === 0 ? (
        <p className="text-gray-500 text-center">
          No todos found. Create your first one.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {todos.map((todo) => (
            <TodoCard
              key={todo.id}
              todo={todo}
              onDelete={deleteTodo}
              onToggle={toggleStatus}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TodoList;

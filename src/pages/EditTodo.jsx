import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getTodos, saveTodos, getTodoById } from "../services/todoService";
import TodoForm from "../components/TodoForm";

const EditTodo = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTodo = async () => {
      try {
        const data = await getTodoById(id);
        setTodo(data);
      } catch (error) {
        alert("Failed to load todo");
      } finally {
        setLoading(false);
      }
    };

    fetchTodo();
  }, [id]);

  const handleUpdate = async (data) => {
    try {
      const todos = await getTodos();

      const updatedTodos = todos.map((t) =>
        t.id === id ? { ...t, ...data } : t
      );

      await saveTodos(updatedTodos);
      navigate("/todos");
    } catch (error) {
      alert("Failed to update todo");
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-black">
        Loading...
      </div>
    );
  }

  if (!todo) {
    return (
      <div className="h-screen flex items-center justify-center text-black">
        Todo not found
      </div>
    );
  }

  return <TodoForm initialData={todo} onSubmit={handleUpdate} />;
};

export default EditTodo;

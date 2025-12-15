import { useEffect, useState } from "react";
import TodoForm from "../components/TodoForm";
import { getTodos, saveTodos } from "../services/todoService";
import { useNavigate } from "react-router-dom";

const CreateTodo = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-black">
        Loading...
      </div>
    );
  }

  const handleCreate = async (data) => {
    try {
      const todos = await getTodos(); // ✅ await here

      const updatedTodos = [
        ...todos,
        { id: Date.now().toString(), ...data },
      ];

      await saveTodos(updatedTodos); // ✅ await save
      navigate("/todos");
    } catch (error) {
      alert("Failed to create todo");
    }
  };

  return <TodoForm onSubmit={handleCreate} />;
};

export default CreateTodo;

import { useEffect, useState } from "react";
import TodoForm from "../components/TodoForm";
import { getTodos, saveTodos } from "../services/todoService";
import { useNavigate } from "react-router-dom";

const CreateTodo = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      setTimeout(() => {
        setLoading(false);
      }, 500);
    }, []);
  
if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-black">
        Loading...
      </div>
    );
  }

  const handleCreate = (data) => {
    const todos = getTodos();
    todos.push({ id: Date.now().toString(), ...data });
    saveTodos(todos);
    navigate("/todos");
  };

  return <TodoForm onSubmit={handleCreate} />;
};

export default CreateTodo;

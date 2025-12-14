import { useParams, useNavigate } from "react-router-dom";
import { getTodos, saveTodos, getTodoById } from "../services/todoService";
import TodoForm from "../components/TodoForm";

const EditTodo = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const todo = getTodoById(id);

  const handleUpdate = (data) => {
    const updated = getTodos().map((t) =>
      t.id === id ? { ...t, ...data } : t
    );
    saveTodos(updated);
    navigate("/todos");
  };

  return <TodoForm initialData={todo} onSubmit={handleUpdate} />;
};

export default EditTodo;

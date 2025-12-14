import { Link } from "react-router-dom";

const TodoCard = ({ todo, onDelete, onToggle }) => {
  return (
    <div className="w-full max-w-sm bg-white border border-black rounded-2xl p-5 space-y-4">
      {/* Image */}
      {todo.image && (
        <img
          src={todo.image}
          alt={todo.title}
          className="w-full h-48 object-fit border border-black rounded-xl"
        />
      )}

      {/* Title */}
      <h3 className="text-2xl font-semibold text-black">
        {todo.title}
      </h3>

      {/* Status Badge */}
      <span
        className={`inline-block px-4 py-1 text-sm border rounded-full
          ${
            todo.status === "completed"
              ? "border-black text-black"
              : "border-gray-400 text-gray-600"
          }`}
      >
        {todo.status}
      </span>

      {/* Actions */}
      <div className="flex flex-wrap gap-3 pt-3">
        <button
          onClick={() => onToggle(todo.id)}
          className="border border-black px-4 py-1 rounded-full hover:bg-black hover:text-white transition"
        >
          Mark {todo.status === "pending" ? "Completed" : "Pending"}
        </button>

        <Link
          to={`/todos/${todo.id}/edit`}
          className="border border-black px-4 py-1 rounded-full hover:bg-black hover:text-white transition"
        >
          Edit
        </Link>

        <button
          onClick={() => onDelete(todo.id)}
          className="border border-black px-4 py-1 rounded-full hover:bg-black hover:text-white transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoCard;

import { useTodo } from "../hooks/useTodo";
import type { TodoType } from "../type";

type SingleTodoProp = {
  onRemove: () => void;
  todo: TodoType;
};

const SingleTodo = ({ onRemove, todo }: SingleTodoProp) => {
  const { setEditTodo } = useTodo();

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white shadow-md rounded-xl p-4 border border-gray-200 hover:shadow-lg transition duration-200">
      <div className="flex flex-col gap-1">
        <p className="text-gray-500 text-sm">{todo.id}</p>
        <p className="text-gray-700 font-medium">{todo.activity}</p>
        <p className="text-sm text-gray-400">{todo.date}</p>
      </div>

      <div className="flex gap-3 mt-3 sm:mt-0">
        <button
          onClick={() => setEditTodo(todo)}
          className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-semibold text-sm transition duration-200"
        >
          Edit
        </button>

        <button
          onClick={onRemove}
          className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-semibold text-sm transition duration-200"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default SingleTodo;

import { useEffect, useState, type FormEvent } from "react";
import { useTodo } from "../hooks/useTodo";
import type { TodoType } from "../type";

const AddTodoItems = () => {
  const { addTodo, editTodo, setEditTodo, updatedTodo } = useTodo();
  const [activity, setActivity] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (editTodo) {
      setActivity(editTodo.activity);
      setDate(editTodo.date);
    } else {
      setActivity("");
      setDate("");
    }
  }, [editTodo]);

  const handleData = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!activity.trim() || !date.trim()) {
      alert("Please fill all fields");
      return;
    }

    if (editTodo) {
      updatedTodo({ ...editTodo, activity, date });
    } else {
      const newTodos: TodoType = {
        id: crypto.randomUUID().toString(),
        activity,
        date,
      };
      addTodo(newTodos);
      setActivity("");
      setDate("");
    }
  };

  return (
    <form
      onSubmit={handleData}
      className="flex flex-col gap-4 bg-white p-6 rounded-2xl shadow-md w-full max-w-md mx-auto"
    >
      <input
        type="text"
        value={activity}
        onChange={(e) => setActivity(e.target.value)}
        placeholder="Enter activity"
        className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="flex gap-3">
        <button
          type="submit"
          className={`flex-1 py-2 rounded-lg text-white font-semibold transition duration-200 ${
            editTodo
              ? "bg-blue-500 hover:bg-blue-600"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {editTodo ? "Update" : "Add"}
        </button>

        {editTodo && (
          <button
            type="button"
            onClick={() => setEditTodo(null)}
            className="flex-1 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-semibold transition duration-200"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default AddTodoItems;

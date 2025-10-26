import { useTodo } from "../hooks/useTodo";
import SingleTodo from "./SingleTodo";

const TodoList = () => {
  const { todos, removeTodo } = useTodo();

  return (
    <div className="w-full max-w-2xl mx-auto mt-6 space-y-4">
      {todos.length > 0 ? (
        todos.map((todoData) => (
          <SingleTodo
            key={todoData.id}
            todo={todoData}
            onRemove={() => removeTodo(todoData.id)}
          />
        ))
      ) : (
        <p className="text-center text-gray-500 font-medium py-6">
          No todos yet. Add a new one!
        </p>
      )}
    </div>
  );
};

export default TodoList;

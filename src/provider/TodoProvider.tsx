import { useEffect, useReducer, useState, type ReactNode } from "react";
import { todoContext } from "../context/UseTodoContext";
import type { TodoType } from "../type";

type TodoProviderProp = {
  children: ReactNode;
};

type Action =
  | { type: "ADD_TODO"; payload: TodoType }
  | { type: "REMOVE_TODO"; payload: string }
  | { type: "UPDATED_TODO"; payload: TodoType };

const reducerTodo = (currentTodo: TodoType[], action: Action): TodoType[] => {
  switch (action.type) {
    case "ADD_TODO":
      return [action.payload, ...currentTodo];

    case "REMOVE_TODO":
      return currentTodo.filter((todo) => todo.id !== action.payload);

    case "UPDATED_TODO":
      return currentTodo.map((todo) =>
        todo.id === action.payload.id ? action.payload : todo
      );

    default:
      return currentTodo;
  }
};
const getDataFromLocalStorage = () => {
  const data = window.localStorage.getItem("myTodo");

  if (!data) return [];

  try {
    return JSON.parse(data) as TodoType[];
  } catch {
    return [];
  }
};

const TodoProvider = ({ children }: TodoProviderProp) => {
  const initialState = getDataFromLocalStorage();
  const [todos, dispatchTodo] = useReducer(reducerTodo, initialState);
  const [editTodo, setEditTodo] = useState<TodoType | null>(null);

  const addTodo = (todo: TodoType) => {
    dispatchTodo({ type: "ADD_TODO", payload: todo });
  };

  const removeTodo = (id: string) => {
    dispatchTodo({ type: "REMOVE_TODO", payload: id });
  };

  const updatedTodo = (todo: TodoType) => {
    dispatchTodo({ type: "UPDATED_TODO", payload: todo });
  };
  useEffect(() => {
    window.localStorage.setItem("myTodo", JSON.stringify(todos));
  }, [todos]);

  return (
    <todoContext.Provider
      value={{ addTodo, removeTodo, updatedTodo, todos, editTodo, setEditTodo }}
    >
      {children}
    </todoContext.Provider>
  );
};

export default TodoProvider;

import { useContext } from "react";
import { todoContext } from "../context/UseTodoContext";

export const useTodo = () => {
  const context = useContext(todoContext);
  if (!context) {
    throw new Error("useTodo must be in todoContext Provider");
  }

  return context;
};

import { createContext } from "react";
import type { TodoContextType } from "../type";

export const todoContext = createContext<TodoContextType | null>(null);

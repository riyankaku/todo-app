export type TodoType = {
  id: string;
  date: string;
  activity: string;
};

export type TodoContextType = {
  todos: TodoType[];
  addTodo: (todo: TodoType) => void;
  removeTodo: (id: string) => void;
  updatedTodo: (todo: TodoType) => void;

  editTodo: TodoType | null;
  setEditTodo: (todo: TodoType | null) => void;
};

import TodoProvider from "../provider/TodoProvider";
import AddTodoItems from "./AddTodoItems";
import TodoList from "./TodoList";

const Container = () => {
  return (
    <TodoProvider>
      <AddTodoItems />
      <TodoList />
    </TodoProvider>
  );
};

export default Container;

import { useTodo } from "../contexts/TodoContext";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const { state } = useTodo();

  return (
    <div>
      {state.todos.length === 0 && <p className="flex items-center h-[320px] w-full justify-center text-white font-semibold text-[20px]">No todos yet :(</p>}
      {state.todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;

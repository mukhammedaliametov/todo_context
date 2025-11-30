import { TodoProvider } from "./contexts/TodoContext";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

const App = () => {
  return (
    <TodoProvider>
      <div style={{ width: "400px", margin: "50px auto" }}>
        <h2 className="text-center text-3xl text-white my-[20px]">Todo List</h2>
        <TodoForm />
        <TodoList />
      </div>
    </TodoProvider>
  );
};

export default App;

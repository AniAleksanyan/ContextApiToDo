import "./App.css";
import Todo from "./components/Todo";
import { useContext } from "react";
import { TodoContext } from "./context/ToDoContext.tsx";

function App() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error("App must be used within TodoProvider");

  const { text, todos, changeText, handleSubmit } = ctx;

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input value={text} onChange={changeText} />
        <button type="submit">+</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <Todo key={todo.id} todo={todo} />
        ))}
      </ul>
    </>
  );
}

export default App;
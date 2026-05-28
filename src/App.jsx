import { useState } from "react";
import TodoItem from "./components/TodoItem";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  const deleteTodo = (id) => {
    const filtered = todos.filter(
      (todo) => todo.id !== id
    );

    setTodos(filtered);
  };

  const toggleComplete = (id) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          completed: !todo.completed,
        };
      }

      return todo;
    });

    setTodos(updatedTodos);
  };

  return (
    <div className="container">
      <h1>Todo List Nadhif</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="Tambah tugas..."
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
        />

        <button onClick={addTodo}>
          Tambah
        </button>
      </div>

      {todos.length === 0 ? (
        <p className="empty">
          Belum ada tugas
        </p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onDelete={deleteTodo}
            onToggle={toggleComplete}
          />
        ))
      )}
    </div>
  );
}

export default App;
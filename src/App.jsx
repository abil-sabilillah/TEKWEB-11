import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./index.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all"); // 'all' | 'active' | 'completed'

  const handleAddTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos((prevTodos) => [...prevTodos, newTodo]);
  };

  const handleToggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const totalCount = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <main className="app-container">
      <h1>Aplikasi To-Do List</h1>

      <TodoForm onAddTodo={handleAddTodo} />

      <div className="stats-bar">
        <span>Total tugas: <strong>{totalCount}</strong></span>
        <span>Tugas selesai: <strong>{completedCount}</strong></span>
      </div>

      <div className="filter-group" role="group" aria-label="Filter tugas">
        <button
          type="button"
          className={filter === "all" ? "filter-btn active" : "filter-btn"}
          onClick={() => setFilter("all")}
        >
          Semua
        </button>
        <button
          type="button"
          className={filter === "active" ? "filter-btn active" : "filter-btn"}
          onClick={() => setFilter("active")}
        >
          Aktif
        </button>
        <button
          type="button"
          className={filter === "completed" ? "filter-btn active" : "filter-btn"}
          onClick={() => setFilter("completed")}
        >
          Selesai
        </button>
      </div>

      {todos.length === 0 ? (
        <TodoList
          todos={[]}
          onToggleTodo={handleToggleTodo}
          onDeleteTodo={handleDeleteTodo}
        />
      ) : filteredTodos.length === 0 ? (
        <p className="empty-message">
          Tidak ada tugas pada filter "{filter === "active" ? "Aktif" : "Selesai"}".
        </p>
      ) : (
        <TodoList
          todos={filteredTodos}
          onToggleTodo={handleToggleTodo}
          onDeleteTodo={handleDeleteTodo}
        />
      )}
    </main>
  );
}

export default App;
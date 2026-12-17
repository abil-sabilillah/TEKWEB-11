import { useState } from "react";

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedText = text.trim();
    if (!trimmedText) {
      setError("Tugas tidak boleh kosong!");
      return;
    }

    onAddTodo(trimmedText);
    setText("");
    setError("");
  };

  const handleChange = (e) => {
    setText(e.target.value);
    if (error && e.target.value.trim()) {
      setError("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="form-row">
        <input
          type="text"
          value={text}
          onChange={handleChange}
          placeholder="Tulis tugas baru..."
          aria-label="Tulis tugas baru"
        />
        <button type="submit">Tambah</button>
      </div>

      {error && <p className="error-message">{error}</p>}
    </form>
  );
}

export default TodoForm;
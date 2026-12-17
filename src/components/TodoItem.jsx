function TodoItem({ todo, onToggleTodo, onDeleteTodo }) {
  return (
    <li className="todo-item">
      <label className="todo-label">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleTodo(todo.id)}
        />
        <span className={todo.completed ? "todo-text completed" : "todo-text"}>
          {todo.text}
        </span>
      </label>

      <button
        type="button"
        className="delete-btn"
        onClick={() => onDeleteTodo(todo.id)}
      >
        Hapus
      </button>
    </li>
  );
}

export default TodoItem;
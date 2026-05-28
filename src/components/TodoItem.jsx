function TodoItem({
  todo,
  onDelete,
  onToggle,
}) {
  return (
    <div className="todo-item">
      <div className="left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() =>
            onToggle(todo.id)
          }
        />

        <span
          className={
            todo.completed
              ? "completed"
              : ""
          }
        >
          {todo.text}
        </span>
      </div>

      <button
        onClick={() => onDelete(todo.id)}
      >
        Hapus
      </button>
    </div>
  );
}

export default TodoItem;
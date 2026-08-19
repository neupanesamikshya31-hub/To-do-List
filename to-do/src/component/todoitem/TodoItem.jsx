function TodoItem({
  todo,
  onToggle,
  onEdit,
  onDelete,
}) {
  return (
    <div className="card border-0 shadow-sm mb-3 rounded-4">

      <div className="card-body p-3 p-md-4">

        <div className="d-flex align-items-center justify-content-between gap-3">

          <div className="d-flex align-items-center gap-3 flex-grow-1">

            <input
              type="checkbox"
              className="form-check-input flex-shrink-0"
              checked={todo.completed}
              onChange={() => onToggle(todo)}
              style={{
                width: "20px",
                height: "20px",
              }}
            />

            <div className="flex-grow-1">

              <h6
                className={`fw-semibold mb-1 ${
                  todo.completed
                    ? "text-decoration-line-through text-secondary"
                    : ""
                }`}
              >
                {todo.title}
              </h6>

              <small
                style={{
                  color: "#6EA8D7",
                }}
              >
                {todo.completed
                  ? "Completed"
                  : "Pending"}
              </small>

            </div>

          </div>

          <div className="d-flex gap-2">

            <button
              className="btn btn-sm"
              style={{
                backgroundColor: "#EAF4FF",
                color: "#2563A6",
              }}
              onClick={() => onEdit(todo)}
            >
              Edit
            </button>

            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => onDelete(todo.id)}
            >
              Delete
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default TodoItem;
import TodoItem from "../todoitem/TodoItem";

function TodoList({
  todos,
  onToggle,
  onEdit,
  onDelete,
}) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-5">

        <div
          className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
          style={{
            width: "70px",
            height: "70px",
          }}
        >
          <span className="fs-2">✓</span>
        </div>

        <h5 className="fw-semibold">
          No tasks yet
        </h5>

        <p className="text-secondary mb-0">
          Add your first task above and start being productive.
        </p>

      </div>
    );
  }

  return (
    <div>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TodoList;
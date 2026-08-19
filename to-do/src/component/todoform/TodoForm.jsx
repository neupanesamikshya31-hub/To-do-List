import { useEffect, useState } from "react";

function TodoForm({
  onAdd,
  editingTodo,
  onUpdate,
  onCancel,
}) {
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
    } else {
      setTitle("");
    }
  }, [editingTodo]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) {
      return;
    }

    if (editingTodo) {
      onUpdate(editingTodo.id, title.trim());
    } else {
      onAdd(title.trim());
    }

    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4">

      <label className="form-label fw-semibold">
        {editingTodo ? "Edit your task" : "Add a new task"}
      </label>

      <div className="input-group input-group-lg">

        <input
          type="text"
          className="form-control"
          placeholder="What do you need to accomplish?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          type="submit"
          className="btn px-4 text-white"
          style={{
            backgroundColor: "#6EA8D7",
          }}
        >
          {editingTodo ? "Update" : "Add Task"}
        </button>

      </div>

      {editingTodo && (
        <button
          type="button"
          className="btn btn-link btn-sm text-secondary p-0 mt-2"
          onClick={onCancel}
        >
          Cancel editing
        </button>
      )}

    </form>
  );
}

export default TodoForm;
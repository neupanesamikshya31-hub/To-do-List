const API_URL = `${import.meta.env.VITE_FIREBASE_DATABASE_URL}/todos`;

// GET
export async function getTodos() {
  const response = await fetch(`${API_URL}.json`);

  if (!response.ok) {
    throw new Error("Failed to get todos");
  }

  const data = await response.json();

  if (!data) {
    return [];
  }

  return Object.entries(data).map(([id, todo]) => ({
    id,
    ...todo,
  }));
}

// POST
export async function addTodo(todo) {
  const response = await fetch(`${API_URL}.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(todo),
  });

  if (!response.ok) {
    throw new Error("Failed to add todo");
  }

  const data = await response.json();

  return {
    id: data.name,
    ...todo,
  };
}

// PATCH
export async function updateTodo(id, data) {
  const response = await fetch(`${API_URL}/${id}.json`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to update todo");
  }

  return {
    id,
    ...data,
  };
}

// DELETE
export async function deleteTodo(id) {
  const response = await fetch(`${API_URL}/${id}.json`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete todo");
  }

  return id;
}
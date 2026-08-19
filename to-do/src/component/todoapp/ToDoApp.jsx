import { useEffect, useState } from "react";
import TodoForm from "../todoform/TodoForm";
import TodoList from "../todolist/TodoList";

import {
  getTodos,
  addTodo,
  updateTodo,
  deleteTodo,
} from "../../services/todoApi";

function ToDoApp() {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);

  // GET API
  useEffect(() => {
    loadTodos();
  }, []);

  async function loadTodos() {
    try {
      const data = await getTodos();

      console.log("GET API Response:", data);

      setTodos(data);
    } catch (error) {
      console.error("GET API Error:", error);
    }
  }

  // POST API
  async function handleAddTodo(title) {
    try {
      const newTodo = await addTodo({
        title: title,
        completed: false,
      });

      console.log("POST API Response:", newTodo);

      setTodos((oldTodos) => [...oldTodos, newTodo]);
    } catch (error) {
      console.error("POST API Error:", error);
    }
  }

  // PATCH API - Edit title
  async function handleUpdateTodo(id, title) {
    try {
      const updated = await updateTodo(id, {
        title: title,
      });

      console.log("PATCH Edit API Response:", updated);

      setTodos((oldTodos) =>
        oldTodos.map((todo) =>
          todo.id === id
            ? { ...todo, ...updated }
            : todo
        )
      );

      setEditingTodo(null);
    } catch (error) {
      console.error("PATCH Edit API Error:", error);
    }
  }

  // PATCH API - Complete/Pending
  async function handleToggle(todo) {
    try {
      const updated = await updateTodo(todo.id, {
        completed: !todo.completed,
      });

      console.log("PATCH Toggle API Response:", updated);

      setTodos((oldTodos) =>
        oldTodos.map((item) =>
          item.id === todo.id
            ? { ...item, ...updated }
            : item
        )
      );
    } catch (error) {
      console.error("PATCH Toggle API Error:", error);
    }
  }

  // DELETE API
  async function handleDelete(id) {
    try {
      await deleteTodo(id);

      console.log("DELETE API Success:", id);

      setTodos((oldTodos) =>
        oldTodos.filter((todo) => todo.id !== id)
      );
    } catch (error) {
      console.error("DELETE API Error:", error);
    }
  }

  const totalTodos = todos.length;

  const completedTodos = todos.filter(
    (todo) => todo.completed
  ).length;

  const pendingTodos = totalTodos - completedTodos;

  return (
    <div
      className="min-vh-100 py-5"
      style={{ backgroundColor: "#EAF4FF" }}
    >
      <div className="container">

        <div className="text-center mb-5">

          <div
            className="d-inline-block px-3 py-2 rounded-pill mb-3"
            style={{
              backgroundColor: "#D6EBFF",
              color: "#2563A6",
            }}
          >
            <small className="fw-semibold">
              TASK MANAGER
            </small>
          </div>

          <h1 className="fw-bold display-5 text-dark">
            My To-Do List
          </h1>

          <p className="text-secondary fs-5">
            Stay organized. Get things done.
          </p>

        </div>

        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">

            <div className="card border-0 shadow-lg rounded-4">

              <div className="card-body p-4 p-md-5">

                <TodoForm
                  onAdd={handleAddTodo}
                  editingTodo={editingTodo}
                  onUpdate={handleUpdateTodo}
                  onCancel={() => setEditingTodo(null)}
                />

                <div className="row g-3 mb-4">

                  <div className="col-4">
                    <div className="bg-light rounded-4 p-3 text-center">
                      <h3 className="fw-bold mb-1">
                        {totalTodos}
                      </h3>

                      <small className="text-secondary">
                        Total
                      </small>
                    </div>
                  </div>

                  <div className="col-4">
                    <div
                      className="rounded-4 p-3 text-center"
                      style={{
                        backgroundColor: "#EAF4FF",
                      }}
                    >
                      <h3
                        className="fw-bold mb-1"
                        style={{ color: "#2563A6" }}
                      >
                        {pendingTodos}
                      </h3>

                      <small className="text-secondary">
                        Pending
                      </small>
                    </div>
                  </div>

                  <div className="col-4">
                    <div
                      className="rounded-4 p-3 text-center"
                      style={{
                        backgroundColor: "#EAF4FF",
                      }}
                    >
                      <h3
                        className="fw-bold mb-1"
                        style={{ color: "#2563A6" }}
                      >
                        {completedTodos}
                      </h3>

                      <small className="text-secondary">
                        Completed
                      </small>
                    </div>
                  </div>

                </div>

                <div className="d-flex justify-content-between align-items-center mb-3">

                  <h5 className="fw-bold mb-0">
                    Your Tasks
                  </h5>

                  {totalTodos > 0 && (
                    <span className="badge bg-light text-secondary border">
                      {totalTodos} tasks
                    </span>
                  )}

                </div>

                <TodoList
                  todos={todos}
                  onToggle={handleToggle}
                  onEdit={setEditingTodo}
                  onDelete={handleDelete}
                />

              </div>
            </div>

            <p className="text-center text-secondary mt-4 small">
              Your tasks are securely saved with Firebase
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default ToDoApp;
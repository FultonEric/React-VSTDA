import React, { useState } from "react";
import "./App.css";

function App() {
  // State for todos and inputs
  const [todos, setTodos] = useState([]);
  const [newText, setNewText] = useState("");
  const [newPriority, setNewPriority] = useState("1");

  // Helper to map priority number to CSS class
  const getPriorityClass = (priority) => {
    if (priority === "1") return "priority-high";
    if (priority === "2") return "priority-medium";
    return "priority-low";
  };

  // Add a new todo
  const addTodo = () => {
    if (!newText) return;
    const todo = {
      id: Date.now(),
      text: newText,
      priority: newPriority,
      isEditing: false,
      completed: false,
    };
    setTodos([...todos, todo]);
    setNewText("");
    setNewPriority("1");
  };

  // Toggle edit mode for a todo
  const toggleEdit = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isEditing: !todo.isEditing } : todo
      )
    );
  };

  // Update a todo
  const updateTodo = (id, updatedText, updatedPriority) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, text: updatedText, priority: updatedPriority, isEditing: false }
          : todo
      )
    );
  };

  // Delete a todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Toggle completed
  const toggleCompleted = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-3">Very Simple Todo App</h1>

      {/* Add New Todo */}
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Add New Todo</h5>
          <div className="mb-3">
            <label className="form-label">I want to...</label>
            <textarea
              data-testid="create-todo-text"
              className="form-control"
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
            ></textarea>
          </div>
          <div className="mb-3">
            <label className="form-label">How much of a priority is this?</label>
            <select
              data-testid="create-todo-priority"
              className="form-select"
              value={newPriority}
              onChange={(e) => setNewPriority(e.target.value)}
            >
              <option value="1">High</option>
              <option value="2">Medium</option>
              <option value="3">Low</option>
            </select>
          </div>
          <button
            data-testid="create-todo"
            className="btn btn-primary"
            onClick={addTodo}
          >
            Add Todo
          </button>
        </div>
      </div>

      {/* View Todos */}
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">View Todos</h5>
          <ul className="list-group">
            {todos.map((todo) => (
              <li
                key={todo.id}
                data-testid="todo-item"
                className={`list-group-item ${getPriorityClass(todo.priority)}`}
              >
                {!todo.isEditing ? (
                  <div>
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleCompleted(todo.id)}
                      className="form-check-input me-2"
                    />
                    <span
                      style={{ textDecoration: todo.completed ? "line-through" : "none" }}
                    >
                      {todo.text}
                    </span>
                    <small className="text-muted ms-2">Priority: {todo.priority}</small>
                    <div className="mt-2">
                      <a
                        href="#edit"
                        data-testid="edit-todo"
                        className="me-3"
                        onClick={() => toggleEdit(todo.id)}
                      >
                        Edit
                      </a>
                      <a
                        href="#delete"
                        data-testid="delete-todo"
                        className="text-danger"
                        onClick={() => deleteTodo(todo.id)}
                      >
                        Delete
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="mt-2">
                    <textarea
                      data-testid="update-todo-text"
                      className="form-control mb-2"
                      defaultValue={todo.text}
                      onChange={(e) => (todo.text = e.target.value)}
                    ></textarea>
                    <select
                      data-testid="update-todo-priority"
                      className="form-select mb-2"
                      defaultValue={todo.priority}
                      onChange={(e) => (todo.priority = e.target.value)}
                    >
                      <option value="1">High</option>
                      <option value="2">Medium</option>
                      <option value="3">Low</option>
                    </select>
                    <button
                      data-testid="update-todo"
                      className="btn btn-primary btn-sm"
                      onClick={() => updateTodo(todo.id, todo.text, todo.priority)}
                    >
                      Save
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
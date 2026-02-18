import { useState, useEffect, useCallback } from "react";
import type { Task, CreateTaskInput } from "./types/task";
import { tasksApi } from "./services/api";
import { TaskList } from "./components/TaskList";
import { TaskForm } from "./components/TaskForm";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);
  const [showForm, setShowForm] = useState(false);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await tasksApi.getAll();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreateTask = async (input: CreateTaskInput) => {
    setError("");

    try {
      await tasksApi.create(input);
      await fetchTasks();
      setShowForm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create task");
    }
  };

  const handleUpdateTask = async (input: CreateTaskInput) => {
    if (!editingTask) {
      return;
    }

    setError("");

    try {
      await tasksApi.update(editingTask.id, input);
      await fetchTasks();
      setEditingTask(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update task");
    }
  };

  const handleDeleteTask = async () => {
    if (!deletingTask) {
      return;
    }

    setError("");

    try {
      await tasksApi.delete(deletingTask.id);
      await fetchTasks();
      setDeletingTask(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete task");
    }
  };

  const handleToggleTask = async (task: Task) => {
    setError("");

    try {
      await tasksApi.toggle(task.id);
      await fetchTasks();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to toggle task");
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-banner" role="alert">
            {error}
            <button
              type="button"
              onClick={() => setError("")}
              aria-label="Dismiss"
            >
              ×
            </button>
          </div>
        )}

        {loading ? (
          <p className="loading">Loading tasks...</p>
        ) : (
          <TaskList
            tasks={tasks}
            onEdit={setEditingTask}
            onDelete={setDeletingTask}
            onToggle={handleToggleTask}
          />
        )}

        {!showForm && !editingTask && (
          <button
            type="button"
            className="add-task-btn"
            onClick={() => setShowForm(true)}
          >
            + Add Task
          </button>
        )}

        {(showForm || editingTask) && (
          <div className="form-section">
            <h2>{editingTask ? "Edit Task" : "New Task"}</h2>
            <TaskForm
              onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
              onCancel={() => {
                setShowForm(false);
                setEditingTask(null);
              }}
              initialTask={editingTask}
            />
          </div>
        )}
      </main>

      {deletingTask && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-title"
        >
          <div className="modal">
            <h2 id="delete-title">Delete task?</h2>
            <p>"{deletingTask.title}" will be permanently removed.</p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-danger"
                onClick={handleDeleteTask}
              >
                Delete
              </button>
              <button type="button" onClick={() => setDeletingTask(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

import type { Task, CreateTaskInput, UpdateTaskInput } from "../types/task";

const API_BASE = "/api";

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || `Request failed: ${res.status}`);
  }

  return res.json();
}

export const tasksApi = {
  getAll: () => fetch(`${API_BASE}/tasks`).then(handleResponse<Task[]>),

  create: (task: CreateTaskInput) =>
    fetch(`${API_BASE}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(task),
    }).then(handleResponse<void>),

  update: (id: number, task: UpdateTaskInput) =>
    fetch(`${API_BASE}/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(task),
    }).then(handleResponse<void>),

  delete: (id: number) =>
    fetch(`${API_BASE}/tasks/${id}`, { method: "DELETE" }).then(
      handleResponse<void>,
    ),

  toggle: (id: number) =>
    fetch(`${API_BASE}/tasks/${id}/toggle`, { method: "PATCH" }).then(
      handleResponse<void>,
    ),
};

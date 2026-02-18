import { TaskModel } from "../entities/task";
import { NotFoundError } from "../errors/NotFoundError";

let tasks: TaskModel[] = [];

export const getAllTasks = async () => {
  return tasks;
};

export const createNewTask = async (
  task: Omit<TaskModel, "id" | "createdAt">,
) => {
  tasks.push({
    ...task,
    id: (tasks[tasks.length - 1]?.id || 0) + 1,
    createdAt: new Date(),
  });
};

export const updateTask = async (
  id: number,
  task: Omit<TaskModel, "id" | "createdAt">,
) => {
  const taskIndex = tasks.findIndex((t) => t.id === id);
  if (taskIndex === -1) {
    throw new NotFoundError(`Task with id ${id} not found`, "Task", id);
  }
  tasks[taskIndex] = { ...tasks[taskIndex]!, ...task };
};

export const deleteTask = async (id: number) => {
  const taskExists = tasks.some((task) => task.id === id);
  if (!taskExists) {
    throw new NotFoundError(`Task with id ${id} not found`, "Task", id);
  }
  tasks = tasks.filter((task) => task.id !== id);
};

export const toggleTaskStatus = async (id: number) => {
  const taskIndex = tasks.findIndex((task) => task.id === id);
  if (taskIndex === -1) {
    throw new NotFoundError(`Task with id ${id} not found`, "Task", id);
  }
  tasks[taskIndex]!.completed = !tasks[taskIndex]!.completed;
};

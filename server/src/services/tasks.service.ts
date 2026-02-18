import { TaskModel } from "../entities/task";
import * as TasksRepository from "../repositories/tasks.repository";

export const getAllTasks = async () => {
  return TasksRepository.getAllTasks();
};

export const createNewTask = async (task: Omit<TaskModel, 'id' | 'createdAt'>) => {
  await TasksRepository.createNewTask(task);
};

export const updateTask = async (id: number, task: Omit<TaskModel, 'id' | 'createdAt'>) => {
  await TasksRepository.updateTask(id, task);
};

export const deleteTask = async (id: number) => {
  await TasksRepository.deleteTask(id);
};

export const toggleTaskStatus = async (id: number) => {
  await TasksRepository.toggleTaskStatus(id);
};

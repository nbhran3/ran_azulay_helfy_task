export type Priority = "low" | "medium" | "high";

export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
  priority: Priority;
}

export interface CreateTaskInput {
  title: string;
  description: string;
  completed: boolean;
  priority: Priority;
}

export type UpdateTaskInput = CreateTaskInput;

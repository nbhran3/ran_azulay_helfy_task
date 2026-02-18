import type { Priority } from '../types/task';

export function getPriorityClass(priority: Priority): string {
  return `priority-${priority}`;
}

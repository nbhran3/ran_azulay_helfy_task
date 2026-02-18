import type { Task } from '../types/task';
import { getPriorityClass } from '../styles/priority';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onToggle: (task: Task) => void;
}

export function TaskItem({ task, onEdit, onDelete, onToggle }: TaskItemProps) {
  const formattedDate = new Date(task.createdAt).toLocaleDateString(undefined, {
    dateStyle: 'medium',
  });

  return (
    <div className={`task-item ${getPriorityClass(task.priority)} ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <h3 className="task-title">{task.title}</h3>
        {task.description && <p className="task-description">{task.description}</p>}
        <span className="task-meta">
          {formattedDate} · <span className={`priority-badge ${getPriorityClass(task.priority)}`}>{task.priority}</span>
        </span>
      </div>
      <div className="task-actions">
        <button type="button" className="action-btn toggle" onClick={() => onToggle(task)} title="Toggle completion">
          {task.completed ? '↩' : '✓'}
        </button>
        <button type="button" className="action-btn edit" onClick={() => onEdit(task)} title="Edit">
          ✎
        </button>
        <button type="button" className="action-btn delete" onClick={() => onDelete(task)} title="Delete">
          ×
        </button>
      </div>
    </div>
  );
}

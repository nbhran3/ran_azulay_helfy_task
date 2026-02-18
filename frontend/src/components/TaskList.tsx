import { useRef, useState, useEffect, useCallback } from "react";
import type { Task } from "../types/task";
import { TaskItem } from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onToggle: (task: Task) => void;
}

const CARD_WIDTH = 300;
const CARD_GAP = 24;
const TRANSITION_MS = 400;

export function TaskList({ tasks, onEdit, onDelete, onToggle }: TaskListProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const prevTasksLength = useRef(tasks.length);

  const itemWidth = CARD_WIDTH + CARD_GAP;
  const totalItems = tasks.length;

  useEffect(() => {
    const el = viewportRef.current;

    if (!el) {
      return;
    }

    const observer = new ResizeObserver((entries) => {
      const { width } = entries[0]?.contentRect ?? { width: 0 };
      setViewportWidth(width);
    });

    observer.observe(el);
    setViewportWidth(el.offsetWidth);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (totalItems !== prevTasksLength.current) {
      prevTasksLength.current = totalItems;
      setCurrentIndex(0);
    }
  }, [totalItems]);

  const goToIndex = useCallback(
    (index: number, animate = true) => {
      if (totalItems === 0) return;
      setCurrentIndex(index);
      setIsTransitioning(animate);
    },
    [totalItems],
  );

  const goPrev = useCallback(() => {
    goToIndex(currentIndex - 1);
  }, [currentIndex, goToIndex]);

  const goNext = useCallback(() => {
    goToIndex(currentIndex + 1);
  }, [currentIndex, goToIndex]);

  const handleTransitionEnd = useCallback(() => {
    if (currentIndex >= totalItems) {
      setIsTransitioning(false);
      setCurrentIndex(0);
    } else if (currentIndex < 0) {
      setIsTransitioning(false);
      setCurrentIndex(totalItems - 1);
    } else {
      setIsTransitioning(true);
    }
  }, [currentIndex, totalItems]);

  if (totalItems === 0) {
    return (
      <div className="carousel-container carousel-empty">
        <p className="carousel-empty-message">No tasks yet. Add one below!</p>
      </div>
    );
  }

  const displayTasks =
    totalItems > 1 ? [tasks[totalItems - 1], ...tasks, tasks[0]] : tasks;

  const displayIndex = totalItems > 1 ? 1 + currentIndex : currentIndex;
  const translateX =
    viewportWidth > 0
      ? viewportWidth / 2 - CARD_WIDTH / 2 - displayIndex * itemWidth
      : -displayIndex * itemWidth;
  const logicalIndex =
    currentIndex >= 0 && currentIndex < totalItems
      ? currentIndex
      : currentIndex >= totalItems
        ? 0
        : totalItems - 1;

  return (
    <div className="carousel-container">
      <div className="carousel-header">
        <button
          type="button"
          className="carousel-nav prev"
          onClick={goPrev}
          aria-label="Previous task"
        >
          ‹
        </button>
        <span className="carousel-counter">
          {logicalIndex + 1} / {totalItems}
        </span>
        <button
          type="button"
          className="carousel-nav next"
          onClick={goNext}
          aria-label="Next task"
        >
          ›
        </button>
      </div>
      <div className="carousel-viewport" ref={viewportRef}>
        <div
          className="carousel-track"
          style={{
            transform: `translateX(${translateX}px)`,
            transition: isTransitioning
              ? `transform ${TRANSITION_MS}ms ease-out`
              : "none",
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {displayTasks.map((task, i) => (
            <div
              key={`${task.id}-${i}`}
              className="carousel-slide"
              style={{ width: CARD_WIDTH, marginRight: CARD_GAP }}
            >
              <TaskItem
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
                onToggle={onToggle}
              />
            </div>
          ))}
        </div>
      </div>
      {totalItems > 1 && (
        <div className="carousel-dots">
          {tasks.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`dot ${i === logicalIndex ? "active" : ""}`}
              onClick={() => goToIndex(i)}
              aria-label={`Go to task ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

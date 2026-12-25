import type { Priority, TaskStatus } from "../types/types";

export const statusConfig: Record<
  TaskStatus,
  { key: string; badge: string; dot: string }
> = {
  todo: {
    key: "task.status.todo",
    badge: "bg-zinc-500/10 text-zinc-600 dark:text-zinc-300",
    dot: "bg-zinc-400",
  },
  "in-progress": {
    key: "task.status.inProgress",
    badge: "bg-amber-500/10 text-amber-800 dark:text-amber-300",
    dot: "bg-amber-400",
  },
  done: {
    key: "task.status.done",
    badge: "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300",
    dot: "bg-emerald-400",
  },
};

export const priorityConfig: Record<Priority, { key: string; text: string }> = {
  high: { key: "task.priority.high", text: "text-rose-700 dark:text-rose-300" },
  medium: { key: "task.priority.medium", text: "text-orange-700 dark:text-orange-300" },
  low: { key: "task.priority.low", text: "text-sky-700 dark:text-sky-300" },
};

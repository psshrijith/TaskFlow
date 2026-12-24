import { useIntl } from "react-intl";
import type { Task, TaskStatus } from "../types/types";
import { statusConfig } from "../utils/taskStyles";
import TaskCard from "./TaskCard";

type TaskBoardProps = {
  tasks: Task[];
  handleDeleteTask: (taskId: string) => void;
};

const columns: TaskStatus[] = ["todo", "in-progress", "done"];

const TaskBoard = ({ tasks, handleDeleteTask }: TaskBoardProps) => {
  const intl = useIntl();

  return (
    <div className="grid items-start gap-4 p-4 md:grid-cols-3">
      {columns.map((status) => {
        const columnTasks = tasks.filter((task) => task.taskStatus === status);
        const { key, dot } = statusConfig[status];
        const name = intl.formatMessage({ id: key });

        return (
          <section
            key={status}
            aria-label={name}
            className="min-w-0 rounded-2xl border border-white/5 bg-white/3 p-3"
          >
            <h2 className="mb-3 flex items-center gap-2 px-1 text-sm font-medium text-zinc-200">
              <span className={`h-2 w-2 rounded-full ${dot}`} />
              {name}
              <span className="ml-auto rounded-full bg-white/5 px-2 py-0.5 text-xs text-zinc-400">
                {columnTasks.length}
              </span>
            </h2>

            <div className="space-y-3">
              {columnTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  id={task.id}
                  title={task.title}
                  description={task.description}
                  tags={task.tags}
                  status={task.taskStatus}
                  priority={task.priority}
                  dueDate={task.dueDate}
                  handleDeleteTask={handleDeleteTask}
                />
              ))}

              {columnTasks.length === 0 && (
                <p className="rounded-xl border border-dashed border-white/10 py-8 text-center text-sm text-zinc-500">
                  {intl.formatMessage({ id: "board.emptyColumn" })}
                </p>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default TaskBoard;

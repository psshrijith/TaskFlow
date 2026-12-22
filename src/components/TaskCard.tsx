import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useIntl } from "react-intl";
import { Link } from "react-router-dom";
import type { TaskCardProps } from "../types/types";
import { formatDueDate, htmlToText } from "../utils/taskFormat";
import { priorityConfig, statusConfig } from "../utils/taskStyles";

const TaskCard = ({
  id,
  title,
  priority,
  description,
  tags,
  status,
  dueDate,
  handleDeleteTask,
}: TaskCardProps) => {
  const intl = useIntl();
  // Fall back if the database holds a value the app doesn't know
  const statusStyle = statusConfig[status] ?? statusConfig.todo;
  const priorityStyle = priorityConfig[priority] ?? priorityConfig.medium;
  const due = formatDueDate(dueDate);
  const isOverdue = due.isPast && status !== "done";

  return (
    <article className="group relative flex min-h-48 flex-col rounded-2xl border border-white/10 bg-zinc-900 p-5 transition hover:border-white/20 hover:bg-zinc-800/70">
      <div className="flex h-7 items-center justify-between">
        <span
          className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle.badge}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`} />
          {intl.formatMessage({ id: statusStyle.key })}
        </span>

        <button
          type="button"
          aria-label={intl.formatMessage({ id: "task.deleteTask" })}
          onClick={() => handleDeleteTask?.(String(id))}
          className="relative z-10 flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-red-500/10 hover:text-red-400 focus-visible:opacity-100 group-hover:opacity-100 pointer-fine:opacity-0"
        >
          <FontAwesomeIcon icon={faTrash} className="text-xs" />
        </button>
      </div>

      <h2 className="mt-4 truncate font-semibold text-white">
        {/* The ::after layer makes the whole card clickable */}
        <Link
          to={`/task/${id}`}
          className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-white/40"
        >
          {title}
        </Link>
      </h2>

      <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-zinc-400">
        {htmlToText(description)}
      </p>

      {tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between pt-5 text-xs font-medium">
        <span className={isOverdue ? "text-red-400" : "text-zinc-500"}>
          <FontAwesomeIcon icon={faCalendar} className="mr-1.5" />
          {isOverdue && `${intl.formatMessage({ id: "task.overdue" })} · `}
          {due.label}
        </span>
        <span className={priorityStyle.text}>
          {intl.formatMessage({ id: priorityStyle.key })}
        </span>
      </div>
    </article>
  );
};

export default TaskCard;

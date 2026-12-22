import { FormattedMessage, useIntl } from "react-intl";
import type { Priority, Task, TaskStatus } from "../../types/types";
import Dropdown from "../DropDown";
import { priorityConfig, statusConfig } from "../../utils/taskStyles";

type TaskPropertiesProps = {
  task: Task;
  isEditing: boolean;
  onStatusChange: (status: TaskStatus) => void;
  onPriorityChange: (priority: Priority) => void;
};

const TaskProperties = ({
  task,
  isEditing,
  onStatusChange,
  onPriorityChange,
}: TaskPropertiesProps) => {
  const intl = useIntl();
  const statusStyle = statusConfig[task.taskStatus] ?? statusConfig.todo;
  const priorityStyle = priorityConfig[task.priority] ?? priorityConfig.medium;
  const statusOptions: { label: string; value: TaskStatus }[] = [
    { label: intl.formatMessage({ id: "task.status.todo" }), value: "todo" },
    {
      label: intl.formatMessage({ id: "task.status.inProgress" }),
      value: "in-progress",
    },
    { label: intl.formatMessage({ id: "task.status.done" }), value: "done" },
  ];

  const priorityOptions: { label: string; value: Priority }[] = [
    { label: intl.formatMessage({ id: "task.priority.high" }), value: "high" },
    {
      label: intl.formatMessage({ id: "task.priority.medium" }),
      value: "medium",
    },
    { label: intl.formatMessage({ id: "task.priority.low" }), value: "low" },
  ];

  return (
    <aside className="h-fit rounded-3xl bg-zinc-900/90 p-3 shadow-2xl shadow-black/20 xl:sticky xl:top-8">
      <p className="px-3 pb-3 pt-2 text-xs font-medium uppercase tracking-[0.18em] text-gray-500">
        <FormattedMessage id="task.details" />
      </p>

      <div className="rounded-2xl bg-white/3 px-3 py-4">
        <p className="text-xs uppercase tracking-[0.18em] text-gray-500">
          <FormattedMessage id="task.status" />
        </p>
        {isEditing ? (
          <div className="mt-2">
            <Dropdown
              label=""
              value={task.taskStatus}
              options={statusOptions}
              onChange={(value) => onStatusChange(value as TaskStatus)}
            />
          </div>
        ) : (
          <span
            className={`mt-2 inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle.badge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`} />
            {intl.formatMessage({ id: statusStyle.key })}
          </span>
        )}
      </div>

      <div className="mt-2 rounded-2xl bg-white/3 px-3 py-4">
        <p className="text-xs uppercase tracking-[0.18em] text-gray-500">
          <FormattedMessage id="task.priority" />
        </p>
        {isEditing ? (
          <div className="">
            <Dropdown
              label=""
              value={task.priority}
              options={priorityOptions}
              onChange={(value) => onPriorityChange(value as Priority)}
            />
          </div>
        ) : (
          <p
            className={`mt-2 text-sm font-medium ${priorityStyle.text}`}
          >
            {intl.formatMessage({ id: priorityStyle.key })}
          </p>
        )}
      </div>

      <div className="mt-2 rounded-2xl bg-white/3 px-3 py-4">
        <p className="text-xs uppercase tracking-[0.18em] text-gray-500">
          <FormattedMessage id="task.dueDate" />
        </p>
        <p className="mt-2 text-sm font-medium text-gray-200">{task.dueDate}</p>
      </div>
    </aside>
  );
};

export default TaskProperties;

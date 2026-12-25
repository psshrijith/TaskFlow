import { FormattedMessage } from "react-intl";
import type { Task } from "../../types/types";
import RichTextEditor from "../RichTextEditor";

type TaskContentProps = {
  task: Task;
  isEditing: boolean;
  onDescriptionChange: (description: string) => void;
};

const TaskContent = ({ task, isEditing, onDescriptionChange }: TaskContentProps) => (
  <main className="min-h-80 space-y-8 rounded-3xl border border-ink/10 bg-card/90 p-6 shadow-2xl shadow-black/5 dark:shadow-black/20 sm:p-8">
    <div>
      <p className="text-xs uppercase tracking-[0.18em] text-faint">
        <FormattedMessage id="task.description" />
      </p>
      <div className="mt-4 max-w-3xl leading-7 text-soft">
        {isEditing ? (
          <RichTextEditor value={task.description} onChange={onDescriptionChange} />
        ) : (
          <div dangerouslySetInnerHTML={{ __html: task.description }} />
        )}
      </div>
    </div>

    <div>
      {task.tags.length > 0 && (
        <p className="text-xs uppercase tracking-[0.18em] text-faint">
          <FormattedMessage id="task.tags" />
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {(Array.isArray(task.tags) ? task.tags : []).map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-ink/10 bg-ink/10 px-2.5 py-1 text-xs text-soft"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </main>
);

export default TaskContent;

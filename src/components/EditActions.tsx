import { FormattedMessage } from "react-intl";

type EditActionsProps = {
  isEditing: boolean;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
};

const EditActions = ({ isEditing, onEdit, onSave, onCancel }: EditActionsProps) => {
  if (!isEditing) {
    return (
      <button
        type="button"
        onClick={onEdit}
        className="rounded-xl border border-ink/15 bg-ink/5 px-3 py-2 text-sm font-medium text-soft transition hover:border-ink/30 hover:bg-ink hover:text-page"
      >
        <FormattedMessage id="task.edit" />
      </button>
    );
  }

  return (
    <div className="flex shrink-0 gap-2">
      <button
        type="button"
        onClick={onCancel}
        className="rounded-xl border border-ink/15 px-3.5 py-2 text-sm font-medium text-soft transition hover:border-ink/30 hover:bg-ink/5 hover:text-ink"
      >
        <FormattedMessage id="task.cancel" />
      </button>
      <button
        type="button"
        onClick={onSave}
        className="rounded-xl bg-ink px-3.5 py-2 text-sm font-semibold text-page transition hover:bg-ink/90"
      >
        <FormattedMessage id="task.save" />
      </button>
    </div>
  );
};

export default EditActions;

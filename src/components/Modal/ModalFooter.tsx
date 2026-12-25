type ModalFooterProps = {
  setIsOpenModal: (isOpen: boolean) => void;
  handleCreateTask: () => void;
  disabled: boolean;
};
const ModalFooter = ({
  setIsOpenModal,
  handleCreateTask,
  disabled,
}: ModalFooterProps) => {

  return (
    <div className="flex items-center justify-end gap-3 border-t border-ink/10 bg-page/95 px-6 py-4 sm:px-8">
      <button
        type="button"
        className="rounded-lg border border-transparent px-4 py-2.5 text-sm font-medium text-muted transition hover:border-ink/10 hover:bg-ink/5 hover:text-ink focus:outline-none focus:ring-2 focus:ring-ink/20"
        onClick={() => setIsOpenModal(false)}
      >
        Cancel
      </button>

      <button
        type="button"
        onClick={handleCreateTask}
        disabled={disabled}
        className="rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-page shadow-sm transition hover:bg-ink/90 focus:outline-none focus:ring-2 focus:ring-ink/40 focus:ring-offset-2 focus:ring-offset-page disabled:cursor-not-allowed disabled:bg-ink/10 disabled:text-faint disabled:shadow-none"
      >
        Create task
      </button>
    </div>
  );
};

export default ModalFooter;

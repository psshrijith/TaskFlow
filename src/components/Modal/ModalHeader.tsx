type ModalHeaderProps = {
  setIsOpenModal: (isOpen: boolean) => void;
};

const ModalHeader = ({ setIsOpenModal }: ModalHeaderProps) => (
  <div className="flex items-start justify-between border-b border-ink/10 bg-ink/2 px-6 py-6 sm:px-8">
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">Task workspace</p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-ink">Create task</h2>
      <p className="mt-1 text-sm text-faint">
        Add a new task to your workspace.
      </p>
    </div>

    <button
      type="button"
      aria-label="Close create task modal"
      className="flex h-9 w-9 items-center justify-center rounded-xl border border-ink/10 text-xl leading-none text-faint transition hover:border-ink/20 hover:bg-ink/10 hover:text-ink"
      onClick={() => setIsOpenModal(false)}
    >
      ×
    </button>
  </div>
);

export default ModalHeader;

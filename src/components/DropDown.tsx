import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faChevronDown } from "@fortawesome/free-solid-svg-icons";

type DropdownOption = {
  label: string;
  value: string;
};

type DropdownProps = {
  label: string;
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
};

const Dropdown = ({
  label,
  options,
  value,
  onChange,
}: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find(
    (option) => option.value === value
  );

  const hasLabel = label.trim().length > 0;

  return (
    <div className={`relative flex flex-col ${hasLabel ? "gap-2" : "gap-0"}`}>
      {hasLabel && (
        <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.16em] text-muted">
          {label}
        </label>
      )}

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        {...(!hasLabel ? { "aria-label": "Select an option" } : {})}
        onClick={() => setIsOpen((previous) => !previous)}
        className={`flex w-full items-center justify-between rounded-xl border bg-ink/3 px-4 py-3 text-sm text-soft transition hover:bg-ink/5 focus:outline-none focus:ring-2 ${isOpen ? "border-ink/30 ring-ink/10" : "border-ink/10 focus:border-ink/30 focus:ring-ink/10"}`}
      >
        <span>{selectedOption?.label ?? "Select an option"}</span>

        <FontAwesomeIcon
          icon={faChevronDown}
          className={`text-xs text-faint transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={label}
          className="absolute left-0 top-full z-50 mt-2 max-h-52 w-full overflow-y-auto rounded-xl border border-ink/10 bg-card/95 p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl"
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${option.value === value ? "bg-ink/10 text-ink" : "text-muted hover:bg-ink/5 hover:text-ink"}`}
            >
              {option.label}
              {option.value === value && (
                <FontAwesomeIcon icon={faCheck} className="text-xs text-soft" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dropdown;

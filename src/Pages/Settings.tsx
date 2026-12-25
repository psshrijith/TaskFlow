import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGear,
  faPalette,
} from "@fortawesome/free-solid-svg-icons";
import { useTheme } from "../context/Theme/useTheme";
import Dropdown from "../components/DropDown";

const themeOptions = [
  { label: "Dark", value: "dark" },
  { label: "Light", value: "light" },
  { label: "System", value: "system" },
];

const Settings = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/10 bg-ink/5 text-soft">
            <FontAwesomeIcon icon={faGear} />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">
              Workspace
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
              Settings
            </h1>
          </div>
        </div>

        <section className="rounded-2xl border border-ink/10 bg-card dark:shadow-[0_24px_80px_rgba(0,0,0,0.2)]">
          <div className="border-b border-ink/10 px-6 py-5 sm:px-8">
            <div className="flex items-center gap-3">
              <FontAwesomeIcon icon={faPalette} className="text-muted" />
              <div>
                <h2 className="font-medium text-ink">Appearance</h2>
                <p className="mt-1 text-sm text-faint">
                  Customize how TaskFlow looks on your device.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="mt-1 text-sm text-faint">
                Choose your preferred appearance.
              </p>
            </div>

            <div className="w-full sm:w-40">
              <Dropdown
                label="Theme"
                value={theme}
                options={themeOptions}
                onChange={(value) =>
                  setTheme(value as "light" | "dark" | "system")
                }
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Settings;

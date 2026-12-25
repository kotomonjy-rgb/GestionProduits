import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { COLOR_BY_KEY, DEFAULT_ACTION_COLOR, DEFAULT_ACTION_ICON, ICON_BY_KEY, type WorkflowActionItem } from "../../constantes/workflowActions";

export interface WorkflowDropdownProps {
  options: readonly WorkflowActionItem[];
  onSelectAction: (option: WorkflowActionItem) => void | Promise<void>;
  label?: string;
  disabled?: boolean;
}

export function WorkflowDropdown({
  options,
  onSelectAction,
  label = "Actions",
  disabled = false,
}: WorkflowDropdownProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (options.length === 0) {
    return null;
  }

  return (
    <div ref={menuRef} className="relative inline-block">
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span>{label}</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && !disabled && (
        <div
          role="menu"
          className="absolute right-0 z-10 mt-2 w-52 rounded-lg border border-slate-200 bg-white py-1 shadow-md"
        >
          {options.map((option, index) => {
            const Icon = ICON_BY_KEY[option.Icone] ?? DEFAULT_ACTION_ICON;
            const colorClass = COLOR_BY_KEY[option.Couleur] ?? DEFAULT_ACTION_COLOR;
            const isRetour = option.Icone === "Retour";

            return (
              <div key={`${option.Code_badge}-${option.EtatStart}-${option.EtatEnd}-${index}`}>
                {isRetour && <hr className="my-1 border-slate-100" />}
                <button
                  type="button"
                  role="menuitem"
                  onClick={async () => {
                    setOpen(false);
                    await onSelectAction(option);
                  }}
                  className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm ${colorClass}`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{option.Action}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
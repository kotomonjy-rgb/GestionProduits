// src/components/EtatDropdown.tsx
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check, type LucideIcon } from "lucide-react";

export type EtatMenuItem = {
  code: string;
  nom: string;
  icon: LucideIcon;
  colorClass?: string;
};

type BadgeDropdownProps<T extends EtatMenuItem> = {
  options: readonly T[];
  value: T["code"];
  onChange: (code: T["code"]) => void;
  displayMode?: "default" | "header";
  listMaxHeightClass?: string;
};

export function BadgeDropdown<T extends EtatMenuItem>({
  options,
  value,
  onChange,
  displayMode,
  listMaxHeightClass = "max-h-120",
}: BadgeDropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedEtat =
    options.find((item) => item.code === value) ?? options[0];
  const SelectedIcon = selectedEtat?.icon;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!selectedEtat || !SelectedIcon) {
    return null;
  }

  return (
    <div ref={dropdownRef} className="relative inline-block w-64">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        //className={`flex w-full items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-800 shadow-sm transition hover:bg-gray-50 focus:border-blue-500 focus:outline-none ${className}`}
        className={
                    displayMode === "header"
                        ? "flex items-center gap-2 cursor-pointer"
                        : "flex w-full items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-800 shadow-sm transition hover:bg-gray-50 focus:border-blue-500 focus:outline-none"
                }
      >
        <span className="flex items-center gap-2.5 truncate">
          {
           !(displayMode === "header") && 
           <SelectedIcon
            className={`h-4 w-4 shrink-0 ${selectedEtat.colorClass ?? ""}`}
          />
          }
          
          {/* <span className="truncate">{selectedEtat.nom}</span> */}
          {displayMode === "header" ? (
                    <span className="text-lg sm:text-xl font-bold text-[#224abe]">
                        TCA {selectedEtat.nom.toUpperCase()}
                    </span>
                ) : (
                    <span className="text-sm font-medium">
                        {selectedEtat.nom}
                    </span>
                )}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-gray-500 transition-transform duration-150 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          className={`absolute left-0 z-50 mt-1 w-full overflow-y-auto rounded-lg border border-gray-300 bg-white py-1 shadow-md ${listMaxHeightClass}`}
        >
          {options.map((item) => {
            const Icon = item.icon;
            const isSelected = item.code === value;

            return (
              <li
                key={item.code}
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(item.code);
                  setIsOpen(false);
                }}
                className={`flex cursor-pointer items-center justify-between gap-2 px-3 py-1.5 text-sm transition ${
                  isSelected
                    ? "bg-blue-50 font-semibold text-blue-700"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon className={`h-4 w-4 shrink-0 ${item.colorClass ?? ""}`} />
                  <span className="truncate">{item.nom}</span>
                </span>
                {isSelected && (
                  <Check className="h-4 w-4 shrink-0 text-blue-600" />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
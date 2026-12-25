
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Check } from "lucide-react";
import { TYPE_TCA } from "../../constantes/BadgeMenu";

interface Props {
    value: string;
    onChange: (value: string) => void;
}

export default function TcaTypeDropdown({
    value,
    onChange
}: Props) {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const selected = TYPE_TCA.find(
        x => x.code === String(value)
    ) ?? TYPE_TCA[0];

    const SelectedIcon = selected.icon;

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setOpen(prev => !prev)}
                className="flex items-center gap-2 cursor-pointer"
            >
                <SelectedIcon className={`h-5 w-5 ${selected.colorClass}`} />

                <span className="text-lg sm:text-xl font-bold text-[#224abe]">
                    TCA {selected.nom.toUpperCase()}
                </span>

                {open ? (
                    <ChevronUp className="h-4 w-4" />
                ) : (
                    <ChevronDown className="h-4 w-4" />
                )}
            </button>

            {open && (
                <div className="absolute left-0 top-full mt-2 z-50 w-56 bg-white rounded-lg shadow-lg border py-1">
                    {TYPE_TCA.map(option => {
                        const OptionIcon = option.icon;

                        return (
                            <button
                                key={option.code}
                                type="button"
                                onClick={() => {
                                    onChange(option.code);
                                    setOpen(false);
                                }}
                                className="w-full flex items-center justify-between px-4 py-2.5 text-sm hover:bg-blue-50"
                            >
                                <span className="flex items-center gap-3">
                                    <OptionIcon
                                        className={`h-4 w-4 ${option.colorClass}`}
                                    />
                                    {option.nom}
                                </span>

                                {String(value) === option.code && (
                                    <Check className="h-4 w-4 text-[#224abe]" />
                                )}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

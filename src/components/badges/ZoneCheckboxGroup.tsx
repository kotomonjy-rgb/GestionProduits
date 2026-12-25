import { zoneColors } from "../../constantes/badgeZone";

interface ZoneConfig {
    code: string;
    label: string;
    color: string;
}

interface ZoneCheckboxGroupProps {
    zones: readonly ZoneConfig[];
    value: string[];
    onChange: (value: string[]) => void;
    readOnly?: boolean;
}

export default function ZoneCheckboxGroup({
    zones,
    value,
    onChange,
    readOnly = false
}: ZoneCheckboxGroupProps) {

    const handleChange = (code: string, checked: boolean) => {
        onChange(
            checked
                ? [...value, code]
                : value.filter(item => item !== code)
        );
    };

    return (
        <div className="flex flex-wrap gap-2">
            {zones.map(item => {
                const checked = value.includes(item.code);

                return (
                    <label
                        key={item.code}
                        className={`
                            flex cursor-pointer items-center gap-1.5
                            rounded-md border px-2 py-1.5 transition-all
                            ${zoneColors[item.color as keyof typeof zoneColors]}
                            ${checked ? "ring-1 ring-offset-1" : "opacity-70"}
                        `}
                    >
                        <input
                            type="checkbox"
                            checked={checked}
                            disabled={readOnly}
                            onChange={e =>
                                handleChange(item.code, e.target.checked)
                            }
                            className="h-3 w-3 accent-current"
                        />

                        <span className="text-sm font-semibold">
                            {item.label}
                        </span>
                    </label>
                );
            })}
        </div>
    );
}
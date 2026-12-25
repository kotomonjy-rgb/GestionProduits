
import { zoneLieus } from "../../constantes/badgeZone";

interface ZoneLieuCheckboxProps {
    value: string[];
    onChange: (value: string[]) => void;
}

export default function BadgeLieu({
    value,
    onChange
}: ZoneLieuCheckboxProps) {

    const handleChange = (code: string) => {

        // Cas particulier : NAT = Nationale
        if (code === "NAT") {
            onChange(value.includes("NAT") ? [] : ["NAT"]);
            return;
        }

        // Sélection ou désélection d'un autre lieu
        const newValue = value.includes(code)
            ? value.filter(x => x !== code)
            : [...value.filter(x => x !== "NAT"), code];

        onChange(newValue);
    };

    const handleSelectAll = () => {
        // Ne pas sélectionner NAT avec les autres lieux
        const allCodes = zoneLieus
            .map(x => x.code)
            .filter(code => code !== "NAT");

        onChange(
            value.length === allCodes.length
                ? []
                : allCodes
        );
    };

    const allCodes = zoneLieus.filter(x => x.code !== "NAT");

    return (
        <div className="space-y-3">

            {/* En-tête */}
            <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-700">
                    Plateformes
                </span>

                <button
                    type="button"
                    onClick={handleSelectAll}
                    className="text-sm text-blue-600 hover:text-blue-800"
                >
                    {value.length === allCodes.length
                        ? "Tout désélectionner"
                        : "Tout sélectionner"}
                </button>
            </div>

            {/* Liste des cases */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">

                {zoneLieus.map(lieu => (
                    <label
                        key={lieu.code}
                        className={`
                            flex items-center gap-2 p-2.5 rounded-lg
                            border cursor-pointer transition-colors
                            ${value.includes(lieu.code)
                                ? "bg-blue-50 border-blue-300"
                                : "bg-white border-slate-200 hover:bg-slate-50"
                            }
                        `}
                    >
                        <input
                            type="checkbox"
                            checked={value.includes(lieu.code)}
                            onChange={() => handleChange(lieu.code)}
                            className="h-4 w-4 rounded border-slate-300
                                       text-blue-600 focus:ring-blue-500"
                        />

                        <span className="text-sm font-medium text-slate-700">
                            {lieu.code}
                        </span>
                    </label>
                ))}

            </div>

            {/* Nombre sélectionné */}
            <div className="text-xs text-slate-500">
                {value.length} / {zoneLieus.length} lieu(x) sélectionné(s)
            </div>

        </div>
    );
}

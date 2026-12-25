
import { ETAT_TCA } from "../../constantes/BadgeMenu";

interface Props {
    etat: number | string;
    size?: "sm" | "md";
    onClick?: () => void;
}

export default function BadgeEtat({
    etat,
    size = "sm",
    onClick
}: Props) {

    const etatInfo = ETAT_TCA.find(
        e => e.code === String(etat)
    );

    if (!etatInfo) {
        return (
            <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
                Inconnu
            </span>
        );
    }

    const Icon = etatInfo.icon;

    const sizeClass = size === "md"
        ? "px-3 py-1.5 text-sm gap-2"
        : "px-2.5 py-1 text-xs gap-1.5";

    const iconSize = size === "md" ? 16 : 14;

    return (
        <span
            onClick={onClick}
            role={onClick ? "button" : undefined}
            tabIndex={onClick ? 0 : undefined}
            onKeyDown={onClick ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onClick();
                }
            } : undefined}
            className={`
                inline-flex items-center whitespace-nowrap
                rounded-full border border-current/20
                bg-current/5 font-semibold
                ${sizeClass}
                ${etatInfo.colorClass}
                ${onClick ? "cursor-pointer hover:opacity-75 transition-opacity" : ""}
            `}
        >
            <Icon size={iconSize} />
            {etatInfo.nom}
        </span>
    );
}

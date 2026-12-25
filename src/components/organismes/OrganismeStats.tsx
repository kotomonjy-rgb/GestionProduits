
import type { Organisme } from "../../types/Organisme";

interface Props {
    organismes: Organisme[];
}

export default function OrganismeStats({ organismes }: Props) {

    const total = organismes.length;

    const payants = organismes.filter(
        o => Number(o.Payant) !== 0
    ).length;

    const nonPayants = total - payants;

    const statistiques = [
        {
            titre: "Total organismes",
            valeur: total,
            couleur: "text-slate-800"
        },
        {
            titre: "Organismes payants",
            valeur: payants,
            couleur: "text-emerald-600"
        },
        {
            titre: "Organismes non payants",
            valeur: nonPayants,
            couleur: "text-slate-600"
        }
    ];

    return (
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

            {statistiques.map((stat, index) => (
                <div
                    key={index}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                    <p className="text-sm text-slate-500">
                        {stat.titre}
                    </p>

                    <p className={`mt-2 text-2xl font-bold ${stat.couleur}`}>
                        {stat.valeur}
                    </p>
                </div>
            ))}

        </div>
    );
}

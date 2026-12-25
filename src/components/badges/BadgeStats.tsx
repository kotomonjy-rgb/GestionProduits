
import { IdCard, CheckCircle2, Clock } from "lucide-react";
import type { Badge } from "../../types/Badge";

interface Props {
    badges: Badge[];
}

export default function BadgeStats({ badges }: Props) {

    const total = badges.length;

    const actifs = badges.filter(
        b => b.Date_validite &&
            new Date(b.Date_validite).getTime() >= Date.now()
    ).length;

    const sansValidite = badges.filter(
        b => !b.Date_validite
    ).length;

    const stats = [
        {
            titre: "Total des badges",
            valeur: total,
            icon: IdCard,
            couleur: "blue"
        },
        {
            titre: "Avec validité en cours",
            valeur: actifs,
            icon: CheckCircle2,
            couleur: "green"
        },
        {
            titre: "Sans date de validité",
            valeur: sansValidite,
            icon: Clock,
            couleur: "amber"
        }
    ];

    return (
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {stats.map((s, index) => {

                const Icon = s.icon;

                const couleurs: Record<string, string> = {
                    blue: "bg-blue-100 text-blue-600",
                    green: "bg-green-100 text-green-600",
                    amber: "bg-amber-100 text-amber-600"
                };

                return (
                    <div
                        key={index}
                        className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-center gap-3">

                            <div className={`rounded-lg p-3 ${couleurs[s.couleur]}`}>
                                <Icon size={22} />
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">
                                    {s.titre}
                                </p>

                                <p className="text-2xl font-bold text-slate-800">
                                    {s.valeur}
                                </p>
                            </div>

                        </div>
                    </div>
                );
            })}

        </div>
    );
}


import { RefreshCw, BadgeCheck, ShieldCheck, ShieldAlert } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

interface Props {
    TypeBadge:string;
    loading: boolean;
    totalItems: number,
    onRefresh: () => void;
    handleAdd: () => void;
}

export default function BadgeHeader({
    TypeBadge,
    loading,
    totalItems,
    onRefresh,
    handleAdd
}: Props) {

    const { hasRole } = useAuth(); 
    
    return (
        <div className="mb-6 flex flex-wrap items-center gap-4">

        {/* Titre et nombre de badges */}
        <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">                
                {
                    TypeBadge==="0"?
                        <BadgeCheck size={26} />
                    :TypeBadge==="1"?
                        <ShieldCheck size={26} />
                        :<ShieldAlert size={26} />
                    } 
            </div>

            <div>
                <h1 className="text-2xl font-bold text-slate-800">
                    {
                    TypeBadge==="0"?
                        <span>En cours de Traitement</span>
                    :TypeBadge==="1"?
                        <span>En cours de Validité</span>
                        :<span>Non Valide</span>
                    }                    
                </h1>
                <p className="text-sm font-semibold text-blue-700">
                    {totalItems} badge(s)
                </p>
            </div>
        </div>

        {/* Boutons alignés à droite */}
        <div className="ml-auto flex items-center gap-3">
            <button
                onClick={onRefresh}
                disabled={loading}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50"
            >
                <RefreshCw
                    size={17}
                    className={loading ? "animate-spin" : ""}
                />
                Actualiser
            </button>

            { hasRole("ECRIRE") &&
                <button
                    onClick={handleAdd}
                    className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                    + Ajouter un badge
                </button>
            }
            
        </div>

    </div>
    );
}

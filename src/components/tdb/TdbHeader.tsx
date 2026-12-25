
import { RefreshCw, LayoutDashboard } from "lucide-react";

interface Props {
     loading: boolean;
}

export default function TdbHeader({
    loading
}: Props) {

    return (
        <div className="mb-6 flex flex-wrap items-center gap-4">

        {/* Titre et nombre de badges */}
        <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                <LayoutDashboard size={26} />
            </div>

            <div>
                <h1 className="text-2xl font-bold text-slate-800">
                    Tableau de bord                  
                </h1>
                <p className="text-sm font-semibold text-blue-700">
                    TCA
                </p>
            </div>
        </div>

        {/* Boutons alignés à droite */}
        <div className="ml-auto flex items-center gap-3">
            <button               
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50"
            >
                <RefreshCw
                    size={17}
                    className={loading ? "animate-spin" : ""}
                />
                Actualiser
            </button>           
            
        </div>

    </div>
    );
}

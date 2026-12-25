
import { Plus, RefreshCw, Building2 } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

interface Props {
    loading: boolean;
    nbEnr:number,
    onRefresh: () => void;
    onAdd: () => void;
}

export default function OrganismeHeader({
    loading,
    nbEnr,
    onRefresh,
    onAdd
}: Props) {

    const { hasRole } = useAuth(); 
    return (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

            <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                    <Building2 size={25} />
                </div>

                <div>
                    <h1 className="text-xl font-bold text-slate-800 md:text-2xl">
                        Gestion des organismes
                    </h1> 

                    <p className="mt-1 text-sm font-semibold text-blue-700">
                        {nbEnr} organisme(s)
                    </p>
                </div>
            </div>

            <div className="flex flex-wrap gap-2">

                <button
                    onClick={onRefresh}
                    disabled={loading}
                    className="flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-200 disabled:opacity-50"
                >
                    <RefreshCw
                        size={17}
                        className={loading ? "animate-spin" : ""}
                    />
                    Actualiser
                </button>
                { hasRole("ORG") &&
                    <button
                        onClick={onAdd}
                        className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
                    >
                        <Plus size={18} />
                        Ajouter un organisme
                    </button>
                }                

            </div>
        </div>
    );
}

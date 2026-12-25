
import {
    RefreshCw,
    ChevronLeft,
    ChevronRight,
    Inbox,
    AlertCircle,
} from "lucide-react";

import type { Badge } from "../../types/Badge";
import BadgeImage from "./BadgeImage";
import { useAuth } from "../../contexts/AuthContext";
import BadgeEtat from "./BadgeEtat";

interface Props {
    badges: Badge[];   
    loading: boolean;
    error: string;
    
    page: number;
    totalPages: number;
    totalItems: number;
   
    onPageChange: (page: number) => void;
    onRetry: () => void;
    onView: (badge: Badge) => void;
    onEdit: (badge: Badge) => void;
    onPhoto: (badge: Badge) => void;    
}

export default function BadgeTable({
    badges,   
    loading,
    error,    
    page,
    totalPages,
    totalItems,    
    onPageChange,
    onRetry,
    onView,
    onEdit,
    onPhoto,    
}: Props) {

const dateFormat = (date: string | null) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("fr-FR");
};

const { hasRole } = useAuth(); 

const handleBadgeClick = (badge: Badge) => {
    if (badge.Etat === 0 && hasRole("ECRIRE")) {
        // Modification du badge
        onEdit(badge);
    } else {
        // Affichage des détails
        onView(badge);
        // setShowDetails(true);
    }
};


return (
    <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">        

        {/* Chargement */}
        {loading ? (

            <div className="flex flex-col items-center justify-center py-20">
                <RefreshCw size={32} className="animate-spin text-blue-600" />
                <p className="mt-3 text-sm text-slate-500">
                    Chargement des badges...
                </p>
            </div>

        ) : error ? (

            <div className="flex flex-col items-center justify-center py-16">
                <AlertCircle size={40} className="text-red-500" />
                <p className="mt-3 text-sm text-red-600">{error}</p>

                <button
                    onClick={onRetry}
                    className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
                >
                    Réessayer
                </button>
            </div>

        ) : (

            <div className="overflow-x-auto">

                <table className="w-full whitespace-nowrap text-sm">                   

                    <tbody className="divide-y divide-slate-100">

                        {badges.map(b => (

                            <tr
                                key={b.Code_badge}
                                className="transition hover:bg-slate-50"
                            >
                                <td className="px-4 py-2">
                                    <BadgeImage
                                        imageUrl={b.Image_url}
                                        nom={`${b.Nom} ${b.Prénom}`}
                                        size={60} 
                                        rounded="full"
                                        onClick={(b.Etat === 0  && hasRole("ECRIRE"))? () => onPhoto(b) : undefined}
                                    />
                                </td>

                                <td className="px-5 py-4 cursor-pointer hover:bg-blue-50 transition-colors"
                                    onClick={() => handleBadgeClick(b)}
                                    title={b.Etat === 0 ? "Cliquer pour modifier" : "Cliquer pour afficher les détails"}
                                >
                                    <div>{b.Code_badge}</div>                                        
                                    <div className="font-semibold text-blue-700">{b.Nom} {b.Prénom}</div>
                                    <div>{b.Fonction}</div> 
                                    <div>{b.Nom_organisme}</div>                                    
                                </td>

                                <td className="px-5 py-4 hidden md:table-cell">
                                    <div>{b.Lieu}</div>
                                    <div>{b.ZoneSur}</div>
                                    <div>{b.ZoneFonct}</div>
                                    <div>{b.Terminale}</div>                                        
                                </td>                                                                      

                                <td className="px-5 py-4 hidden md:table-cell">                                    
                                    <div>{dateFormat(b.Date_validite)}</div>
                                    <BadgeEtat etat={b.Etat} onClick={() => onView(b)} size="md"/>
                                    {/* <EtatAction code_badge={b.Code_badge} onValider={handleEtatAction}></EtatAction> */}
                                </td>
                             
                            </tr>

                        ))}

                        {badges.length === 0 && (
                            <tr>
                                <td colSpan={8} className="py-16 text-center">
                                    <Inbox
                                        size={40}
                                        className="mx-auto text-slate-300"
                                    />
                                    <p className="mt-3 text-sm text-slate-500">
                                        Aucun badge trouvé.
                                    </p>
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>
        )}

        {/* Pagination */}
        {!loading && !error && totalItems > 0 && (

            <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 p-4 sm:flex-row">

                <p className="text-sm text-slate-500">
                    Affichage de {(page - 1) * 10 + 1}
                    {" "}à {Math.min(page * 10, totalItems)}
                    {" "}sur {totalItems}
                </p>

                <div className="flex items-center gap-2">

                    <button
                        onClick={() => onPageChange(page - 1)}
                        disabled={page === 1}
                        className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50 disabled:opacity-40"
                    >
                        <ChevronLeft size={18} />
                    </button>

                    <span className="px-3 text-sm font-medium text-slate-700">
                        Page {page} / {totalPages}
                    </span>

                    <button
                        onClick={() => onPageChange(page + 1)}
                        disabled={page === totalPages}
                        className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50 disabled:opacity-40"
                    >
                        <ChevronRight size={18} />
                    </button>

                </div>

            </div>
        )}
        

    </div>
);
}

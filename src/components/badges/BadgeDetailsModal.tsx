
import { useEffect, useState } from "react";
import { X, Loader2, Undo2, Check, CircleX } from "lucide-react";
import api from "../../services/tcaService";
import BadgeImage from "./BadgeImage";
import type { BadgeDetailsDto } from "../../types/BadgeDetailsDto";
import { useAuth } from "../../contexts/AuthContext";
import BadgeValiderModale from "./BadgeValiderModale";
import type { ValiderDto } from "../../types/ValiderDto";
import BadgeEtat from "./BadgeEtat";

interface BadgeDetailsModalProps {
    code: string;
    onClose: (updated:boolean) => void;
}

export default function BadgeDetailsModal({
    code,
    onClose
}: BadgeDetailsModalProps) {

    const [badge, setBadge] = useState<BadgeDetailsDto | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updated, setUpdated] = useState(false);

    const chargerBadge = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get(
                `/Badge/BadgeDetByCode`,
                {
                    params: { code }
                }
            );
            
            setBadge(response.data.Data);

        } catch (err) {
            console.error(err);
            setError("Impossible de charger les informations du badge.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {

        chargerBadge();

    }, [code]);

    // const formatDate = (date: string | null) => {
    //     if (!date) return "-";

    //     return new Date(date).toLocaleDateString("fr-FR");
    // };
   

    const Info = ({
        label,
        value
    }: {
        label: string;
        value: string | number | null | undefined;
    }) => (
        <div>
            <p className="text-xs text-slate-500 mb-1">{label}</p>
            <p className="font-medium text-slate-800">
                {value ?? "-"}
            </p>
        </div>
    );

    const { hasRole } = useAuth(); 
    
    const libelleAction = (): string => {

        if (!badge) return "";

        if (badge.Etat === 0 && hasRole("ECRIRE")) {
            return "Confirmer saisie";
        } else if (badge.Etat === 1 && hasRole("CONFIRMER")) {
            return "Accepter";
        }
        // else if (badge.Etat === 2 && hasRole("REFUSER")) {
        //   return "Retour Brouillon";
        // }
        else if (badge.Etat === 3 && hasRole("VAL_NT")) {
            return "Valider pour NT";
        } else if (badge.Etat === 6 && hasRole("VAL_IMPR")) {
            return "Valider pour IMPR";
        }

        return "";
    };

    const EtatEnd = (): number | null => {

        if (!badge) return null;

        if (badge.Etat === 1) {
            return 3;
        }
        return badge.Etat + 1;

    };

    const Validable = (): boolean => {

        return libelleAction() != "";

    };

    const Refusable = (): boolean => {

        if (!badge) return false;

        return (
            hasRole("REFUSER") &&  badge.Etat > 0 && badge.Etat !== 2 && badge.Etat < 5
        );

    };

    const brouillable = (): boolean => {

        if (!badge) return false;
        return hasRole("BROUILLON") && badge.Etat > 0 && badge.Etat < 5;

        };

    // Validation
    const [showValidation, setShowValidation] = useState(false);
    const [validationData, setValidationData] = useState<ValiderDto | null>(null);

    const handleOpenValidation = (actionType: number): void => {
        if (!badge) return;

        let nextEtatEnd = EtatEnd() ?? 0;
        let nextActionLabel = libelleAction();

        if (actionType === 1) {
            // Refuser
            nextEtatEnd = 2;
            nextActionLabel = "Refuser";
        } else if (actionType === 2) {
            // Retour brouillon
            nextEtatEnd = 0;
            nextActionLabel = "Retour brouillon";
        }

        const dto: ValiderDto = {
            Code_badge: badge.Code_badge,
            Nom: badge.Nom,
            Etat: badge.Etat,
            EtatEnd: nextEtatEnd,
            Action: nextActionLabel,        
            Motif: "",
        };

        setValidationData(dto);
        setShowValidation(true);
    };

    const handleCloseValidation = (): void => {
        setShowValidation(false);
        setValidationData(null);
    };

    const handleValidationSuccess = async () => {
        await chargerBadge();
        setUpdated(true);
        // onClose(true);
    };
    
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div className="bg-white w-full max-w-4xl rounded-2xl shadow-xl max-h-[90vh] flex flex-col overflow-hidden">

                {/* Header */}
                <div className="shrink-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">

                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            Détails du badge
                        </h2>
                        <p className="text-sm text-slate-500">
                            Code : {code}
                        </p>
                    </div>

                    <button
                        onClick={()=>onClose(updated)}
                        className="p-2 rounded-lg hover:bg-slate-100"
                    >
                        <X size={22} />
                    </button>

                </div>

                {/* Contenu */}
                <div className="flex-1 min-h-0 overflow-y-auto p-6">

                    {loading && (
                        <div className="flex justify-center items-center py-16 gap-3 text-slate-500">
                            <Loader2 className="animate-spin" />
                            Chargement du badge...
                        </div>
                    )}

                    {!loading && error && (
                        <div className="bg-red-50 text-red-600 p-4 rounded-lg">
                            {error}
                        </div>
                    )}

                    {!loading && badge && (
                        <div className="space-y-6">

                            {/* Identité */}
                            <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">

                                <BadgeImage
                                    imageUrl={badge.Image_url}
                                    nom={badge.Nom}
                                    size={180}
                                    rounded={"none"}
                                />

                                <div className="flex-1 grid grid-cols-1 gap-3 w-full">
                                    <p className="font-medium text-slate-800">
                                        {badge.Code_badge} 
                                        {badge.TypeDemande===0?" - TCA PERMANENT":"- TCA PROVISOIRE"}
                                    </p>
                                    <p className="font-medium text-slate-800">
                                        {badge.Nom} {badge.Prénom}
                                    </p>
                                    <p className="font-medium text-slate-800">
                                        {badge.Fonction}
                                    </p>
                                    <p className="font-medium text-slate-800">
                                        {badge.Nom_organisme}
                                    </p>   
                                    <div className="flex items-center gap-3">
                                        <BadgeEtat etat={badge.Etat} size="md"/>

                                        {/* Valider : fond vert plein, texte blanc */}
                                        {
                                            Validable() &&
                                            <button
                                                type="button"    
                                                onClick={() => handleOpenValidation(0)}                                        
                                                className="inline-flex items-center gap-2 rounded-lg border border-emerald-400 bg-emerald-400 px-3.5 py-2 text-sm font-medium text-white transition hover:border-emerald-700 hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                <Check className="h-4 w-4" />
                                                <span>{libelleAction()}</span>
                                            </button>
                                        }
                                        

                                        {/* Refuser : fond rouge clair, texte rouge foncé */}
                                        {
                                            Refusable() &&
                                            <button
                                                type="button"
                                                onClick={() => handleOpenValidation(1)}
                                                className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-sm font-medium text-red-700 transition hover:border-red-300 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                <CircleX className="h-4 w-4" />
                                                <span>Refuser</span>
                                            </button>
                                        }                                        

                                        {/* Retour brouillon : fond ambre clair, texte ambre foncé */}
                                        {
                                            brouillable() &&
                                            <button
                                                type="button"
                                                onClick={() => handleOpenValidation(2)}
                                                className="inline-flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-sm font-medium text-amber-800 transition hover:border-amber-300 hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                <Undo2 className="h-4 w-4" />
                                                <span>Retour brouillon</span>
                                            </button>
                                        }
                                        
                                    </div>                                

                                </div>
                            </div>

                            {/* Zones d'accès */}
                            <section className="border rounded-xl p-5">

                                <h3 className="font-semibold text-slate-700 mb-4">
                                    Zones et accès
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    
                                    <Info label="Zone de sûreté" value={badge.ZoneSur} />
                                    <Info label="Zone fonctionnelle" value={badge.ZoneFonct} />
                                    <Info label="Lieu" value={badge.Lieu} />
                                    <Info label="Terminal" value={badge.Terminale} />

                                </div>
                                
                            </section>                              

                        </div>
                    )}

                </div>

                {/* Footer */}
                <div className="shrink-0 bg-white border-t border-slate-200 px-6 py-4 flex justify-end">

                    <button
                        onClick={()=>onClose(updated)}
                        className="px-5 py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-800"
                    >
                        Fermer
                    </button>

                </div>

            </div>

            <BadgeValiderModale
                isOpen={showValidation}
                data={validationData}
                onCancel={handleCloseValidation}
                onSuccess={handleValidationSuccess}
            />
        </div>
    );
}

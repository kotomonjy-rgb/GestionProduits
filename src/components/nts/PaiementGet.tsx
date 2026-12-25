
import { useEffect, useState } from "react";
import {   
    Loader2,
    AlertCircle,  
    Plus
} from "lucide-react";
import api from "../../services/tcaService";
import { useAuth } from "../../contexts/AuthContext";

interface PaiementDto {
    NT_Num: number;
    NT_Code: number;
    PAY_Date: string;
    MONTANT: number;
    FACTURE_Num: string;
    FACTURE_Date: string;
    PAYEMENT_Num: string;
    PAYEMENT_Date: string;
    FACTURE_DocSrc: string;
    PAYEMENT_DocSrc: string;
}

interface ApiResponse {
    Success: boolean;
    Message: string;
    Data: PaiementDto | null;
    Errors: string[];
}

interface PaiementGetProps {
    nt_num: number;
    nt_code: number;
}

export default function PaiementGet({
    nt_num,
    nt_code
}: PaiementGetProps) {

    const [paiement, setPaiement] = useState<PaiementDto | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchPaiement = async () => {

            setLoading(true);
            setError("");
            setPaiement(null);

            try {

                const response = await api.get<ApiResponse>(
                    "/NT/PaiementGet",
                    {
                        params: { nt_num, nt_code }
                    }
                );

                const result = response.data;

                if (result.Success && result.Data) {
                    setPaiement(result.Data);
                } else {
                    setError(
                        result.Errors?.join(", ") ||
                        result.Message ||
                        "Aucun paiement trouvé."
                    );
                }

            } catch (err: any) {

                console.error("Erreur PaiementGet :", err);

                setError(
                    err.response?.data?.Message ||
                    err.message ||
                    "Erreur lors du chargement du paiement."
                );

            } finally {
                setLoading(false);
            }
        };

        if (nt_num && nt_code) {
            fetchPaiement();
        }

    }, [nt_num, nt_code]);

    const formatDate = (date?: string) => {
        if (!date) return "-";

        return new Date(date + "T00:00:00").toLocaleDateString("fr-FR");
    };
   
    const { hasRole } = useAuth(); 
     
    return (
        <>
            {/* CHARGEMENT */}
            {loading && (
                <td className="px-5 py-4" colSpan={2}>
                    <Loader2 size={20} className="animate-spin" />
                    Chargement...
                </td>
            )}

            {/* ERREUR */}
            {!loading && error && (
                <td className="px-5 py-4" colSpan={2}>
                    <AlertCircle size={20} />
                    {error}
                </td>
            )}

            {/* FACTURE */}
            {!loading && paiement && (
                <td className="px-5 py-4">

                    {paiement.FACTURE_Num != null ? (

                        <div className="flex rounded-lg bg-slate-50 p-4 space-y-3">

                            <div>
                                <label className="text-xs text-slate-400">
                                    N° et date facture
                                </label>

                                <p className="font-medium text-slate-700">
                                    {paiement.FACTURE_Num} {formatDate(paiement.FACTURE_Date)}
                                </p>
                            </div>

                            <div className="ml-4">
                                <label className="text-xs text-slate-400">
                                    PJ
                                </label>

                                <p className="text-sm text-blue-600">
                                    {paiement.FACTURE_DocSrc || "-"}
                                </p>
                            </div>

                        </div>

                    ) : (
                        hasRole("NT") &&

                        <button
                            type="button"
                            onClick={() => {
                                // TODO : Ouvrir formulaire Ajouter Facture
                            }}
                            className="flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-100 transition-colors"
                        >
                            <Plus size={17} />
                            Ajouter facture
                        </button>

                    )}

                </td>
            )}

            {/* PAIEMENT */}
            {!loading && paiement && (
                <td className="px-5 py-4">

                    {paiement.PAYEMENT_Num != null ? (

                        <div className="flex rounded-lg bg-slate-50 p-4 space-y-3">

                            <div>
                                <label className="text-xs text-slate-400">
                                    N° BL et date paiement
                                </label>

                                <p className="font-medium text-slate-700">
                                    {paiement.PAYEMENT_Num} {formatDate(paiement.PAYEMENT_Date)}
                                </p>
                            </div>

                            <div className="ml-4">
                                <label className="text-xs text-slate-400">
                                    PJ
                                </label>

                                <p className="text-sm text-green-600">
                                    {paiement.PAYEMENT_DocSrc || "-"}
                                </p>
                            </div>

                        </div>

                    ) : (
                        hasRole("NT") &&

                        <button
                            type="button"
                            onClick={() => {
                                // TODO : Ouvrir formulaire Ajouter Paiement
                            }}
                            className="flex items-center gap-2 rounded-lg bg-green-50 px-4 py-2 text-sm font-semibold text-green-600 hover:bg-green-100 transition-colors"
                        >
                            <Plus size={17} />
                            Ajouter paiement
                        </button>

                    )}

                </td>
            )}

        </>
    );
}

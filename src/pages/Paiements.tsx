
import { useEffect, useState } from "react";
import axios from "axios";
import {
    RefreshCw,
    CalendarDays,
    AlertCircle,
    CreditCard
} from "lucide-react";

import api from "../services/tcaService";
import NTModal from "../components/nts/NTModal";
import PaiementGet from "../components/nts/PaiementGet";

interface PaiementItem {
    NT_Date: string;
    NT_Num: number;
    NT_Code: number;
    NT_ORG: string;
    NB_PFM: number;
    NB_TCA: number;
    PU: number;
    MONTANT: number;
    Nom: string;
}

export default function Paiements() {

    const [paiementList, setPaiementList] = useState<PaiementItem[]>([]);
    const [year, setYear] = useState(new Date().getFullYear());

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [showNTModal, setShowNTModal] = useState(false);
    const [selectedNTNum, setSelectedNTNum] = useState<number>(0);

    // Chargement de la liste des paiements
    const fetchPaiements = async (
        selectedYear: number,
        signal?: AbortSignal
    ) => {

        setLoading(true);
        setError("");

        try {

            const response = await api.get("/NT/PaiementList", {
                params: {
                    nt_year: selectedYear
                },
                signal
            });

            const body = response.data;

            const data = Array.isArray(body)
                ? body
                : body?.Data ?? body?.data;

            if (!Array.isArray(data)) {
                throw new Error("Format de réponse API invalide.");
            }

            setPaiementList(data);

        } catch (err: unknown) {

            if (
                axios.isCancel(err) ||
                (axios.isAxiosError(err) && err.code === "ERR_CANCELED")
            ) {
                return;
            }

            setPaiementList([]);

            if (axios.isAxiosError(err)) {
                setError(
                    err.response?.data?.Message ??
                    err.response?.data?.message ??
                    "Impossible de récupérer la liste des paiements."
                );
            } else {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Une erreur est survenue."
                );
            }

        } finally {
            if (!signal?.aborted) {
                setLoading(false);
            }
        }
    };

    // Chargement automatique à l'ouverture et au changement d'année
    useEffect(() => {

        const controller = new AbortController();

        fetchPaiements(year, controller.signal);

        return () => controller.abort();

    }, [year]);

    // Formatage des nombres
    const formatNumber = (value: number) =>
        new Intl.NumberFormat("fr-FR").format(value ?? 0);

    // Formatage de la date
    const formatDate = (value: string) => {
        if (!value) return "";
        return new Date(value).toLocaleDateString("fr-FR");
    };

    // Totaux
    const totalPFM = paiementList.reduce(
        (total, p) => total + (p.NB_PFM ?? 0), 0
    );

    const totalTCA = paiementList.reduce(
        (total, p) => total + (p.NB_TCA ?? 0), 0
    );

    const totalMontant = paiementList.reduce(
        (total, p) => total + (p.MONTANT ?? 0), 0
    );

    return (

        <div className="space-y-6">           
            
            {/* HEADER */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

                <div className="flex items-center gap-3">

                    <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                        <CreditCard size={25} />
                    </div>

                    <div>
                        <h1 className="text-xl font-bold text-slate-800 md:text-2xl">
                            Paiements
                        </h1>

                        <div className="flex items-center gap-2 mt-1">

                            <p className="text-sm text-gray-500">
                                Paiements effectués - Année {year}
                            </p>

                            <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                                {formatNumber(paiementList.length)}
                            </span>

                        </div>
                    </div>

                </div>

                <div className="flex flex-wrap items-center gap-2">

                    {/* ANNEE */}
                    <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5">

                        <CalendarDays size={18} className="text-slate-500" />

                        <input
                            type="number"
                            value={year}
                            onChange={(e) => setYear(Number(e.target.value))}
                            className="w-20 outline-none text-sm font-semibold text-slate-700"
                            min="2020"
                            max="2027"
                        />

                    </div>

                    {/* ACTUALISER */}
                    <button
                        onClick={() => fetchPaiements(year)}
                        disabled={loading}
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

            {/* ERREUR */}
            {error && (

                <div className="flex items-center gap-2 p-4
                                bg-red-50 border border-red-200
                                text-red-700 rounded-lg">

                    <AlertCircle size={20} />

                    <span>{error}</span>

                </div>

            )}

            {/* TABLEAU */}
            <div className="bg-white rounded-xl shadow-sm
                            border border-slate-200 overflow-hidden">                

                <div className="overflow-x-auto">

                    <table className="w-full text-sm text-left">

                        <thead className="bg-gray-50 text-gray-600
                                          uppercase text-xs">

                            <tr>

                                <th className="px-5 py-4">
                                    N° - Ordre - Date NT
                                </th>                                

                                <th className="px-5 py-4">
                                    Entité
                                </th>                                

                                <th className="px-5 py-4 text-right">
                                    Montant
                                </th>

                                <th className="px-5 py-4">
                                    Facture
                                </th>

                                <th className="px-5 py-4">
                                    Paiement
                                </th>

                            </tr>

                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {loading ? (

                                <tr>
                                    <td colSpan={7}
                                        className="text-center py-10 text-gray-500">

                                        <RefreshCw
                                            className="animate-spin inline mr-2"
                                            size={18}
                                        />

                                        Chargement des paiements...

                                    </td>
                                </tr>

                            ) : error ? (

                                <tr>
                                    <td colSpan={7}
                                        className="text-center py-10 text-gray-400">

                                        Chargement impossible.

                                    </td>
                                </tr>

                            ) : paiementList.length === 0 ? (

                                <tr>
                                    <td colSpan={7}
                                        className="text-center py-10 text-gray-400">

                                        Aucun paiement trouvé pour cette année.

                                    </td>
                                </tr>

                            ) : (

                                paiementList.map((p, index) => (

                                    <tr
                                        key={`${p.NT_Num}-${p.NT_Code}-${index}`}
                                        className="hover:bg-blue-50 transition"
                                    >

                                        <td className="px-5 py-4 font-semibold text-[#224abe] whitespace-nowrap">

                                            <button
                                                type="button"                                                
                                                onClick={() => {
                                                setSelectedNTNum(Number(p.NT_Num));
                                                setShowNTModal(true);
                                                }}
                                                className="text-blue-600 font-semibold hover:text-blue-800 hover:underline"
                                            >
                                                {p.NT_Num} - {p.NT_Code} - {formatDate(p.NT_Date)}
                                            </button>

                                        </td>                                       

                                        <td className="px-5 py-4">
                                            {p.Nom}
                                        </td>
                                                                                

                                        <td className="px-5 py-4 text-right font-semibold text-gray-800">

                                            {formatNumber(p.MONTANT)}

                                        </td>

                                        <PaiementGet
                                            nt_num={p.NT_Num}
                                            nt_code={p.NT_Code}
                                        />                                        

                                    </tr>

                                ))

                            )}

                        </tbody>

                        {!loading && !error && paiementList.length > 0 && (

                            <tfoot className="bg-gray-50 font-bold">

                                <tr>

                                    <td className="px-5 py-4" colSpan={2}>
                                        TOTAL
                                    </td>

                                    <td className="px-5 py-4 text-right">
                                        {formatNumber(totalMontant)}
                                    </td>
                                    
                                    <td className="px-5 py-4 text-right">
                                        
                                    </td>

                                    <td className="px-5 py-4 text-right">
                                        
                                    </td>

                                </tr>

                            </tfoot>

                        )}

                    </table>

                </div>

            </div>

            <NTModal
                show={showNTModal}
                onClose={() => setShowNTModal(false)}
                ntNum={selectedNTNum}
            />

        </div>
    );
}

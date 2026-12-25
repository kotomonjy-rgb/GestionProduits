
import { useEffect, useState } from "react";
import axios from "axios";
import {
    RefreshCw,
    CalendarDays,
    AlertCircle,
    PlusCircle,
    CreditCard
} from "lucide-react";
import api from "../services/tcaService";
import NTModal from "../components/nts/NTModal";
import { useAuth } from "../contexts/AuthContext";

interface NTItem {
    NT_Num: number | string;
    NT_Date: string;
    NB_TCA: number;
    NB_PFM: number;
    PU: number;
    MONTANT: number;
}

export default function NT() {

    const [ntList, setNtList] = useState<NTItem[]>([]);
    const [year, setYear] = useState(new Date().getFullYear());
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

     const [showNTModal, setShowNTModal] = useState(false);
     const [selectedNTNum, setSelectedNTNum] = useState<number>(0);

    // Chargement de la liste des NT
    const fetchNT = async (selectedYear: number, signal?: AbortSignal) => {
        setLoading(true);
        setError("");

        try {
            const response = await api.get("/NT/NTList", {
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

            setNtList(data);

        } catch (err: unknown) {

            if (axios.isCancel(err) ||
                (axios.isAxiosError(err) && err.code === "ERR_CANCELED")) {
                return;
            }

            setNtList([]);

            if (axios.isAxiosError(err)) {
                setError(
                    err.response?.data?.Message ??
                    err.response?.data?.message ??
                    "Impossible de récupérer la liste des NT."
                );
            } else {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Une erreur est survenue."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    // Chargement automatique à l'ouverture et au changement d'année
    useEffect(() => {
        const controller = new AbortController();

        fetchNT(year, controller.signal);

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

    // Total des montants
    const totalMontant = ntList.reduce(
        (total, nt) => total + (nt.MONTANT ?? 0), 0
    );

    const totalTCA = ntList.reduce(
        (total, nt) => total + (nt.NB_TCA ?? 0), 0
    );

    const handleNTEnregistre = async () => {
        setShowNTModal(false);
        await fetchNT(year);
    };

    const { hasRole } = useAuth(); 

    return (
        <div className="space-y-6">

            {/* HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center
                            sm:justify-between gap-4">                

                <div className="flex items-center gap-3">

                    <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                        <CreditCard size={25} />
                    </div>

                    <div>
                        <h1 className="text-xl font-bold text-slate-800 md:text-2xl">
                            Note de Travail
                        </h1>

                        <div className="flex items-center gap-2 mt-1">

                            <p className="text-sm text-gray-500">
                                NT de l'année {year}
                            </p>

                            <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                                {formatNumber(ntList.length)}
                            </span>

                        </div>
                    </div>

                </div>

                <div className="flex items-center gap-2">

                    <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 bg-white">

                        <CalendarDays size={18} className="text-gray-500" />

                        <input
                            type="number"
                            value={year}
                            onChange={(e) => setYear(Number(e.target.value))}
                            className="w-20 outline-none text-sm font-semibold"
                            min="2020"
                            max="2027"
                        />
                    </div>

                    <button
                        onClick={() => fetchNT(year)}
                        disabled={loading}
                        className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50"
                    >
                        <RefreshCw
                            size={16}
                            className={loading ? "animate-spin" : ""}
                        />
                        Actualiser
                    </button>
                    {
                        hasRole("NT") &&
                        <button
                            type="button"
                            onClick={() => {
                                setSelectedNTNum(0);
                                setShowNTModal(true);
                                }}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium
                                        text-white bg-blue-600 hover:bg-blue-700 rounded-lg
                                        transition-colors"
                            >
                            <PlusCircle className="w-4 h-4" />
                            Créer NT
                        </button>
                    }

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
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                

                <div className="overflow-x-auto">

                    <table className="w-full text-sm text-left">

                        <thead className="bg-gray-50 text-gray-600
                                          uppercase text-xs">
                            <tr>
                                <th className="px-5 py-4">N° - Date</th>
                                <th className="px-5 py-4 text-right">
                                    NB TCA
                                </th>                                
                                <th className="px-5 py-4 text-right">
                                    Montant
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {loading ? (

                                <tr>
                                    <td colSpan={3}
                                        className="text-center py-10 text-gray-500">
                                        <RefreshCw className="animate-spin inline mr-2"
                                                   size={18} />
                                        Chargement des NT...
                                    </td>
                                </tr>

                            ) : error ? (

                                <tr>
                                    <td colSpan={3}
                                        className="text-center py-10 text-gray-400">
                                        Chargement impossible.
                                    </td>
                                </tr>

                            ) : ntList.length === 0 ? (

                                <tr>
                                    <td colSpan={3}
                                        className="text-center py-10 text-gray-400">
                                        Aucun NT trouvé pour cette année.
                                    </td>
                                </tr>

                            ) : (

                                ntList.map((nt, index) => (

                                    <tr
                                        key={`${nt.NT_Num}-${index}`}
                                        className="hover:bg-blue-50 transition"
                                    >
                                        <td className="px-5 py-4 font-semibold
                                                       text-[#224abe]">                                           
                                            <button
                                                type="button"                                                
                                                onClick={() => {
                                                setSelectedNTNum(Number(nt.NT_Num));
                                                setShowNTModal(true);
                                                }}
                                                className="text-blue-600 font-semibold hover:text-blue-800 hover:underline"
                                            >
                                                {nt.NT_Num} - {formatDate(nt.NT_Date)}
                                            </button>                                            
                                        </td>                                        

                                        <td className="px-5 py-4 text-right">
                                            {formatNumber(nt.NB_TCA)}
                                        </td>                                        

                                        <td className="px-5 py-4 text-right
                                                       font-semibold text-gray-800">
                                            {formatNumber(nt.MONTANT)}
                                        </td>
                                    </tr>

                                ))

                            )}

                        </tbody>

                        {!loading && !error && ntList.length > 0 && (
                            <tfoot className="bg-gray-50 font-bold">
                                <tr>
                                    <td className="px-5 py-4">
                                        TOTAL
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        {formatNumber(totalTCA)}
                                    </td>                                    
                                    <td className="px-5 py-4 text-right">
                                        {formatNumber(totalMontant)}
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
                onSuccess={handleNTEnregistre}
                ntNum={selectedNTNum}
            />

        </div>
    );
}

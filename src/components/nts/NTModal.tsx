
import { useEffect, useState } from "react";
import tcaService from "../../services/tcaService";
import { X, FileText, Loader2, Printer, Save } from "lucide-react";
import api from "../../services/tcaService";
import { useAuth } from "../../contexts/AuthContext";

interface NTModalProps {
    ntNum: number;
    show: boolean;
    onClose: () => void; 
    onSuccess?: () => void | Promise<void>;
}

type NTItem = Record<string, unknown>;

export default function NTModal({
    ntNum,
    show,
    onClose,
    onSuccess 
}: NTModalProps) {

  const [nts, setNts] = useState<NTItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!show) return;

    let active = true;

    const fetchNT = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await tcaService.get(
          `/NT/NTGet?nt_num=${ntNum}`
        );

        // Compatible avec ApiResponseDto<T> ou une réponse directe
        const result = response.data?.Data 

        const rows = Array.isArray(result)
          ? result
          : result && typeof result === "object"
            ? [result]
            : [];

        if (active) {
          setNts(rows);
        }

      } catch (err) {
        console.error("Erreur récupération NT :", err);

        if (active) {
          setError("Impossible de récupérer les données du NT.");
          setNts([]);
        }

      } finally {
        if (active) setLoading(false);
      }
    };

    fetchNT();

    return () => {
      active = false;
    };
  }, [show, ntNum]);

  if (!show) return null;

  const formatValue = (value: unknown) => {
    if (value === null || value === undefined) return "";

    if (typeof value === "boolean") {
      return value ? "Oui" : "Non";
    }

    if (typeof value === "object") {
      return JSON.stringify(value);
    }

    return String(value);
  }; 

  const handleEnregistrer = async () => {
      try {
          setLoading(true);

          const response = await api.get("/NT/NTInsert");
          console.log("Réponse API :", response.data);

          const result = response.data;

          const success = result.Success;
          const message = result.Message;
          const nt_num = result.Data;

          if (success) {

              console.log(`NT N° ${nt_num} enregistré avec succès.`);

              await onSuccess();

          } else {
              console.error(message);
          }

      } catch (error: any) {
          console.error(error);

          alert(
              error.response?.data?.message ||
              "Erreur lors de l'enregistrement du NT."
          );
      } finally {
          setLoading(false);
      }
  };

  const { hasRole } = useAuth(); 
  
  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 p-3"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[85vh] bg-white rounded-xl shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >

        {/* HEADER */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />

            <h2 className="text-lg font-semibold text-gray-800">
              Note de travail - N° {ntNum}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100"
            title="Fermer"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-auto p-5">

          {loading && (
            <div className="flex justify-center items-center py-10 gap-2 text-gray-500">
              <Loader2 className="w-5 h-5 animate-spin" />
              Chargement...
            </div>
          )}

          {error && (
            <div className="p-3 text-sm text-red-600 bg-red-50 rounded-lg">
              {error}
            </div>
          )}

          {!loading && !error && nts.length === 0 && (
            <div className="text-center py-10 text-gray-500">
              Aucune TCA en attente de NT.
            </div>
          )}

          {!loading && !error && nts.length > 0 && (
            
            <div className="overflow-x-auto rounded-lg">
            <table className="w-full text-sm text-left">
                <thead className="bg-gray-100 text-gray-700">
                    <tr>
                        <th className="px-4 py-3 font-semibold whitespace-nowrap">N° d'ordre</th>
                        <th className="px-4 py-3 font-semibold whitespace-nowrap">Entité </th>
                        <th className="px-4 py-3 font-semibold whitespace-nowrap text-right">Nbr Plateforme</th>
                        <th className="px-4 py-3 font-semibold whitespace-nowrap text-right">Nbr TCA</th>
                        <th className="px-4 py-3 font-semibold whitespace-nowrap text-right">PU</th>
                        <th className="px-4 py-3 font-semibold whitespace-nowrap text-right">Montant</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                {nts.map((nt, index) => {
                    const nbPfm = Number(nt.NB_PFM) || 0;
                    const nbTca = Number(nt.NB_TCA) || 0;
                    const pu = Number(nt.PU) || 0;

                    const montant = nbPfm * nbTca * pu;

                    return (
                    <tr
                        key={index}
                        className="hover:bg-blue-50 transition-colors"
                    >
                        <td className="px-4 py-3 whitespace-nowrap">
                        {formatValue(nt.NT_Code)}
                        </td>

                        <td className="px-4 py-3 whitespace-nowrap">                            
                        {formatValue(nt.NT_ORG)} - {formatValue(nt.Nom)}
                        </td>

                        <td className="px-4 py-3 text-right">
                        {nbPfm.toLocaleString("fr-FR")}
                        </td>

                        <td className="px-4 py-3 text-right">
                        {nbTca.toLocaleString("fr-FR")}
                        </td>

                        <td className="px-4 py-3 text-right">
                        {pu.toLocaleString("fr-FR")}
                        </td>

                        <td className="px-4 py-3 text-right font-semibold">
                        {montant.toLocaleString("fr-FR")}
                        </td>
                    </tr>
                    );
                })}
                </tbody>
            </table>
            </div>

          )}

        </div>
       

        {/* FOOTER */}
        <div className="flex items-center px-5 py-3 border-t border-slate-200">

            {/* Bouton Enregistrer à gauche */}
            {ntNum == 0 && nts.length > 0 && hasRole("NT") && (
                <button
                    type="button"
                    onClick={handleEnregistrer}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium
                              text-white bg-blue-600 hover:bg-blue-700 rounded-lg mr-auto"
                >
                    <Save className="w-4 h-4" />
                    Enregistrer
                </button>
            )}

            {/* Bouton Imprimer à gauche */}
            {ntNum > 0 && hasRole("NT") &&(
                <button
                    type="button"
                    onClick={() => window.print()}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium
                              text-white bg-blue-600 hover:bg-blue-700 rounded-lg mr-auto"
                >
                    <Printer className="w-4 h-4" />
                    Imprimer
                </button>
            )}

            {/* Bouton Fermer toujours à droite */}
            <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 text-sm font-medium text-white
                          bg-gray-600 hover:bg-gray-700 rounded-lg ml-auto"
            >
                Fermer
            </button>

        </div>

      </div>
    </div>
  );
}

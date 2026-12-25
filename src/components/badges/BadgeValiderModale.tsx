import { useState, useEffect } from "react";
import { X, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import type { ValiderDto } from "../../types/ValiderDto";
import api from "../../services/tcaService";
import axios from "axios";

interface BadgeValiderModaleProps {
  isOpen: boolean;
  data: ValiderDto | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function BadgeValiderModale({
  isOpen,
  data,
  onSuccess,
  onCancel,
}: BadgeValiderModaleProps) {
  const [motif, setMotif] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Réinitialiser le motif à chaque ouverture/fermeture
  useEffect(() => {
    if (isOpen) {
      setMotif(data?.Motif ?? "");
    } else {
      setMotif("");
      setError("");
    }
  }, [isOpen, data]);

  // Ne rien afficher si la modale est fermée ou sans données
  if (!isOpen || !data) return null;

  const motifObligatoire = data.EtatEnd === 0 || data.EtatEnd === 2;
  const motifInvalide = motifObligatoire && !motif.trim(); 

  const getActionColor = () => {
    if (data.EtatEnd === 0 || data.EtatEnd === 2) {
      return "text-red-700 bg-red-50";
    }
    return "text-green-700 bg-green-50";
  };

  const enregistrer = async () => {

      if (loading) return;

      if (motifInvalide) {
          setError("Le motif est obligatoire pour cette opération.");
          return;
      }

      setLoading(true);
      setError("");

      try {
          const validation: ValiderDto = {
              ...data,
              Motif: motif.trim()
          };

          const response = await api.post(
              "/Tca/TcaValider",
              validation
          );

          // Vérifier la réponse API
          if (response.data?.Success === false) {
              setError(
                  response.data.Message ||
                  "La validation du badge a échoué."
              );
              return;
          }

          // Actualiser BadgeDetailsModal et BadgeTable
          await onSuccess();

          // Fermer BadgeValiderModale
          onCancel();

      }
      catch (err: any) {

          if (axios.isAxiosError(err)) {

              setError(
                  err.response?.data?.Message ||
                  err.response?.data?.message ||
                  (err.response
                      ? `Erreur HTTP ${err.response.status}`
                      : "Impossible de contacter le serveur API.")
              );

          } else {
              setError("Une erreur inattendue est survenue.");
          }

      }
      finally {
          setLoading(false);
      }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onClick={() => !loading && onCancel()}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Confirmation
            </h2>
            <p className="text-sm text-gray-500">
              {data.Code_badge} — {data.Nom}
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-5 px-6 py-5">
          <div className={`rounded-lg p-4 ${getActionColor()}`}>
            <div className="flex items-center gap-2">
              <AlertCircle size={18} />
              <span className="font-semibold">{data.Action}</span>
            </div>
          </div>

          {error && (
              <div className="mt-3 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-600" />
                  <span className="font-medium">{error}</span>
              </div>
          )}

          {/* Motif */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Motif
              {motifObligatoire ? (
                <span className="ml-1 text-red-600">*</span>
              ) : (
                <span className="ml-1 text-gray-400">(facultatif)</span>
              )}
            </label>

            <textarea
              value={motif}
              onChange={(e) => setMotif(e.target.value)}
              rows={3}
              placeholder={
                motifObligatoire
                  ? "Veuillez indiquer le motif..."
                  : "Saisir un motif (facultatif)..."
              }
              className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:ring-2 ${
                motifInvalide
                  ? "border-red-400 focus:ring-red-100"
                  : "border-gray-300 focus:border-blue-500 focus:ring-blue-100"
              }`}
            />

            {motifInvalide && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle size={14} />
                Le motif est obligatoire pour cette action.
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t bg-gray-50 px-6 py-4">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50"
          >
            Annuler
          </button>

          <button
            type="button"
            onClick={enregistrer}
            disabled={loading || motifInvalide}
            className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Traitement...
              </>
            ) : (
              <>
                <CheckCircle size={16} />
                Confirmer
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useState } from "react";
import {
    X,
    Search,
    Users,
    Loader2,
    Check,
    UserPlus,
    RefreshCw
} from "lucide-react";

import api from "../../services/tcaService";

import type { UserRoleDto } from "../../types/UserRole";

interface UserAvailableModalProps {
    role: string;
    roleNom?: string;
    onClose: () => void;
    onAdd: (matricules: string[]) => Promise<void>;
}

export default function UserAvailableModal({
    role,
    roleNom,
    onClose,
    onAdd
}: UserAvailableModalProps) {

    const [utilisateurs, setUtilisateurs] = useState<UserRoleDto[]>([]);
    const [selected, setSelected] = useState<string[]>([]);
    const [recherche, setRecherche] = useState("");

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // Chargement des utilisateurs disponibles
    const chargerUtilisateurs = async () => {
        try {
            setLoading(true);
            setError("");
            setSelected([]);

            const response = await api.get(
                "/UserRole/UserAvailableList",
                {
                    params: { role }
                }
            );

            if (response.data.Success) {
                setUtilisateurs(response.data.Data || []);
            } else {
                setUtilisateurs([]);
                setError(
                    response.data.Message ||
                    "Impossible de charger les utilisateurs."
                );
            }

        } catch (err) {
            console.error(err);
            setError("Erreur lors du chargement des utilisateurs.");
            setUtilisateurs([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        chargerUtilisateurs();
    }, [role]);

    // Recherche locale
    const utilisateursFiltres = useMemo(() => {
        const terme = recherche.toLowerCase().trim();

        if (!terme) return utilisateurs;

        return utilisateurs.filter(u =>
            [
                u.Matricule,
                u.Nom,
                u.Fonction,
                u.Direction,
                u.Departement
            ]
                .filter(Boolean)
                .some(v => v!.toLowerCase().includes(terme))
        );
    }, [utilisateurs, recherche]);

    // Sélection individuelle
    const toggleSelection = (matricule: string) => {
        setSelected(prev =>
            prev.includes(matricule)
                ? prev.filter(m => m !== matricule)
                : [...prev, matricule]
        );
    };

    // Sélectionner / désélectionner tous les résultats filtrés
    const tousSelectionnes =
        utilisateursFiltres.length > 0 &&
        utilisateursFiltres.every(u =>
            selected.includes(u.Matricule)
        );

    const toggleTous = () => {
        const matriculesFiltres = utilisateursFiltres.map(
            u => u.Matricule
        );

        if (tousSelectionnes) {
            setSelected(prev =>
                prev.filter(m => !matriculesFiltres.includes(m))
            );
        } else {
            setSelected(prev =>
                Array.from(new Set([...prev, ...matriculesFiltres]))
            );
        }
    };

    // Ajouter les utilisateurs sélectionnés
    const handleAjouter = async () => {
        if (selected.length === 0) return;

        try {
            setSaving(true);
            setError("");

            await onAdd(selected);

            // Fermer uniquement si l'ajout a réussi
            onClose();

        } catch (err) {
            console.error("Erreur ajout utilisateurs :", err);

            // Garder le modal ouvert
            setError(
                err instanceof Error
                    ? err.message
                    : "Erreur lors de l'ajout des utilisateurs."
            );

        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3">

            <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">

                {/* En-tête */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200">

                    <div className="flex items-center gap-3">

                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                            <UserPlus size={23} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-slate-800">
                                Ajouter des utilisateurs
                            </h2>

                            <div className="flex flex-wrap items-center">
                                <p className="text-sm text-slate-500">Membres du rôle : </p>
                                <p className="text-md font-bold text-slate-800">{roleNom || role}</p>
                            </div>
                        </div>

                    </div>

                    <button
                        onClick={onClose}
                        disabled={saving}
                        className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
                    >
                        <X size={21} />
                    </button>

                </div>

                {/* Recherche et statistiques */}
                <div className="p-5 space-y-4 border-b border-slate-100">

                    <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">

                        <div className="relative flex-1">

                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                value={recherche}
                                onChange={e => setRecherche(e.target.value)}
                                placeholder="Rechercher un utilisateur..."
                                className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                        <button
                            onClick={chargerUtilisateurs}
                            disabled={loading || saving}
                            className="flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-300 rounded-lg text-sm hover:bg-slate-50"
                        >
                            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
                            Actualiser
                        </button>

                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">

                        <div className="flex items-center gap-2 text-sm text-slate-600">
                            <Users size={18} className="text-blue-600" />
                            <span>
                                <strong>{utilisateursFiltres.length}</strong> utilisateur(s) disponible(s)
                            </span>
                        </div>

                        <div className="text-sm font-semibold text-blue-700">
                            {selected.length} sélectionné(s)
                        </div>

                    </div>

                </div>

                {/* Tableau */}
                <div className="flex-1 overflow-auto min-h-0">

                    <table className="w-full text-sm text-left">

                        <thead className="bg-slate-50 text-xs uppercase text-slate-600 sticky top-0 z-10">
                            <tr>

                                <th className="px-5 py-4 w-12">
                                    <input
                                        type="checkbox"
                                        checked={tousSelectionnes}
                                        onChange={toggleTous}
                                        disabled={loading || utilisateursFiltres.length === 0}
                                        className="w-4 h-4 accent-blue-600 cursor-pointer"
                                        title="Tout sélectionner"
                                    />
                                </th>
                                
                                <th className="px-4 py-4">Nom</th>
                                <th className="px-4 py-4">Fonction</th>
                                <th className="px-4 py-4">Direction/Département</th>

                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">

                            {loading && (
                                <tr>
                                    <td colSpan={6} className="py-14 text-center">
                                        <Loader2 className="animate-spin inline text-blue-600" size={28} />
                                        <p className="mt-2 text-slate-500">
                                            Chargement des utilisateurs...
                                        </p>
                                    </td>
                                </tr>
                            )}

                            {!loading && error && (
                                <tr>
                                    <td colSpan={6} className="py-10 text-center text-red-500">
                                        {error}
                                    </td>
                                </tr>
                            )}

                            {!loading && !error && utilisateursFiltres.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="py-14 text-center text-slate-500">
                                        Aucun utilisateur disponible pour ce rôle.
                                    </td>
                                </tr>
                            )}

                            {!loading && !error && utilisateursFiltres.map(u => {
                                const checked = selected.includes(u.Matricule);

                                return (
                                    <tr
                                        key={u.Matricule}
                                        onClick={() => toggleSelection(u.Matricule)}
                                        className={`cursor-pointer transition-colors ${
                                            checked
                                                ? "bg-blue-50"
                                                : "hover:bg-slate-50"
                                        }`}
                                    >

                                        <td className="px-5 py-4">
                                            <input
                                                type="checkbox"
                                                checked={checked}
                                                onChange={() => toggleSelection(u.Matricule)}
                                                onClick={e => e.stopPropagation()}
                                                className="w-4 h-4 accent-blue-600 cursor-pointer"
                                            />
                                        </td>

                                        <td className="px-4 py-4 font-semibold text-slate-700 whitespace-nowrap">
                                            {u.Matricule} - {u.Nom || "-"}
                                        </td>                                        

                                        <td className="px-4 py-4 text-slate-600">
                                            {u.Fonction || "-"}
                                        </td>

                                        <td className="px-4 py-4 text-slate-600">
                                            {u.Direction || "-"}/{u.Departement || "-"}
                                        </td>

                                    </tr>
                                );
                            })}

                        </tbody>

                    </table>

                </div>

                {/* Pied du modal */}
                <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 rounded-b-2xl flex flex-col-reverse sm:flex-row justify-between items-center gap-3">

                    <button
                        onClick={onClose}
                        disabled={saving}
                        className="w-full sm:w-auto px-5 py-2.5 border border-slate-300 rounded-lg text-slate-600 hover:bg-white"
                    >
                        Annuler
                    </button>

                    <button
                        onClick={handleAjouter}
                        disabled={saving || selected.length === 0}
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {saving ? (
                            <>
                                <Loader2 size={18} className="animate-spin" />
                                Ajout en cours...
                            </>
                        ) : (
                            <>
                                <Check size={18} />
                                Ajouter ({selected.length})
                            </>
                        )}
                    </button>

                </div>

            </div>

        </div>
    );
}

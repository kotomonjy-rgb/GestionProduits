
import { useEffect, useMemo, useState } from "react";
import {   
    Search,  
    Loader2,
    UserMinus,
    Users
} from "lucide-react";

import api from "../services/tcaService";

import type { UserRoleDto, RoleDto } from "../types/UserRole";
import UserAvailableModal from "../components/user/UserAvailableModal";
import ConfirmModal from "../layouts/ConfirmModal";
import { useAuth } from "../contexts/AuthContext";

export default function Utilisateurs() {

    const [roles, setRoles] = useState<RoleDto[]>([]);
    const [utilisateurs, setUtilisateurs] = useState<UserRoleDto[]>([]);

    const [role, setRole] = useState("lire");
    const [recherche, setRecherche] = useState("");

    const [loading, setLoading] = useState(false);
    const [loadingRoles, setLoadingRoles] = useState(false);
    const [error, setError] = useState("");

    const [showAvailableModal, setShowAvailableModal] = useState(false);

    const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [deleting, setDeleting] = useState(false);

    // Chargement des rôles
    const chargerRoles = async () => {
        try {
            setLoadingRoles(true);

            const response = await api.get("/UserRole/RoleList");

            if (response.data.Success) {
                setRoles(response.data.Data || []);
            }

        } catch (err) {
            console.error("Erreur chargement rôles :", err);
        } finally {
            setLoadingRoles(false);
        }
    };

    // Chargement des utilisateurs selon le rôle
    const chargerUtilisateurs = async () => {
        if (!role) {
            setUtilisateurs([]);
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await api.get(
                "/UserRole/UserByRoleList",
                {
                    params: { role }
                }
            );

            if (response.data.Success) {
                setUtilisateurs(response.data.Data || []);
            } else {
                setUtilisateurs([]);
                setError(response.data.Message || "Erreur de chargement.");
            }

        } catch (err) {
            console.error("Erreur chargement utilisateurs :", err);
            setUtilisateurs([]);
            setError("Impossible de charger la liste des utilisateurs.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        chargerRoles();
    }, []);

    useEffect(() => {
        setSelectedUsers([]);
        chargerUtilisateurs();
    }, [role]);

    // Filtrage local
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
                .some(valeur =>
                    valeur!.toLowerCase().includes(terme)
                )
        );
    }, [utilisateurs, recherche]);

    const handleAjouterUtilisateurs = async (matricules: string[]) => {

        const response = await api.post("/UserRole/UserAdd", {
            Role: role,
            Matricules: matricules
        });

        if (!response.data.Success) {
            throw new Error(
                response.data.Message ||
                "Erreur lors de l'ajout des utilisateurs."
            );
        }

        await chargerUtilisateurs();
    };

    const toggleUserSelection = (matricule: string) => {
        setSelectedUsers(prev =>
            prev.includes(matricule)
                ? prev.filter(m => m !== matricule)
                : [...prev, matricule]
        );
    };    

    const toggleSelectAll = () => {
        const matricules = utilisateursFiltres.map(u => u.Matricule);

        const allSelected =
            matricules.length > 0 &&
            matricules.every(m => selectedUsers.includes(m));

        setSelectedUsers(prev =>
            allSelected
                ? prev.filter(m => !matricules.includes(m))
                : [...new Set([...prev, ...matricules])]
        );
    };

    const handleSupprimerUtilisateurs = async () => {
        try {
            setDeleting(true);

            const response = await api.post("/UserRole/UserDelete", {
                Role: role,
                Matricules: selectedUsers
            });

            if (!response.data.Success) {
                throw new Error(
                    response.data.Message ||
                    "Erreur lors du retrait des utilisateurs."
                );
            }

            await chargerUtilisateurs();

            setSelectedUsers([]);
            setShowDeleteConfirm(false);

        } catch (error) {
            console.error("Erreur retrait utilisateurs :", error);

            alert(
                error instanceof Error
                    ? error.message
                    : "Impossible de retirer les utilisateurs."
            );

        } finally {
            setDeleting(false);
        }
    };    

    const { hasRole } = useAuth();    

    return (
        <div className="space-y-6">

            {/* Titre*/}
            <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                    <Users size={26} />
                </div>

                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Utilisateurs par rôle                 
                    </h1>
                    <p className="text-sm font-semibold text-blue-700">
                        Liste des utilisateurs et leurs affectations aux rôles.
                    </p>
                </div>
                {
                    deleting &&  <span></span>
                }
            </div>       

            {/* Filtres */}
            <div className="bg-white rounded-xl border border-slate-200 p-5">

                <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 p-4">

                    {/* Sélection du rôle */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Rôle
                        </label>

                        <select
                            value={role}
                            onChange={e => setRole(e.target.value)}
                            disabled={loadingRoles}
                            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            {loadingRoles && (
                                <option value="">Chargement...</option>
                            )}

                            {!loadingRoles && roles.map(r => (
                                <option key={r.Code} value={r.Code}>
                                    {r.Nom}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Recherche */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Rechercher un utilisateur
                        </label>

                        <div className="relative">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                value={recherche}
                                onChange={e => setRecherche(e.target.value)}
                                placeholder="Nom, fonction, direction..."
                                className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                     {/* ajouter utilisateur */}
                     { hasRole("SA") &&
                        <div className="ml-auto">
                            <label className="block text-sm font-medium mb-2">
                                {utilisateursFiltres.length} membre(s)
                            </label>
                            <button
                                onClick={() => setShowAvailableModal(true)}
                                className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                            >
                                + Ajouter utilisateur
                            </button>
                        </div>
                     }
                     
                     {hasRole("SA") && selectedUsers.length > 0 && (
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                {selectedUsers.length} / {utilisateursFiltres.length} selectionné(s)
                            </label>
                            <button
                                onClick={() => setShowDeleteConfirm(true)}
                                className="flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium"
                            >
                                <UserMinus size={18} />
                                Retirer du rôle ({selectedUsers.length})
                            </button>
                        </div>
                        
                    )}
                    

                </div>

            </div>         

            {/* Tableau */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">

                <div className="overflow-x-auto">

                    <table className="w-full text-sm text-left">

                        <thead className="bg-slate-50 text-slate-600 uppercase text-xs">
                            <tr>
                                {hasRole("SA") &&
                                    <th className="px-5 py-4 w-12">
                                        <input
                                            type="checkbox"
                                            checked={
                                                utilisateursFiltres.length > 0 &&
                                                utilisateursFiltres.every(u =>
                                                    selectedUsers.includes(u.Matricule)
                                                )
                                            }
                                            onChange={toggleSelectAll}
                                            className="w-4 h-4 accent-blue-600"
                                        />
                                    </th>
                                }
                                
                                <th className="px-5 py-4">Nom</th>
                                <th className="px-5 py-4">Fonction</th>
                                <th className="px-5 py-4">Direct°./Département.</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">

                            {loading && (
                                <tr>
                                    <td colSpan={3} className="py-12 text-center">
                                        <Loader2 className="animate-spin inline text-blue-600" size={28} />
                                        <p className="text-slate-500 mt-2">
                                            Chargement des utilisateurs...
                                        </p>
                                    </td>
                                </tr>
                            )}

                            {!loading && error && (
                                <tr>
                                    <td colSpan={3} className="py-10 text-center text-red-500">
                                        {error}
                                    </td>
                                </tr>
                            )}

                            {!loading && !error && utilisateursFiltres.length === 0 && (
                                <tr>
                                    <td colSpan={3} className="py-12 text-center text-slate-500">
                                        Aucun utilisateur trouvé.
                                    </td>
                                </tr>
                            )}

                            {!loading && !error && utilisateursFiltres.map((u) => (

                                <tr
                                    key={u.Matricule}
                                    className="hover:bg-slate-50 transition-colors"
                                >     
                                    {hasRole("SA") &&
                                        <td className="px-5 py-4">
                                            <input
                                                type="checkbox"
                                                checked={selectedUsers.includes(u.Matricule)}
                                                onChange={() => toggleUserSelection(u.Matricule)}
                                                className="w-4 h-4 accent-blue-600"
                                            />
                                        </td>
                                    }                              
                                    
                                    <td className="px-5 py-4 font-semibold text-slate-700">
                                        {u.Matricule} - {u.Nom || "-"}
                                    </td>

                                    <td className="px-5 py-4 text-slate-600">
                                        {u.Fonction || "-"}
                                    </td>

                                    <td className="px-5 py-4 text-slate-600">
                                        {u.Direction || "-"}/{u.Departement || "-"}
                                    </td>
                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

                {/* Pied du tableau */}
                {!loading && !error && utilisateursFiltres.length > 0 && (
                    <div className="px-5 py-3 border-t border-slate-200 bg-slate-50 text-xs text-slate-500">
                        Affichage de {utilisateursFiltres.length} utilisateur(s)
                        sur {utilisateurs.length}.
                    </div>
                )}

            </div>

            {showAvailableModal && (
                <UserAvailableModal
                    role={role}
                    roleNom={roles.find(r => r.Code === role)?.Nom}
                    onClose={() => setShowAvailableModal(false)}
                    onAdd={handleAjouterUtilisateurs}
                />
            )}

            <ConfirmModal
                    isOpen={showDeleteConfirm}
                    title="Retirer les utilisateurs"
                    message={`Voulez-vous vraiment retirer ${selectedUsers.length} utilisateur(s) du rôle ${role} ?`}
                    onConfirm={handleSupprimerUtilisateurs}
                    onCancel={() => setShowDeleteConfirm(false)}
                    // loading={deleting}
                />

        </div>
    );
}

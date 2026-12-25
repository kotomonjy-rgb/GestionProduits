
import {
    Search,
    Eye,
    Pencil,
    Trash2,
    CheckCircle2,
    XCircle,
    ChevronLeft,
    ChevronRight,
    Inbox,
    AlertCircle
} from "lucide-react";

import type { Organisme, TypeOrganisme } from "../../types/Organisme";
import { useAuth } from "../../contexts/AuthContext";

interface Props {
    organismes: Organisme[];
    loading: boolean;
    error: string;
    search: string;
    filterType: string;
    typesOrganisme: TypeOrganisme[];
    filterPayant: string;
    page: number;
    totalPages: number;
    onSearchChange: (value: string) => void;    
    onFilterTypeChange: (value: string) => void;    
    onFilterPayantChange: (value: string) => void;
    onPageChange: (page: number) => void;
    onRetry: () => void;
    onView: (Code: string) => void;
    onEdit: (Code: string) => void;
    onDelete: (organisme: Organisme) => void;
}

export default function OrganismeTable({
    organismes,
    loading,
    error,
    search,
    filterType,
    page,
    typesOrganisme,
    filterPayant,
    totalPages,
    onSearchChange,
    onFilterTypeChange,
    onFilterPayantChange,
    onPageChange,
    onRetry,
    onView,
    onEdit,
    onDelete
}: Props) {

    const pageSize = 10;

    const estPayant = (valeur: number) =>
        Number(valeur) !== 0;

    const { hasRole } = useAuth();  
    
    return (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

            {/* Recherche */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-4 md:flex-row md:items-center">

                <div className="relative w-full md:max-w-md">

                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={e => onSearchChange(e.target.value)}
                        placeholder="Rechercher un organisme..."
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                </div>

                {/* Filtre par type */}
                <select
                    value={filterType}
                    onChange={(e) => onFilterTypeChange(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-52"
                >
                    <option value="">TOUS TYPES</option>

                    {typesOrganisme.map((type) => (
                        <option
                            key={type.Code_type}
                            value={type.Code_type}
                        >
                            {type.Nom_type}
                        </option>
                    ))}
                </select>
                
                {/* Filtre Payant */}
                <select
                    value={filterPayant}
                    onChange={(e) => onFilterPayantChange(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-40"
                >
                    <option value="">PAYANT & GRATUIT</option>
                    <option value="1">PAYANT</option>
                    <option value="0">GRATUIT</option>
                </select>

                <span className="text-sm text-slate-500">
                    {organismes.length} organisme(s) trouvé(s)
                </span>

            </div>

            {/* Chargement */}
            {loading && (
                <div className="flex flex-col items-center py-16">

                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />

                    <p className="mt-4 text-sm text-slate-500">
                        Chargement des organismes...
                    </p>

                </div>
            )}

            {/* Erreur */}
            {!loading && error && (
                <div className="flex flex-col items-center py-12">

                    <AlertCircle size={36} className="text-red-500" />

                    <p className="mt-3 text-sm text-red-600">
                        {error}
                    </p>

                    <button
                        onClick={onRetry}
                        className="mt-4 rounded-lg border border-red-200 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                        Réessayer
                    </button>

                </div>
            )}

            {/* Tableau */}
            {!loading && !error && (

                <div className="overflow-x-auto">

                    <table className="w-full table-auto text-left">

                        <thead className="bg-slate-50">
                            <tr>
                                {[
                                    "Code/Nom",
                                    "Type",
                                    "Payant",
                                    "Actions"
                                ].map(colonne => (
                                    <th
                                        key={colonne}
                                        className="px-5 py-4 text-xs font-semibold uppercase text-slate-500"
                                    >
                                        {colonne}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>

                            {organismes.map(o => (

                                <tr
                                    key={o.Code}
                                    className="border-t border-slate-100 transition hover:bg-blue-50/50"
                                >

                                    <td className="px-5 py-4 text-sm font-semibold text-blue-700">
                                        {o.Code} - {o.Nom}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-slate-600">
                                        {o.Type || "-"}
                                    </td>

                                    <td className="px-5 py-4">

                                        {estPayant(o.Payant) ? (
                                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                                                <CheckCircle2 size={14} />
                                                Oui
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                                                <XCircle size={14} />
                                                Non
                                            </span>
                                        )}

                                    </td>

                                    <td className="px-5 py-4 text-center">

                                        <button
                                            onClick={() => onView(o.Code)}
                                            title="Consulter"
                                            className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-100"
                                        >
                                            <Eye size={18} />
                                        </button>

                                        { hasRole("ORG") &&
                                            <button
                                                onClick={() => onEdit(o.Code)}
                                                title="Modifier"
                                                className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                                            >
                                                <Pencil size={18} />
                                            </button>
                                        }                                        

                                        { hasRole("ORG") &&
                                            <button
                                                onClick={() => onDelete(o)}
                                                title="Supprimer"
                                                className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        } 

                                    </td>

                                </tr>

                            ))}

                            {organismes.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="py-16 text-center">

                                        <Inbox
                                            size={40}
                                            className="mx-auto text-slate-300"
                                        />

                                        <p className="mt-3 text-sm text-slate-500">
                                            Aucun organisme trouvé.
                                        </p>

                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>
            )}

            {/* Pagination */}
            {!loading && !error && organismes.length > 0 && (

                <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 p-4 sm:flex-row">

                    <p className="text-sm text-slate-500">
                        Affichage de{" "}
                        {(page - 1) * pageSize + 1}
                        {" "}à{" "}
                        {(page - 1) * pageSize + organismes.length}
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

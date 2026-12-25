
import { useEffect, useMemo, useState } from "react";
import axios from "axios";

import api from "../services/tcaService";

import type { Organisme, TypeOrganisme } from "../types/Organisme";

import OrganismeHeader from "../components/organismes/OrganismeHeader";
import OrganismeTable from "../components/organismes/OrganismeTable";
import OrganismeDetailsModal from "../components/organismes/OrganismeDetailsModal";
import OrganismeFormModal from "../components/organismes/OrganismeFormModal";

const PAGE_SIZE = 10;

export default function Organismes() {

    // États
    const [organismes, setOrganismes] = useState<Organisme[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const [organismeSelectionne, setOrganismeSelectionne] =
        useState<Organisme | null>(null);

    const [showForm, setShowForm] = useState(false);
    const [selectedCode, setSelectedCode] = useState<string | null>(null);

    const [showView, setShowView] = useState(false);

    const [filterType, setFilterType] = useState("");
    const [typesOrganisme, setTypesOrganisme] = useState<TypeOrganisme[]>([]);

    const [filterPayant, setFilterPayant] = useState<string>("");

    // Chargement des organismes
    const chargeOrganismes = async () => {

        try {
            setLoading(true);
            setError("");

            const response = await api.get("/Organisme/OrganismeList");

            const data = response.data;

            const liste: Organisme[] = Array.isArray(data)
                ? data
                : Array.isArray(data?.Data)
                    ? data.Data
                    : [];

            setOrganismes(liste);
            setPage(1);

        } catch (err) {

            console.error(err);

            if (axios.isAxiosError(err)) {

                setError(
                    err.response
                        ? `Erreur HTTP ${err.response.status}`
                        : "Impossible de contacter le serveur API."
                );

            } else {
                setError("Une erreur inattendue est survenue.");
            }

        } finally {
            setLoading(false);
        }
    };

    // Chargement initial
    useEffect(() => {
        chargeOrganismes();
    }, []);

    useEffect(() => {
        const chargerTypesOrganisme = async () => {
            try {

                const response = await api.get("/Organisme/OrganismeTypeList");                

                const liste = response.data.Data ?? [];

                setTypesOrganisme(liste);                

            } catch (error) {
                console.error(
                    "Erreur chargement des types d'organisme :",
                    error
                );
            }
        };

        chargerTypesOrganisme();
    }, []);
    
    // Recherche
    const organismesFiltres = useMemo(() => {
        return organismes.filter(o => {

            const searchMatch =
                `${o.Code} ${o.Nom} ${o.Type} ${o.EMail}`
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const typeMatch =
                filterType === "" || o.Type === filterType;

            const payantMatch =
                filterPayant === "" ||
                String(o.Payant) === filterPayant;

            return searchMatch && typeMatch && payantMatch;
        });
    }, [organismes, search, filterType, filterPayant]);

    // Pagination
    const totalPages = Math.ceil(
        organismesFiltres.length / PAGE_SIZE
    );

    const organismesPage = organismesFiltres.slice(
        (page - 1) * PAGE_SIZE,
        page * PAGE_SIZE
    );

    // Ajouter
    const handleAdd = () => {
        setSelectedCode(null);
        setShowForm(true);
    };

    // Modifier
    const handleEdit = (code: string) => {
        setSelectedCode(code);
        setShowForm(true);
    };

    // Details
    const handleView = (code: string) => {
        setSelectedCode(code);
        setShowView(true);
    };
    

    // Supprimer
    const handleDelete = async (organisme: Organisme) => {

        const confirmation = window.confirm(
            `Voulez-vous vraiment supprimer l'organisme "${organisme.Nom}" (${organisme.Code}) ?`
        );

        if (!confirmation) return;

        try {

            setError("");

            await api.delete("/Organisme/OrganismeDelete", {
                params: {
                    code: organisme.Code
                }
            });

            // Actualiser la liste
            await chargeOrganismes();

            // Fermer la consultation si nécessaire
            if (organismeSelectionne?.Code === organisme.Code) {
                setOrganismeSelectionne(null);
            }

        } catch (err) {

            console.error(err);

            if (axios.isAxiosError(err)) {

                setError(
                    err.response?.data?.message ??
                    `Impossible de supprimer l'organisme ${organisme.Code}.`
                );

            } else {
                setError("Une erreur inattendue est survenue.");
            }
        }
    };

    // Changement de recherche
    const handleSearch = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    // Changement de filtre
    const handleFilterType = (value: string) => {
        setFilterType(value);
        setPage(1);
    };

    // Changement de page
    const handlePageChange = (newPage: number) => {
        setPage(Math.max(1, Math.min(newPage, totalPages)));
    };

    // Rendu
    return (

        <div className="space-y-6">

            {/* En-tête */}
            <OrganismeHeader
                loading={loading}
                nbEnr={organismes.length}
                onRefresh={chargeOrganismes}
                onAdd={handleAdd}
            />

            {/* Statistiques */}
            {/* <OrganismeStats
                organismes={organismes}
            /> */}

            {/* Liste */}
            <OrganismeTable
                organismes={organismesPage}
                loading={loading}
                error={error}
                search={search}
                filterType={filterType}
                typesOrganisme={typesOrganisme}
                filterPayant={filterPayant}
                page={page}
                totalPages={totalPages}
                onSearchChange={handleSearch}
                onFilterTypeChange={handleFilterType}
                onFilterPayantChange={(value) => {
                    setFilterPayant(value);
                    setPage(1);
                }}
                onPageChange={handlePageChange}
                onRetry={chargeOrganismes}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {/* Consultation */}
            {showView && (
                <OrganismeDetailsModal
                    code={selectedCode}
                    onClose={() => setShowView(false)}
                />
            )}

            {/* Ajout / Modification */}
            {showForm && (
                <OrganismeFormModal
                    code={selectedCode}
                    onClose={() => setShowForm(false)}
                    onSaved={() => {
                        setShowForm(false);
                        chargeOrganismes();
                    }}
                />
            )}

        </div>
    );
}

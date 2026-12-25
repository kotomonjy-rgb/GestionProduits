
import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";

import api from "../services/tcaService";

import type { Badge, Item } from "../types/Badge";
import BadgeHeader from "../components/badges/BadgeHeader";
import BadgeTable from "../components/badges/BadgeTable";
import BadgeDetailsModal from "../components/badges/BadgeDetailsModal";
import BadgeFilters from "../components/badges/BadgeFilters";
import BadgeFormModal from "../components/badges/BadgeFormModal";
import BadgePhotoModal from "../components/badges/BadgePhotoModal";
import type { TypeEtatTca, TypeBadge } from "../constantes/BadgeMenu";
import { useOutletContext } from "react-router-dom";
import type { LayoutContextType } from "../layouts/Layout";

const PAGE_SIZE = 10;

const DEFAULT_ETAT_BY_TYPE: Record<TypeBadge, TypeEtatTca> = {
  "0": "0",
  "1": "8",
  "2": "10",
};

interface BadgesProps {
  TypeBadge: TypeBadge;
}

export default function Badges({ TypeBadge }: BadgesProps) {

    const { filterType } =  useOutletContext<LayoutContextType>();
    
    const [badges, setBadges] = useState<Badge[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const [badgeSelectionne, setBadgeSelectionne] =
        useState<Badge | null>(null);

    const [filterEtat, setFilterEtat] = useState<TypeEtatTca>(() => DEFAULT_ETAT_BY_TYPE[TypeBadge]);
    
    const [organismes, setOrganismes] = useState<Item[]>([]);
    const [filterOrganisme, setFilterOrganisme] = useState("005");

    const [showForm, setShowForm] = useState(false);

    const [formMode, setFormMode] =
        useState<"create" | "edit">("create");

    const [badgeEdition, setBadgeEdition] =
        useState<Badge | null>(null);

    const [badgePhoto, setBadgePhoto] = useState<Badge | null>(null);   
    

    // Réinitialise filterEtat à chaque changement de page / TypeBadge
    useEffect(() => {
        setFilterEtat(DEFAULT_ETAT_BY_TYPE[TypeBadge]);
    }, [TypeBadge]);
    
    // Chargement des badges depuis l'API
    const chargeBadges = useCallback(async () => {

        try {
            setLoading(true);
            setError("");

            const etatTca = Number(filterEtat)

            const TypeBadge = filterType !== ""
                ? Number(filterType)
                : null;           

            const response = await api.get("/Badge/BadgeByOrgEtat", {
                params: {
                    codeOrganisme: filterOrganisme,
                    etatStart: etatTca ?? 0,
                    etatEnd: etatTca ?? 7,
                    provisoire: TypeBadge
                }
            });

            const data = response.data;

            const liste: Badge[] = Array.isArray(data?.Data)
                ? data.Data
                : [];

            setBadges(liste);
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

            setBadges([]);

        } finally {
            setLoading(false);
        }

    }, [filterOrganisme, filterEtat, filterType]);

    // Chargement initial et actualisation des filtres API
    useEffect(() => {
        chargeBadges();
    }, [chargeBadges]);


    // Chargement Organisme
    useEffect(() => {
        const chargerOrganisme = async () => {
            try {

                const response = await api.get("/Badge/OrgList");                

                const liste = response.data.Data ?? [];

                setOrganismes(liste);                

            } catch (error) {
                console.error(
                    "Erreur chargement des types d'organisme :",
                    error
                );
            }
        };

        chargerOrganisme();
    }, []);
    

    // Recherche et filtres
    const badgesFiltres = useMemo(() => {

        return badges.filter(b => {

            const searchMatch =
                `${b.Code_badge} ${b.Code_organisme} ${b.Nom} ${b.Prénom} ${b.Fonction} ${b.ZoneFonct} ${b.ZoneSur}  ${b.Terminale} ${b.Lieu} ${b.Nom_organisme}`
                    .toLowerCase()
                    .includes(search.toLowerCase());            

            return searchMatch;
        });

    }, [badges, search]);

    //Total enregistrement
    const totalItems = badges.length;

    // Pagination
    const totalPages = Math.ceil(
        badgesFiltres.length / PAGE_SIZE
    );

    const badgesPage = badgesFiltres.slice(
        (page - 1) * PAGE_SIZE,
        page * PAGE_SIZE
    );
    

    // Changement de page
    const handlePageChange = (newPage: number) => {
        setPage(Math.max(1, Math.min(newPage, totalPages)));
    };

    // Ajouter
    const handleAdd = () => {
        setBadgeEdition(null);
        setFormMode("create");
        setShowForm(true);
    };

    // Modifier
    const handleEdit = (badge: Badge) => {
        setBadgeEdition(badge);
        setFormMode("edit");
        setShowForm(true);
    };

    // Fermer
    const handleCloseForm = () => {
        setShowForm(false);
        setBadgeEdition(null);
    };

    const handlePhoto = (badge: Badge) => {
            setBadgePhoto(badge);
        };   
    
    // Fermer
    const handleCloseDetails = (updated : boolean) => {
        if (updated ==true) chargeBadges();
        setBadgeSelectionne(null)
    };

    // Rendu
    return (

        <div className="space-y-6">            
            
            {/* En-tête */}
            <BadgeHeader
                TypeBadge = {TypeBadge}
                loading={loading}
                totalItems={totalItems}
                onRefresh={chargeBadges}
                handleAdd={handleAdd}
            />

            {/* Statistiques */}
            {/* <BadgeStats badges={badges} /> */}    
            <div className="mb-4">
                <BadgeFilters
                    TypeBadge={TypeBadge}
                    search={search}
                    filterEtat={filterEtat}
                    filterOrganisme={filterOrganisme}
                    organismes={organismes}
                    onSearchChange={setSearch}
                    onFilterEtatChange={setFilterEtat}
                    onFilterOrganismeChange={setFilterOrganisme}
                />
            </div>            

            {/* Liste */}
            <BadgeTable
                badges={badgesPage}              
                loading={loading}
                error={error}                
                page={page}
                totalPages={totalPages}
                totalItems={badgesFiltres.length}               
                onPageChange={handlePageChange}
                onRetry={chargeBadges}
                onView={setBadgeSelectionne}
                onEdit={handleEdit}
                onPhoto={handlePhoto}
            />

            {/* Consultation */}
            {badgeSelectionne && (
                <BadgeDetailsModal
                    code={badgeSelectionne.Code_badge}
                    onClose={handleCloseDetails}
                />
            )}

            {showForm && (
                <BadgeFormModal
                    mode={formMode}
                    code_badge={badgeEdition?.Code_badge??""}
                    organismes={organismes}
                    selectedOrganisme={filterOrganisme}                    
                    onClose={handleCloseForm}
                    onSuccess={chargeBadges}                    
                />
            )}

            {badgePhoto && (
                <BadgePhotoModal
                    badge={badgePhoto}
                    onClose={() => setBadgePhoto(null)}
                    onSuccess={() => {
                        setBadgePhoto(null);
                        chargeBadges();
                    }}
                />
            )}            

        </div>
    );
}

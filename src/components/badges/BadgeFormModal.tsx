import { useEffect, useState } from "react";
import axios from "axios";

import api from "../../services/tcaService";

import type { BadgeUpdateDto } from "../../types/BadgeUpdateDto";
import type { Item } from "../../types/Badge";
import { terminales, zoneColors, zonesFonctionnelles, zonesSurete, type AutorisationConfig } from "../../constantes/badgeZone";
import { convertirEnChaine, convertirEnTableau } from "../../utils/helpers";
import BadgeLieu from "./BadgeLieu";

import { useOutletContext } from "react-router-dom";
import type { LayoutContextType } from "../../layouts/Layout";

interface Props {
    mode: "create" | "edit";
    code_badge: string;
    organismes: Item[];
    selectedOrganisme: string;
    onClose: () => void;
    onSuccess: () => void;
}

const emptyForm: BadgeUpdateDto = {
    Code_organisme: "",
    Code_badge: "",
    Nom: "",
    Prénom: "",
    Fonction: "",
    Lieu: "",

    Zone_1: false,
    Zone_2: false,
    Zone_3: false,
    Zone_4: false,
    Zone_5: false,
    Zone_6: false,
    Zone_7: false,
    Zone_8: false,
    Zone_9: false,
    Zone_10: false,
    Zone_11: false,

    TerminaleA: false,
    TerminaleC: false,
    TerminaleG: false,

    Image_url:"",
    
    Etat: 0,
    TypeDemande: 0
};

export default function BadgeFormModal({
    mode,
    code_badge,
    organismes,
    selectedOrganisme,
    onClose,
    onSuccess
}: Props) {

    const [form, setForm] = useState<BadgeUpdateDto>({
        ...emptyForm
    });

    const { filterType } =  useOutletContext<LayoutContextType>();

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // Initialisation du formulaire en mode ajout
    useEffect(() => {
        if (mode !== "create") return;

        setForm({
            ...emptyForm,
            Code_organisme: selectedOrganisme,
            TypeDemande: Number(filterType)
        });

    }, [mode, selectedOrganisme, filterType]);

    // Chargement des données du badge en modification
    useEffect(() => {        

        if (!code_badge) return;

        const chargerBadge = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("/Badge/BadgeByCode", {
                    params: {
                        code: code_badge
                    }
                });

                if (!response.data?.Success || !response.data?.Data) {
                    throw new Error(
                        response.data?.Message || "Impossible de récupérer le badge."
                    );
                }

                setForm({
                    ...emptyForm,
                    ...response.data.Data
                });

            } catch (err) {
                console.error(err);

                setError(
                    axios.isAxiosError(err)
                        ? err.response?.data?.Message ||
                          "Erreur lors du chargement du badge."
                        : err instanceof Error
                            ? err.message
                            : "Erreur inattendue."
                );

            } finally {
                setLoading(false);
            }
        };

        chargerBadge();

    }, [mode, code_badge]);

    // Modification d'un champ
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Modification des cases à cocher
    const handleCheck = (name: string, checked: boolean) => {
        setForm(prev => ({
            ...prev,
            [name]: checked
        }));
    };

    // Enregistrement
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setError("");

        if (!form.Code_organisme) {
            setError("Veuillez sélectionner un organisme.");
            return;
        }       

        if (!form.Nom.trim() || !form.Prénom.trim()) {
            setError("Le nom et le prénom sont obligatoires.");
            return;
        }

        if (!form.Fonction.trim()) {
            setError("La fonction est obligatoires.");
            return;
        }

        if (!form.Lieu.trim()) {
            setError("Le lieu sont obligatoires.");
            return;
        }

        const aucuneZone = Object.entries(form)
            .filter(([key]) => key.startsWith("Zone_"))
            .every(([, value]) => value === false);

        if (aucuneZone) {
            setError("Veuillez sélectionner au moins une zone de sûreté ou fonctionnelle.");
            return;
        }

        const aucuneTerminale = Object.entries(form)
            .filter(([key]) => key.startsWith("Terminale"))
            .every(([, value]) => value === false);

        if (aucuneTerminale) {
            setError("Veuillez sélectionner au moins un terminale.");
            return;
        }


        try {
            setSaving(true);

            if (mode === "create") {               
                
                await api.post("/Badge/BadgeCreate", form);

            } else {

                if (!code_badge) return;

                await api.put("/Badge/BadgeUpdate", form, {
                    params: {
                        code: code_badge
                    }
                });
            }

            onSuccess();
            onClose();

        } 
       
        catch (err) {
            if (axios.isAxiosError(err)) {
                console.error("Erreur HTTP :", err.response?.status);
                console.error("Message API :", err.response?.data);
                console.error("Données envoyées :", form);

                setError(
                    err.response?.data?.Message ||
                    JSON.stringify(err.response?.data) ||
                    "Erreur lors de l'enregistrement du badge."
                );
            } else {
                console.error(err);
                setError("Erreur inattendue.");
            }
        }
        
        finally {
            setSaving(false);
        }
    };

    const renderAutorisation = (item: AutorisationConfig) => {
        const checked = !!form[item.code as keyof BadgeUpdateDto];
        return (
            <label
                key={item.code}
                className={`
                    flex cursor-pointer items-center gap-1.5
                    rounded-md border px-2 py-1.5 transition-all
                    ${zoneColors[item.color]}
                    ${checked ? "ring-1 ring-offset-1" : "opacity-70"}
                `}
            >
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={e =>
                        handleCheck(item.code, e.target.checked)
                    }
                    className="h-3 w-3 accent-current"
                />

                <span className="text-sm font-semibold">
                    {item.label}
                </span>
            </label>
        );       
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3">

            <div className="flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white shadow-xl">

                {/* En-tête */}
                <div className="flex items-center justify-between border-b border-slate-200 p-5">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            {mode === "create"
                                ? "Ajouter un badge"
                                : "Modifier un badge"}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Informations et autorisations d'accès
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg px-3 py-2 text-xl text-slate-500 hover:bg-slate-100"
                    >
                        ×
                    </button>
                </div>

                {/* Contenu */}
                {loading ? (
                    <div className="p-12 text-center text-slate-500">
                        Chargement du badge...
                    </div>
                ) : (
                    <form
                        onSubmit={handleSubmit}
                        className="flex min-h-0 flex-1 flex-col"
                    >

                        <div className="flex-1 space-y-6 overflow-y-auto p-5">

                            {error && (
                                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                                    {error}
                                </div>
                            )}

                            {/* Informations générales */}
                            <section>
                                <h3 className="mb-4 font-semibold text-slate-800">
                                    Informations générales
                                </h3>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-slate-700">
                                            Organisme
                                        </label>

                                        {mode === "edit" ? (
                                            <div className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-2.5 text-sm text-slate-600">
                                                {form.Nom_organisme || organismes.find(
                                                    org => org.Code === form.Code_organisme
                                                )?.Nom || form.Code_organisme}
                                            </div>
                                        ) : (
                                            <select
                                                name="Code_organisme"
                                                value={form.Code_organisme}
                                                onChange={handleChange}
                                                required
                                                className="w-full rounded-lg border border-slate-300 p-2.5"
                                            >
                                                <option value="">-- Sélectionner un organisme --</option>

                                                {organismes.map(org => (
                                                    <option key={org.Code} value={org.Code}>
                                                        {org.Code} - {org.Nom}
                                                    </option>
                                                ))}
                                            </select>
                                        )}
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            Code badge *
                                        </label>

                                        <input
                                            name="Code_badge"
                                            value={form.Code_badge}
                                            onChange={handleChange}
                                            disabled={true}
                                            maxLength={10}                                                                                    
                                            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm disabled:bg-slate-100"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            Nom *
                                        </label>

                                        <input
                                            name="Nom"
                                            value={form.Nom}
                                            onChange={handleChange}
                                            maxLength={250}
                                            required
                                            className="w-full rounded-lg border border-slate-300 px-3 py-2.5"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            Prénom *
                                        </label>

                                        <input
                                            name="Prénom"
                                            value={form.Prénom}
                                            onChange={handleChange}
                                            maxLength={250}
                                            required
                                            className="w-full rounded-lg border border-slate-300 px-3 py-2.5"
                                        />
                                    </div>

                                    

                                </div>
                            </section>
                            
                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Fonction *
                                </label>

                                <input
                                    name="Fonction"
                                    value={form.Fonction}
                                    onChange={handleChange}
                                    maxLength={250}
                                    required
                                    className="w-full rounded-lg border border-slate-300 p-2.5"
                                />
                            </div>

                            <div>                               
                                
                                {/* Zones / Lieux */}
                                <div className="md:col-span-2">
                                    <BadgeLieu
                                        value={convertirEnTableau(form.Lieu)}
                                        onChange={(zones) =>
                                            setForm(prev => ({
                                                ...prev,
                                                Lieu: convertirEnChaine(zones)
                                            }))
                                        }
                                    />
                                </div>
                                
                            </div>

                            {/* Zones de sûreté */}
                            <section>
                                <h3 className="mb-3 font-semibold text-slate-800">
                                    Zones de sûreté autorisés
                                </h3>
                                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
                                    {zonesSurete.map(renderAutorisation)}
                                </div>                                
                            </section>

                            {/* Zones fonctionnelles */}
                            <section>
                                <h3 className="mb-3 font-semibold text-slate-800">
                                    Zones fonctionnelles autorisés
                                </h3>                            
                                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
                                    {zonesFonctionnelles.map(renderAutorisation)}
                                </div>
                            </section>

                            {/* Terminaux */}
                            <section>
                                <h3 className="mb-3 font-semibold text-slate-800">
                                    Terminaux autorisés *
                                </h3>

                                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                                    {terminales.map(renderAutorisation)}
                                </div>
                            </section>

                        </div>

                        {/* Pied de formulaire */}
                        <div className="flex justify-end gap-3 border-t bg-slate-50 border-slate-200 p-4">

                            <button
                                type="button"
                                onClick={onClose}
                                disabled={saving}
                                className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium hover:bg-slate-100"
                            >
                                Annuler
                            </button>

                            <button
                                type="submit"
                                disabled={saving}
                                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                            >
                                {saving
                                    ? "Enregistrement..."
                                    : mode === "create"
                                        ? "Créer le badge"
                                        : "Enregistrer les modifications"}
                            </button>

                        </div>

                    </form>
                )}

            </div>
        </div>
    );
}
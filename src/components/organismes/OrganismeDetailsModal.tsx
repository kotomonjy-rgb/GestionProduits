
import { useEffect, useState } from "react";
import {
    X,
    Building2,
    Loader2,
    Mail,
    Phone,
    User,
    BadgeCheck,
    Building
} from "lucide-react";

import api from "../../services/tcaService";
import type { Organisme, TypeOrganisme } from "../../types/Organisme";

interface Props {
    code: string | null;
    onClose: () => void;
}

const initialForm: Organisme = {
    Code: "",
    Nom: "",
    Type: "",
    EMail: "",
    Payant: 0,
    CST_Nom: "",
    CST_Téléphone: "",
    CST_EMail: "",
    CSS_Nom: "",
    CSS_Téléphone: "",
    CSS_EMail: "",
    Actif: 1
};

function getErrorMessage(error: any): string {
    const data = error?.response?.data;

    if (data?.Errors?.length) {
        return data.Errors.join("\n");
    }

    if (data?.errors?.length) {
        return data.errors.join("\n");
    }

    if (typeof data?.errors === "object" && data.errors !== null) {
        return Object.values(data.errors).flat().join("\n");
    }

    return data?.Message || data?.message || "Une erreur est survenue.";
}

// Champ de consultation
interface DetailFieldProps {
    label: string;
    value?: string | number | null;
    icon?: React.ReactNode;
    full?: boolean;
}

function DetailField({
    label,
    value,
    icon,
    full = false
}: DetailFieldProps) {
    return (
        <div className={full ? "md:col-span-2" : ""}>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">
                {label}
            </label>

            <div className="flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700">
                {icon && (
                    <span className="shrink-0 text-slate-400">
                        {icon}
                    </span>
                )}

                <span className="break-words">
                    {value !== null && value !== undefined && value !== ""
                        ? value
                        : <span className="italic text-slate-400">Non renseigné</span>}
                </span>
            </div>
        </div>
    );
}

export default function OrganismeDetailsModal({
    code,
    onClose
}: Props) {

    const [form, setForm] = useState<Organisme>(initialForm);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [typesBadge, setTypesBadge] = useState<TypeOrganisme[]>([]);

    // Charger les informations de l'organisme
    useEffect(() => {
        if (!code) return;

        const loadOrganisme = async () => {
            setLoading(true);
            setError("");

            try {
                const response = await api.get(
                    "/Organisme/OrganismeByCode",
                    { params: { code } }
                );

                const organisme = response.data.Data ?? null;

                if (!organisme) {
                    setError("Organisme introuvable.");
                    return;
                }

                setForm({
                    ...initialForm,
                    ...organisme
                });

            } catch (err) {
                setError(getErrorMessage(err));
            } finally {
                setLoading(false);
            }
        };

        loadOrganisme();
    }, [code]);

    // Charger les types d'organismes
    useEffect(() => {
        const chargerTypesBadge = async () => {
            try {
                const response = await api.get(
                    "/Organisme/OrganismeTypeList"
                );

                setTypesBadge(response.data.Data ?? []);

            } catch (error) {
                console.error("Erreur chargement types :", error);
            }
        };

        chargerTypesBadge();
    }, []);

    // Libellé du type
    const typeNom =
        typesBadge.find(item => item.Code_type === form.Type)?.Nom_type
        || form.Type;

    const statutActif = Number(form.Actif) === 1;
    const payant = Number(form.Payant) === 1;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3">

            <div className="flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

                {/* HEADER */}
                <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">

                    <div className="flex items-center gap-3">

                        <div className="rounded-xl bg-blue-100 p-2.5 text-blue-600">
                            <Building2 size={22} />
                        </div>

                        <div>
                            <h2 className="text-lg font-semibold text-slate-800">
                                Détails de l'organisme
                            </h2>

                            <p className="text-xs text-slate-500">
                                Consultation des informations de l'organisme
                            </p>
                        </div>

                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>

                </div>

                {/* CONTENU */}
                {loading ? (

                    <div className="flex items-center justify-center gap-2 p-12 text-slate-500">
                        <Loader2 className="animate-spin" />
                        Chargement des informations...
                    </div>

                ) : error ? (

                    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8">

                        <div className="rounded-full bg-red-100 p-4 text-red-600">
                            <Building2 size={28} />
                        </div>

                        <p className="whitespace-pre-line text-center text-sm text-red-600">
                            {error}
                        </p>

                        <button
                            onClick={onClose}
                            className="rounded-lg bg-slate-700 px-5 py-2 text-sm text-white hover:bg-slate-800"
                        >
                            Fermer
                        </button>

                    </div>

                ) : (

                    <div className="flex-1 space-y-6 overflow-y-auto p-6">

                        {/* INFORMATIONS GENERALES */}
                        <section>

                            <h3 className="mb-4 flex items-center gap-2 border-b pb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                                <Building size={17} />
                                Informations générales
                            </h3>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                                <DetailField
                                    label="Code"
                                    value={form.Code}
                                />

                                <DetailField
                                    label="Nom"
                                    value={form.Nom}
                                />

                                <DetailField
                                    label="Type"
                                    value={typeNom}
                                />

                                <DetailField
                                    label="Adresse E-mail"
                                    value={form.EMail}
                                    icon={<Mail size={16} />}
                                />

                                {/* PAYANT */}
                                <div>
                                    <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">
                                        Payant
                                    </label>

                                    <div className="flex min-h-[42px] items-center">
                                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                            payant
                                                ? "bg-blue-100 text-blue-700"
                                                : "bg-slate-100 text-slate-600"
                                        }`}>
                                            {payant ? "Oui" : "Non"}
                                        </span>
                                    </div>
                                </div>

                                {/* STATUT */}
                                <div>
                                    <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">
                                        Statut
                                    </label>

                                    <div className="flex min-h-[42px] items-center">
                                        <span className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                                            statutActif
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                        }`}>
                                            <BadgeCheck size={14} />
                                            {statutActif ? "Actif" : "Inactif"}
                                        </span>
                                    </div>
                                </div>

                            </div>

                        </section>

                        {/* CORRESPONDANT TITULAIRE */}
                        <section>

                            <h3 className="mb-4 flex items-center gap-2 border-b pb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                                <User size={17} />
                                Correspondant sûreté titulaire
                            </h3>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                                <DetailField
                                    label="Nom"
                                    value={form.CST_Nom}
                                    icon={<User size={16} />}
                                    full
                                />

                                <DetailField
                                    label="Téléphone"
                                    value={form.CST_Téléphone}
                                    icon={<Phone size={16} />}
                                />

                                <DetailField
                                    label="E-mail"
                                    value={form.CST_EMail}
                                    icon={<Mail size={16} />}
                                />

                            </div>

                        </section>

                        {/* CORRESPONDANT SUPPLEANT */}
                        <section>

                            <h3 className="mb-4 flex items-center gap-2 border-b pb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                                <User size={17} />
                                Correspondant sûreté suppléant
                            </h3>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                                <DetailField
                                    label="Nom"
                                    value={form.CSS_Nom}
                                    icon={<User size={16} />}
                                    full
                                />

                                <DetailField
                                    label="Téléphone"
                                    value={form.CSS_Téléphone}
                                    icon={<Phone size={16} />}
                                />

                                <DetailField
                                    label="E-mail"
                                    value={form.CSS_EMail}
                                    icon={<Mail size={16} />}
                                />

                            </div>

                        </section>

                    </div>

                )}

                {/* FOOTER */}
                <div className="flex justify-end border-t border-slate-200 bg-slate-50 px-6 py-4">

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                    >
                        Fermer
                    </button>

                </div>

            </div>

        </div>
    );
}

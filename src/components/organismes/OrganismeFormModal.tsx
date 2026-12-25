
import { useEffect, useState } from "react";
import { X, Save, Building2, Loader2 } from "lucide-react";
import api from "../../services/tcaService";
import type { Organisme, TypeOrganisme } from "../../types/Organisme";

interface Props {
    code: string | null;
    onClose: () => void;
    onSaved: () => void;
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

    if (data?.errors?.length) {
        return data.errors.join("\n");
    }

    if (typeof data?.errors === "object" && data.errors !== null) {
        return Object.values(data.errors).flat().join("\n");
    }

    return data?.message || "Une erreur est survenue.";
}

export default function OrganismeFormModal({
    code,
    onClose,
    onSaved
}: Props) {

    const [form, setForm] = useState<Organisme>(initialForm);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const isEdit = code !== null;

    const [typesBadge, setTypesBadge] = useState<TypeOrganisme[]>([]);

    // Charger les informations en modification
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

    useEffect(() => {
        const chargerTypesBadge = async () => {
            try {
                const response = await api.get("/Organisme/OrganismeTypeList");                

                const liste = response.data.Data ?? [];

                setTypesBadge(liste);

            } catch (error) {
                console.error("Erreur chargement Types badge :", error);
            }
        };

        chargerTypesBadge();
    }, []);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: ["Payant", "actif"].includes(name)
                ? Number(value)
                : value
        }));
    };

    const isValidEmails = (value: string) => {
        if (!value.trim()) return true;

        const emails = value.split(",");

        return emails.every(email =>
            /^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/.test(email.trim())
        );
    };

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();
        setError("");

        if (!form.Code.trim() || !form.Nom.trim() || !form.Type.trim()) {
            setError("Veuillez renseigner le Code, le Nom et le Type.");
            return;
        }

        if (!isValidEmails(form.EMail)) {
            setError("Une ou plusieurs adresses e-mail sont invalides.");
            return;
        }

        if (!isValidEmails(form.CST_EMail)) {
            setError("Une ou plusieurs CST adresses e-mail sont invalides.");
            return;
        }

        if (!isValidEmails(form.CSS_EMail)) {
            setError("Une ou plusieurs CSS adresses e-mail sont invalides.");
            return;
        }

        const payload = {
            ...form,
            Code: form.Code.trim().toUpperCase(),
            Nom: form.Nom.trim(),
            Type: form.Type.trim().toUpperCase()
        };

        setSaving(true);

        try {
            if (isEdit) {
                await api.put(
                    "/Organisme/OrganismeUpdate",
                    payload,
                    { params: { code } }
                );
            } else {
                await api.post(
                    "/Organisme/OrganismeCreate",
                    payload
                );
            }

            onSaved();
            onClose();

        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSaving(false);
        }
    };

    const inputClass =
        "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

    const labelClass =
        "mb-1.5 block text-sm font-medium text-slate-700";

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
                                {isEdit ? "Modifier un organisme" : "Ajouter un organisme"}
                            </h2>

                            <p className="text-xs text-slate-500">
                                Informations de l'organisme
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

                {/* FORMULAIRE */}
                {loading ? (
                    <div className="flex items-center justify-center gap-2 p-12 text-slate-500">
                        <Loader2 className="animate-spin" />
                        Chargement des informations...
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">

                        <div className="flex-1 space-y-6 overflow-y-auto p-6">

                            {error && (
                                <div className="whitespace-pre-line rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                                    {error}
                                </div>
                            )}

                            {/* INFORMATIONS GENERALES */}
                            <section>
                                <h3 className="mb-4 border-b pb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                                    Informations générales
                                </h3>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                                    <div>
                                        <label className={labelClass}>
                                            Code *
                                        </label>
                                        <input
                                            name="Code"
                                            value={form.Code}
                                            onChange={handleChange}
                                            maxLength={3}
                                            disabled={isEdit}
                                            required
                                            className={`${inputClass} disabled:bg-slate-100`}
                                            placeholder="ABC"
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Nom *
                                        </label>
                                        <input
                                            name="Nom"
                                            value={form.Nom}
                                            onChange={handleChange}
                                            maxLength={250}
                                            required
                                            className={inputClass}
                                            placeholder="Nom de l'organisme"
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Type *
                                        </label>

                                        <select
                                            name="Type"
                                            value={form.Type}
                                            onChange={handleChange}
                                            required
                                            className={inputClass}
                                        >
                                            <option value="">-- Sélectionner un Type --</option>

                                            {typesBadge.map((item) => (
                                                <option key={item.Code_type} value={item.Code_type}>
                                                    {item.Nom_type}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Adresse E-mail
                                        </label>
                                        <input                                            
                                            name="EMail"
                                            value={form.EMail}
                                            onChange={handleChange}
                                            maxLength={255}
                                            className={inputClass}
                                            placeholder="contact@organisme.mg,contact2@organisme.mg"
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Payant
                                        </label>
                                        <select
                                            name="Payant"
                                            value={form.Payant}
                                            onChange={handleChange}
                                            className={inputClass}
                                        >
                                            <option value={0}>Non</option>
                                            <option value={1}>Oui</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Statut
                                        </label>
                                        <select
                                            name="actif"
                                            value={form.Actif}
                                            onChange={handleChange}
                                            className={inputClass}
                                        >
                                            <option value={1}>Actif</option>
                                            <option value={0}>Inactif</option>
                                        </select>
                                    </div>

                                </div>
                            </section>

                            {/* CORRESPONDANT TITULAIRE */}
                            <section>
                                <h3 className="mb-4 border-b pb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                                    Correspondant sûreté titulaire
                                </h3>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <div className="md:col-span-2">
                                        <label className={labelClass}>Nom</label>
                                        <input
                                            name="CST_Nom"
                                            value={form.CST_Nom}
                                            onChange={handleChange}
                                            className={inputClass}
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>Téléphone</label>
                                        <input
                                            name="CST_Téléphone"
                                            value={form.CST_Téléphone}
                                            onChange={handleChange}
                                            className={inputClass}
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>E-mail</label>
                                        <input                                           
                                            name="CST_EMail"
                                            value={form.CST_EMail}
                                            onChange={handleChange}
                                            className={inputClass}
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* CORRESPONDANT SUPPLEANT */}
                            <section>
                                <h3 className="mb-4 border-b pb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                                    Correspondant sûreté suppléant
                                </h3>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <div className="md:col-span-2">
                                        <label className={labelClass}>Nom</label>
                                        <input
                                            name="CSS_Nom"
                                            value={form.CSS_Nom}
                                            onChange={handleChange}
                                            className={inputClass}
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>Téléphone</label>
                                        <input
                                            name="CSS_Téléphone"
                                            value={form.CSS_Téléphone}
                                            onChange={handleChange}
                                            className={inputClass}
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>E-mail</label>
                                        <input                                            
                                            name="CSS_EMail"
                                            value={form.CSS_EMail}
                                            onChange={handleChange}
                                            className={inputClass}
                                        />
                                    </div>
                                </div>
                            </section>

                        </div>

                        {/* FOOTER */}
                        <div className="flex justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">

                            <button
                                type="button"
                                onClick={onClose}
                                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                            >
                                Annuler
                            </button>

                            <button
                                type="submit"
                                disabled={saving}
                                className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {saving ? (
                                    <Loader2 size={17} className="animate-spin" />
                                ) : (
                                    <Save size={17} />
                                )}

                                {saving ? "Enregistrement..." : "Enregistrer"}
                            </button>

                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}

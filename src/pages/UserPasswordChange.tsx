
import { useState } from "react";
import axios from "axios";
import {
    LockKeyhole,
    Eye,
    EyeOff,
    Save,
    Loader2,
    CheckCircle,
    AlertCircle
} from "lucide-react";

import api from "../services/tcaService";

interface ApiResponseDto<T> {
    Success: boolean;
    Message: string;
    Data: T | null;
    Errors: string[] | null;
}

interface PasswordUpdateDto {
    UserCode: string;
    UserPassword: string;
    UserPasswordNew: string;
}

const PasswordInput = ({
        label,
        value,
        onChange,
        visible,
        onToggle,
        placeholder
    }: {
        label: string;
        value: string;
        onChange: (value: string) => void;
        visible: boolean;
        onToggle: () => void;
        placeholder: string;
    }) => (
        <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
                {label}
            </label>

            <div className="relative">
                <input
                    type={visible ? "text" : "password"}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    autoComplete="off"
                    className="w-full rounded-lg border border-slate-300
                               bg-white px-4 py-3 pr-12 text-sm
                               outline-none transition
                               focus:border-blue-500 focus:ring-2
                               focus:ring-blue-100"
                />

                <button
                    type="button"
                    onClick={onToggle}
                    className="absolute right-3 top-1/2
                               -translate-y-1/2 text-slate-500
                               hover:text-blue-600"
                    aria-label={visible ? "Masquer" : "Afficher"}
                >
                    {visible ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
            </div>
        </div>
    );

export default function UserPasswordChange() {
    const [passwordOld, setPasswordOld] = useState("");
    const [passwordNew, setPasswordNew] = useState("");
    const [passwordConfirm, setPasswordConfirm] = useState("");

    const [showOld, setShowOld] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);

    // Récupération de l'utilisateur connecté
    const getUserCode = (): string => {
        try {
            const storedUser = sessionStorage.getItem("user");

            if (!storedUser) return "";

            const parsed = JSON.parse(storedUser);
            const user = parsed.Data ?? parsed;

            return user.UserCode ?? "";
        } catch {
            return "";
        }
    };

    const userCode = getUserCode();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setMessage("");
        setSuccess(false);

        if (!userCode) {
            setMessage("Utilisateur non identifié. Veuillez vous reconnecter.");
            return;
        }

        if (!passwordOld || !passwordNew || !passwordConfirm) {
            setMessage("Veuillez remplir tous les champs.");
            return;
        }

        if (passwordNew.length < 8) {
            setMessage("Le nouveau mot de passe doit contenir au moins 8 caractères.");
            return;
        }

        if (passwordNew !== passwordConfirm) {
            setMessage("La confirmation du mot de passe ne correspond pas.");
            return;
        }

        if (passwordOld === passwordNew) {
            setMessage("Le nouveau mot de passe doit être différent de l'ancien.");
            return;
        }

        const data: PasswordUpdateDto = {
            UserCode: userCode,
            UserPassword: passwordOld,
            UserPasswordNew: passwordNew
        };

        try {
            setLoading(true);

            const response = await api.put<ApiResponseDto<null>>(
                "/Auth/PasswordUpdate",
                data
            );

            const resultat = response.data;

            if (!resultat.Success) {
                setMessage(resultat.Message || "Modification impossible.");
                return;
            }

            setSuccess(true);
            setMessage(resultat.Message || "Mot de passe modifié avec succès.");

            setPasswordOld("");
            setPasswordNew("");
            setPasswordConfirm("");

        } catch (error) {
            if (axios.isAxiosError(error)) {
                const apiError = error.response?.data;

                setMessage(
                    apiError?.Message ||
                    apiError?.message ||
                    "Une erreur est survenue lors de la modification du mot de passe."
                );
            } else {
                setMessage("Une erreur inattendue est survenue.");
            }
        } finally {
            setLoading(false);
        }
    };
    
    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-8">
            <div className="mx-auto max-w-xl">

                {/* En-tête */}
                <div className="mb-6">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                            <LockKeyhole size={25} />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold text-slate-800">
                                Modifier mon mot de passe
                            </h1>
                            <p className="text-sm text-slate-500">
                                Sécurisez votre compte utilisateur
                            </p>
                        </div>
                    </div>
                </div>

                {/* Formulaire */}
                <div className="rounded-xl border border-slate-200
                                bg-white p-5 shadow-sm md:p-7">

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <PasswordInput
                            label="Ancien mot de passe"
                            value={passwordOld}
                            onChange={setPasswordOld}
                            visible={showOld}
                            onToggle={() => setShowOld(!showOld)}
                            placeholder="Saisir votre ancien mot de passe"
                        />

                        <PasswordInput
                            label="Nouveau mot de passe"
                            value={passwordNew}
                            onChange={setPasswordNew}
                            visible={showNew}
                            onToggle={() => setShowNew(!showNew)}
                            placeholder="Saisir le nouveau mot de passe"
                        />

                        <PasswordInput
                            label="Confirmer le nouveau mot de passe"
                            value={passwordConfirm}
                            onChange={setPasswordConfirm}
                            visible={showConfirm}
                            onToggle={() => setShowConfirm(!showConfirm)}
                            placeholder="Confirmer le nouveau mot de passe"
                        />

                        <p className="text-xs text-slate-500">
                            Le nouveau mot de passe doit contenir au moins
                            8 caractères.
                        </p>

                        {/* Message de résultat */}
                        {message && (
                            <div className={`flex items-start gap-2 rounded-lg
                                p-3 text-sm ${
                                    success
                                        ? "bg-green-50 text-green-700"
                                        : "bg-red-50 text-red-700"
                                }`}>
                                {success
                                    ? <CheckCircle size={18} className="shrink-0" />
                                    : <AlertCircle size={18} className="shrink-0" />
                                }

                                <span>{message}</span>
                            </div>
                        )}

                        {/* Bouton */}
                        <div className="flex justify-end pt-2">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex items-center justify-center
                                           gap-2 rounded-lg bg-blue-600
                                           px-5 py-3 text-sm font-semibold
                                           text-white transition
                                           hover:bg-blue-700
                                           disabled:cursor-not-allowed
                                           disabled:opacity-60"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 size={18} className="animate-spin" />
                                        Modification...
                                    </>
                                ) : (
                                    <>
                                        <Save size={18} />
                                        Modifier le mot de passe
                                    </>
                                )}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}

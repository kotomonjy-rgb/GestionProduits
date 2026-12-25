import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Lock, Eye, EyeOff, AlertCircle, Loader2 } from "lucide-react";
import logoAcm from "../../src/assets/LogoAcm.png";
import api from "../services/tcaService";
import axios from "axios";
import type { ApiResponseDto } from "../types/ApiResponseDto";
import { useAuth } from "../contexts/AuthContext";

interface LoginResponse {
    UserCode: string;
    UserName: string;
    UserFonction: string;
    UserImageUrl: string;
    UserRole: string;
    token: string;
}

interface LoginProps {
    onLogin: () => void;
    onForgotPassword?: () => void;
}

export default function Login({ onLogin, onForgotPassword }: LoginProps) {
    const navigate = useNavigate();

    const [matricule, setMatricule] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [erreur, setErreur] = useState("");
    const [loading, setLoading] = useState(false);

    const { refreshUser } = useAuth();
     
    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        const trimmedMatricule = matricule.trim();

        if (!trimmedMatricule || !password) {
            setErreur(
                "Veuillez renseigner votre matricule et votre mot de passe."
            );
            return;
        }

        setErreur("");
        setLoading(true);

        try {
            const response = await api.post<ApiResponseDto<LoginResponse>>(
                "/Auth/Login",
                {
                    UserCode: trimmedMatricule,
                    UserPassword: password
                }
            );            

            const resultat = response.data;

            console.log(resultat);

            // Vérifier le résultat
            if (!resultat.Success || !resultat.Data) {
                setErreur(resultat.Message);
                return;
            }

            // Récupérer les informations utilisateur
            const user = resultat.Data;
            
            sessionStorage.setItem("token", user.token);
            sessionStorage.setItem("user", JSON.stringify(user));
            
            refreshUser();

            onLogin();

            navigate("/", { replace: true });

        } 
        catch (error) {

            if (axios.isAxiosError(error)) {

                const data = error.response?.data;

                if (data?.Message) {
                    setErreur(data.Message);
                }
                else if (typeof data === "string") {
                    setErreur(data);
                }
                else {
                    setErreur("Erreur lors de l'authentification.");
                }

            } else {
                setErreur("Une erreur inattendue est survenue.");
            }

        }
        finally {
            setLoading(false);
        }
    };

    const handleForgotPasswordClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        if (onForgotPassword) {
            onForgotPassword();
        } else {
            setErreur(
                "Veuillez contacter l'administrateur ou le support TCA Madagascar pour réinitialiser votre mot de passe."
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#8399d9] to-[#224abe] px-4 py-8">
            <form
                onSubmit={handleLogin}
                noValidate
                className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg"
            >
                {/* En-tête & Logo */}
                <div className="text-center mb-6">
                    <img
                        src={logoAcm}
                        alt="Logo TCA Madagascar"
                        className="h-24 w-auto mx-auto object-contain"
                    />
                    <h1 className="text-xl font-bold text-gray-800 mt-3">
                        TCA Madagascar
                    </h1>
                    <h2 className="text-lg font-semibold text-[#224abe] mt-1">
                        Connexion
                    </h2>
                </div>

                {/* Message d'erreur */}
                {erreur && (
                    <div
                        role="alert"
                        className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-700 flex items-start gap-2.5"
                    >
                        <AlertCircle className="w-5 h-5 mt-0.5 shrink-0 text-red-600" aria-hidden="true" />
                        <span>{erreur}</span>
                    </div>
                )}

                {/* Matricule */}
                <div className="mb-4">
                    <label htmlFor="matricule" className="sr-only">
                        Matricule
                    </label>
                    <div className="flex items-stretch rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-[#4e73df] focus-within:border-[#4e73df]">
                        <span className="inline-flex items-center justify-center px-3.5 bg-gray-100 text-gray-600 border-r border-gray-300">
                            <User className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <input
                            id="matricule"
                            type="text"
                            name="matricule"
                            autoComplete="username"
                            placeholder="Matricule"
                            value={matricule}
                            onChange={(e) => setMatricule(e.target.value)}
                            disabled={loading}
                            className="w-full px-3.5 py-2.5 text-gray-800 placeholder-gray-400 focus:outline-none disabled:bg-gray-50"
                            required
                        />
                    </div>
                </div>

                {/* Mot de passe */}
                <div className="mb-6">
                    <label htmlFor="password" className="sr-only">
                        Mot de passe
                    </label>
                    <div className="flex items-stretch rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-[#4e73df] focus-within:border-[#4e73df]">
                        <span className="inline-flex items-center justify-center px-3.5 bg-gray-100 text-gray-600 border-r border-gray-300">
                            <Lock className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            name="password"
                            autoComplete="current-password"
                            placeholder="Mot de passe"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={loading}
                            className="w-full px-3.5 py-2.5 text-gray-800 placeholder-gray-400 focus:outline-none disabled:bg-gray-50"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            disabled={loading}
                            aria-label={
                                showPassword
                                    ? "Masquer le mot de passe"
                                    : "Afficher le mot de passe"
                            }
                            aria-pressed={showPassword}
                            className="inline-flex items-center justify-center px-3.5 bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-800 border-l border-gray-300 transition-colors cursor-pointer"
                        >
                            {showPassword ? (
                                <EyeOff className="w-4 h-4" aria-hidden="true" />
                            ) : (
                                <Eye className="w-4 h-4" aria-hidden="true" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Bouton de connexion */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-full bg-[#4e73df] hover:bg-[#224abe] text-white font-semibold py-2.5 px-4 shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                    {loading ? (
                        <span className="inline-flex items-center justify-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                            Connexion...
                        </span>
                    ) : (
                        "Se connecter"
                    )}
                </button>

                {/* Mot de passe oublié */}
                <div className="text-center mt-4">
                    <a
                        href="#forgot-password"
                        onClick={handleForgotPasswordClick}
                        className="text-sm text-[#4e73df] hover:text-[#224abe] hover:underline"
                    >
                        Mot de passe oublié ?
                    </a>
                </div>
            </form>
        </div>
    );
}
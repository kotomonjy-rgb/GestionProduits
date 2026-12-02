
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiPost } from "../services/api";

interface LoginResponse {
    token: string;
}

interface LoginProps {
    onLogin: () => void;
}
export default function Login({ onLogin }: LoginProps) {

    const navigate = useNavigate();

    const [matricule, setMatricule] = useState("");
    const [password, setPassword] = useState("");
    const [erreur, setErreur] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {

        e.preventDefault();

        setErreur("");
        setLoading(true);

        try {

            const resultat = await apiPost<LoginResponse>(
                "Auth/Login",
                {
                    matricule,
                    password
                }
            );

            // Enregistrer le JWT
            sessionStorage.setItem("token", resultat.token);

            // Enregistrer les informations utilisateur
            sessionStorage.setItem(
                "user",
                JSON.stringify(resultat)
            );

            onLogin();
            // Redirection
            navigate("/", { replace: true });

        } catch (error) {

            setErreur(
                error instanceof Error
                    ? error.message
                    : "Erreur de connexion"
            );

        } finally {

            setLoading(false);

        }

    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <form
                onSubmit={handleLogin}
                className="bg-white p-8 rounded-lg shadow-md w-full max-w-md"
            >

                <h2 className="text-2xl font-bold text-center mb-6">
                    Connexion
                </h2>

                {erreur && (
                    <p className="text-red-600 mb-4">
                        {erreur}
                    </p>
                )}

                <div className="mb-4">

                    <label className="block mb-2">
                        Matricule
                    </label>

                    <input
                        type="text"
                        value={matricule}
                        onChange={(e) => setMatricule(e.target.value)}
                        className="w-full border rounded p-2"
                        required
                    />

                </div>

                <div className="mb-6">

                    <label className="block mb-2">
                        Mot de passe
                    </label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border rounded p-2"
                        required
                    />

                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Connexion..." : "Se connecter"}
                </button>

            </form>

        </div>
    );
}

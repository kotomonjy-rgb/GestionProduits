
import { useEffect } from "react";
import {
    X,
    UserRound,   
    ShieldCheck
} from "lucide-react";
import AcmImage from "../components/shared/AcmImage";
import { useAuth } from "../contexts/AuthContext";

interface ProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ProfileModal({
    isOpen,
    onClose
}: ProfileModalProps) {
    
    const { user, roles } = useAuth();    

    // Fermer avec la touche Escape
    useEffect(() => {
        if (!isOpen) return;

        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;    

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="profile-title"
                className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200"
            >

                {/* En-tête */}
                <div className="flex items-center justify-between px-6 py-4 bg-[#224abe] text-white">

                    <div>
                        <h2 id="profile-title" className="text-lg font-bold">
                            Mon profil
                        </h2>
                        <p className="text-xs text-blue-100">
                            Informations de l'utilisateur
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="p-2 rounded-full hover:bg-white/20 transition-colors"
                        aria-label="Fermer"
                    >
                        <X size={20} />
                    </button>

                </div>

                {!user ? (
                    <div className="p-8 text-center text-gray-500">
                        <UserRound size={40} className="mx-auto mb-3" />
                        Informations utilisateur indisponibles.
                    </div>
                ) : (
                    <div className="p-6">

                        {/* Photo et identité */}
                        <div className="flex flex-col items-center text-center mb-7">

                            <div className="w-24 h-24 rounded-full border-4 border-blue-100 shadow-sm overflow-hidden bg-gray-100 flex items-center justify-center">

                                <AcmImage
                                    imageUrl={user?.UserImageUrl}
                                    nom={user?.UserName}
                                    size={100} 
                                    rounded="full"
                                />

                            </div>

                            <h3 className="text-xl font-bold text-gray-800 mt-3">
                                {user.UserName}
                            </h3>

                            <p className="text-sm text-gray-500 mt-1">
                                {user.UserFonction}
                            </p>

                             <div className="flex items-center gap-2 mb-3 mt-6">

                                    <ShieldCheck
                                        size={20}
                                        className="text-blue-700"
                                    />

                                    <p className="text-xs text-gray-500">
                                        Rôles et permissions
                                    </p>

                                </div>

                                <div className="flex flex-wrap gap-2">

                                    {roles.length > 0 ? (
                                        roles.map(role => (
                                            <span
                                                key={role}
                                                className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold"
                                            >
                                                {role}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-sm text-gray-400">
                                            Aucun rôle attribué
                                        </span>
                                    )}

                                </div>

                        </div>
                        

                        {/* Pied */}
                        <div className="mt-7 flex justify-end">

                            <button
                                type="button"
                                onClick={onClose}
                                className="px-5 py-2 rounded-lg bg-[#4e73df] hover:bg-[#224abe] text-white text-sm font-semibold transition-colors"
                            >
                                Fermer
                            </button>

                        </div>

                    </div>
                )}

            </div>
        </div>
    );
}

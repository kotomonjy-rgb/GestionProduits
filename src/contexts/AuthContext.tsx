
import {
    createContext,
    useContext,
    useState,
    useCallback,
    type ReactNode
} from "react";

export interface UserSession {
    UserCode: string;
    UserName: string;
    UserFonction: string;
    UserImageUrl: string;
    UserRole: string;
}

interface AuthContextType {
    user: UserSession | null;
    roles: string[];
    hasRole: (role: string) => boolean;
    hasAnyRole: (roles: string[]) => boolean;
    refreshUser: () => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {

    const [user, setUser] = useState<UserSession | null>(() => {
        try {
            const storedUser = sessionStorage.getItem("user");
            return storedUser ? JSON.parse(storedUser) : null;
        } catch {
            return null;
        }
    });

    // Liste des rôles de l'utilisateur
    const roles = (user?.UserRole || "")
        .split(",")
        .map(role => role.trim())
        .filter(Boolean);

    // Vérifier un rôle
    const hasRole = useCallback(
        (role: string) => roles.includes(role),
        [roles.join(",")]
    );

    // Vérifier au moins un rôle parmi plusieurs
    const hasAnyRole = useCallback(
        (requiredRoles: string[]) =>
            requiredRoles.some(role => roles.includes(role)),
        [roles.join(",")]
    );

    // Actualiser les informations utilisateur
    const refreshUser = useCallback(() => {
        try {
            const storedUser = sessionStorage.getItem("user");
            setUser(storedUser ? JSON.parse(storedUser) : null);
        } catch {
            setUser(null);
        }
    }, []);

    // Déconnexion
    const logout = useCallback(() => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                roles,
                hasRole,
                hasAnyRole,
                refreshUser,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// Hook utilisable dans toutes les pages
export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth doit être utilisé à l'intérieur de AuthProvider"
        );
    }

    return context;
}

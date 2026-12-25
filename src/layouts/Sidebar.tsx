
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    BadgeCheck,
    ShieldCheck,
    ShieldAlert,
    BarChart3,
    Building2,
    Users,
    LogOut,
    PanelLeftClose,
    PanelLeftOpen,
    FileText,
    CreditCard
} from "lucide-react";

import { useState } from "react";
import ConfirmModal from "./ConfirmModal";
import { logout } from "../utils/logout";

interface SidebarProps {
    isOpen: boolean;
    onToggle: () => void;
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {

    const [showConfirmLogout, setShowConfirmLogout] = useState(false);

    const handleLogout = () => {
        setShowConfirmLogout(false);
        logout();
    };

    const menus = [
        { label: "Dashboard", path: "/", icon: LayoutDashboard },
        { label: "Traitement", path: "/badges", icon: BadgeCheck },
        { label: "Note de travail", path: "/nt", icon: FileText },
        { label: "Paiement", path: "/paiements", icon: CreditCard },
        { label: "TCA valide", path: "/tcaValides", icon: ShieldCheck },
        { label: "TCA non valide", path: "/tcaInvalides", icon: ShieldAlert },
        { label: "Statistique", path: "/statistiques", icon: BarChart3 },
        { label: "Organisme", path: "/Organismes", icon: Building2 },
        { label: "Utilisateurs", path: "/utilisateurs", icon: Users },
    ];

    return (
        <aside
            className={`
                ${isOpen ? "w-64" : "w-16"}
                flex flex-col shrink-0
                bg-white text-slate-700
                border-r border-slate-200
                transition-all duration-300 ease-in-out
                overflow-hidden
            `}
        >

            {/* En-tête */}
            <div className={`flex items-center py-3 border-b border-slate-100
                ${isOpen ? "justify-between px-3" : "justify-center px-2"}`}>

                {isOpen && (
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Menu principal
                    </p>
                )}

                <button
                    type="button"
                    onClick={onToggle}
                    title={isOpen ? "Réduire le menu" : "Développer le menu"}
                    className="rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-blue-600 transition"
                >
                    {isOpen
                        ? <PanelLeftClose size={19} />
                        : <PanelLeftOpen size={19} />
                    }
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-2 space-y-1 overflow-y-auto">

                {menus.map((menu) => {
                    const Icon = menu.icon;

                    return (
                        <NavLink
                            key={menu.path}
                            to={menu.path}
                            end={menu.path === "/"}
                            title={!isOpen ? menu.label : undefined}
                            className={({ isActive }) =>
                                `group flex items-center rounded-lg
                                py-3 transition-all duration-200
                                ${isOpen ? "gap-3 px-3" : "justify-center px-2"}
                                ${
                                    isActive
                                        ? "bg-blue-50 text-blue-700"
                                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <Icon
                                        size={20}
                                        strokeWidth={isActive ? 2.3 : 1.8}
                                        className={`shrink-0 ${
                                            isActive
                                                ? "text-blue-600"
                                                : "text-slate-400 group-hover:text-slate-600"
                                        }`}
                                    />

                                    {isOpen && (
                                        <span className="text-sm font-medium whitespace-nowrap">
                                            {menu.label}
                                        </span>
                                    )}
                                </>
                            )}
                        </NavLink>
                    );
                })}

            </nav>

            {/* Déconnexion */}
            <div className="border-t border-slate-200 p-2">

                <button
                    type="button"
                    onClick={() => setShowConfirmLogout(true)}
                    title={!isOpen ? "Déconnecter" : undefined}
                    className={`
                        flex w-full items-center rounded-lg py-3
                        text-sm font-medium text-red-600
                        hover:bg-red-50 transition-all duration-200
                        ${isOpen ? "gap-3 px-3" : "justify-center px-2"}
                    `}
                >
                    <LogOut size={20} className="shrink-0" />

                    {isOpen && <span>Déconnecter</span>}
                </button>

            </div>

            {/* Confirmation */}
            <ConfirmModal
                isOpen={showConfirmLogout}
                title="Déconnexion"
                message="Voulez-vous vraiment vous déconnecter de votre compte ?"
                confirmText="Oui, déconnecter"
                cancelText="Annuler"
                onConfirm={handleLogout}
                onCancel={() => setShowConfirmLogout(false)}
            />

        </aside>
    );
}

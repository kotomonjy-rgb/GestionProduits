import { useState } from "react";
import { NavLink } from "react-router-dom";
import ConfirmModal from "./ConfirmModal";

interface SidebarProps {
  isOpen: boolean;
}

export default function Sidebar({ isOpen }: SidebarProps) {

  const menus = [
    { label: "Dashboard", path: "/", icon: "📊" },
    { label: "Fruits", path: "/fruits", icon: "📊" },
    { label: "Categories", path: "/categories", icon: "📊" },
    { label: "Produits", path: "/produits", icon: "📊" },
    { label: "Utilisateurs", path: "/utilisateurs", icon: "👥" },
    { label: "Paramètres", path: "/parametres", icon: "⚙️" },
    { label: "Déconneter", path: "/logout", icon: "⚙️" },
  ];  

  return (
    <aside
      className={`
        ${isOpen ? "w-64" : "w-0"}
        bg-gray-900 text-white
        transition-all duration-300
        overflow-hidden shrink-0
      `}
    >

      <nav className="p-4 space-y-2">

        {menus.map((menu) => (
          <NavLink
            key={menu.path}
            to={menu.path}
            end={menu.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg transition
              ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-700"
              }`
            }
          >
            <span>{menu.icon}</span>
            <span>{menu.label}</span>
          </NavLink>
        ))}

      </nav>
            
      </aside>
  );
}
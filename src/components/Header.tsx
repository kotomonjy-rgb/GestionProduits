import type { LoginResponse } from "../types/auth";

interface HeaderProps {
  onMenuClick: () => void;
  onLogout: () => void;
}

export default function Header({ onMenuClick, onLogout }: HeaderProps) {

  const user = JSON.parse(
        sessionStorage.getItem("user") || "null"
    ) as LoginResponse | null;

    
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6 shadow-sm">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="text-gray-600 text-2xl"
        >
          ☰
        </button>

        <h1 className="text-xl font-bold text-blue-700">
          Mon Application
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600">
          {user?.nom} {user?.prénom}
        </span>

        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          AD
        </div>
        <button
          onClick={onLogout}
          className="btn-save">
          Déconnecter
        </button>
      </div>
    </header>
  );
}

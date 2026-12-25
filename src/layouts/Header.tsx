import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, KeyRound, LogOut, ChevronDown } from "lucide-react";
import AcmImage from "../components/shared/AcmImage";
import ProfileModal from "./ProfileModal";
import ConfirmModal from "./ConfirmModal";
import { logout } from "../utils/logout";
import logoAcm from "../../src/assets/LogoAcm.png";
import { useAuth } from "../contexts/AuthContext";
import { BadgeDropdown } from "../components/badges/BadgeDropdown";
import { TYPE_TCA, type TypeTypeTca } from "../constantes/BadgeMenu";


interface Props {        
    tcaType: string;  
    onFilterTypeChange: (value: string) => void;
}

export default function Header({      
    tcaType,   
    onFilterTypeChange,
}: Props) {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false); 
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showConfirmLogout, setShowConfirmLogout] = useState(false);
 
  const { user } = useAuth();
 
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleNavigate = (path: string) => {
    setDropdownOpen(false);
    navigate(path);
  }; 

  const handleLogout = () => {     
      setShowConfirmLogout(false);
      logout();      
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 shadow-sm">
      {/* Gauche : bouton menu & titre */}
      <div className="flex items-center gap-4">
        <img
            src={logoAcm}
            alt="Logo TCA Madagascar"
            className="h-12 w-auto mx-auto object-contain"
        />

          {/* Filtre type TCA*/} 

        <BadgeDropdown
          options={TYPE_TCA}
          value={tcaType as TypeTypeTca}
          displayMode="header"
          onChange={(newValue) => {           
              onFilterTypeChange(newValue);
          }}
      />

      </div>

      {/* Droite : menu déroulant utilisateur */}
      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setDropdownOpen((prev) => !prev)}
          aria-expanded={dropdownOpen}
          aria-haspopup="menu"
          className="flex items-center gap-2.5 rounded-full py-1 pl-1.5 pr-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-colors cursor-pointer"
        >
          <AcmImage
              imageUrl={user?.UserImageUrl??""}
              nom={user?.UserName??""}
              size={40} 
              rounded="full"
          />

          <span className="hidden sm:inline text-sm font-medium text-gray-700 max-w-[160px] truncate">
            {user?.UserName}
          </span>

          <ChevronDown
            className={`w-4 h-4 text-gray-500 transition-transform ${
              dropdownOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {dropdownOpen && (
          <div
            role="menu"
            className="absolute right-0 mt-2 w-72 rounded-xl bg-white shadow-xl border border-gray-200 py-2 z-50"
          >
            {/* Infos utilisateur */}
            <div className="px-4 py-2.5 text-sm text-gray-700 space-y-1">
              {/* <div>
                <span className="text-gray-900">{user?.UserCode}</span>
              </div> */}
              <div>
                <span className="font-bold text-gray-900">{user?.UserName}</span>
              </div>
              <div>
                <span className="text-gray-500">{user?.UserFonction}</span>
              </div>              
              
            </div>

            <div className="my-1 border-t border-gray-100" />

            {/* Actions profil */}         

            <button
                onClick={() => setShowProfile(true)}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
            >
              <User className="w-4 h-4 text-gray-500" aria-hidden="true" />
              <span>Mon Profile</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => handleNavigate("/userPasswordChange")}
              className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2.5 transition-colors cursor-pointer"
            >
              <KeyRound className="w-4 h-4 text-gray-500" aria-hidden="true" />
              <span>Changer mot de passe</span>
            </button>

            <div className="my-1 border-t border-gray-100" />

            {/* Déconnexion */}
            <button
                type="button"
                onClick={() => setShowConfirmLogout(true)}
                className="flex w-full items-center gap-3 px-4 py-2
                          text-sm text-red-600 hover:bg-red-50"
            >
                <LogOut size={18} />
                Déconnecter
            </button>
            
          </div>
        )}
      </div>

      <ProfileModal
          isOpen={showProfile}
          onClose={() => setShowProfile(false)}
      />

      <ConfirmModal
          isOpen={showConfirmLogout}
          title="Déconnexion"
          message="Voulez-vous vraiment vous déconnecter de votre compte ?"
          confirmText="Oui, déconnecter"
          cancelText="Annuler"
          onConfirm={handleLogout}
          onCancel={() => setShowConfirmLogout(false)}
      />
      
    </header>
  );
}
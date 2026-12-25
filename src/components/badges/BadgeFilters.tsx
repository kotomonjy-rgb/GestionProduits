import { Search } from "lucide-react";

import type { Item } from "../../types/Badge";
import { BadgeDropdown } from "./BadgeDropdown";
import { ETAT_TCA, type TypeEtatTca } from "../../constantes/BadgeMenu";
import { useMemo } from "react";

interface Props {
    TypeBadge: string;
    search: string;
    filterEtat: string;    
    filterOrganisme: string;
    organismes: Item[];

    onSearchChange: (value: string) => void;
    onFilterEtatChange: (value: TypeEtatTca) => void;   
    onFilterOrganismeChange: (value: string) => void;
}
const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

export default function BadgeFilters({
    TypeBadge,
    search,
    filterEtat,   
    filterOrganisme,
    organismes,
    onSearchChange,
    onFilterEtatChange,   
    onFilterOrganismeChange
}: Props) {

    const tcaEtat = useMemo(() => ETAT_TCA.filter((item) => item.type === TypeBadge),[TypeBadge]);
    

    return (
        <div className="relative z-20 overflow-visible rounded-xl border border-slate-100 bg-white shadow-sm">
            <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 p-4">

                {/* Filtre organisme */}
                <div>
                    <label className={labelClass}>
                        Organisme
                    </label>
                    <select
                        value={filterOrganisme}
                        onChange={e => onFilterOrganismeChange(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-52"
                    >
                        <option value="%">TOUS</option>

                        {organismes.map(organisme => (
                            <option key={organisme.Code} value={organisme.Code}>
                                {organisme.Nom}
                            </option>
                        ))}
                    </select>
                </div>
                

                {/* Filtre état */}
                <div>
                    <label className={labelClass}>
                        Etat
                    </label>
                    <BadgeDropdown
                        options={tcaEtat}
                        value={filterEtat as TypeEtatTca}
                        onChange={onFilterEtatChange}
                    />
                </div> 

                {/* Recherche */}
                <div className="ml-auto">
                    <label className={labelClass}>
                        Recherche
                    </label>
                    <div className="relative w-full sm:w-52">                    
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            value={search}
                            onChange={e => onSearchChange(e.target.value)}
                            placeholder="Rechercher un badge"
                            className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />

                    </div>   
                </div>
                            

            </div>
        </div>
        
    );
}
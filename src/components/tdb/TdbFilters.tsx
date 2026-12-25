import type { Item } from "../../types/Badge";

interface Props {      
    filterOrganisme: string;
    organismes: Item[];  
    onFilterOrganismeChange: (value: string) => void;
}
const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

export default function TdbFilters({       
    filterOrganisme,
    organismes, 
    onFilterOrganismeChange
}: Props) {

    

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
            </div>
        </div>
        
    );
}
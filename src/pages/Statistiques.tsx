import { BarChart3 } from "lucide-react";
import { SimpleDropdownMenu } from "../components/shared/SimpleDropdownMenu";

export default function Statistiques() {
  return (
    <div>
       {/* Titre*/}
            <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                    <BarChart3 size={26} />
                </div>

                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Statistiques                 
                    </h1>
                    <p className="text-sm font-semibold text-blue-700">
                        En cours de construction.
                    </p>
                </div>
            </div> 
      

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">

        <div>
            <SimpleDropdownMenu></SimpleDropdownMenu>
        </div>

      </div>
    </div>
  );
}

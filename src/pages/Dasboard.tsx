import { useCallback, useEffect, useState } from "react";
import TdbHeader from "../components/tdb/TdbHeader";
import type { Item } from "../types/Badge";
import TdbFilters from "../components/tdb/TdbFilters";
import api from "../services/tcaService";
import axios from "axios";
import { useOutletContext } from "react-router-dom";
import type { LayoutContextType } from "../layouts/Layout";

interface TdbDto{
  EnCours : number;
  Valide : number;
  Invalide : number;
}

export default function Dashboard() {
    
    const { filterType } =  useOutletContext<LayoutContextType>();

    const [organismes, setOrganismes] = useState<Item[]>([]);
    const [filterOrganisme, setFilterOrganisme] = useState("%");

    const [tdb, setTdb] = useState<TdbDto | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Chargement Organisme
    useEffect(() => {
        const chargerOrganisme = async () => {
            try {

                const response = await api.get("/Badge/OrgList");                

                const liste = response.data.Data ?? [];

                setOrganismes(liste);                

            } catch (error) {
                console.error(
                    "Erreur chargement des types d'organisme :",
                    error
                );
            }
        };

        chargerOrganisme();
    }, []);

    // Chargement des badges depuis l'API
    const chargeTdb = useCallback(async () => {

        try {
            setLoading(true);
            setError("");           

            const TypeBadge = filterType !== ""
                ? Number(filterType)
                : null;           

            const response = await api.get("/Tca/TdbGet", {
                params: {
                    codeOrganisme: filterOrganisme,                    
                    provisoire: TypeBadge
                }
            });

            const data = response.data;

            const tdb: TdbDto = data?.Data
                ? data.Data
                : null;

            setTdb(tdb);

        } catch (err) {

            console.error(err);

            if (axios.isAxiosError(err)) {

                setError(
                    err.response
                        ? `Erreur HTTP ${err.response.status}`
                        : "Impossible de contacter le serveur API."
                );

            } else {
                setError("Une erreur inattendue est survenue.");
            }

            setTdb(null);

        } finally {
            setLoading(false);
        }

    }, [filterOrganisme, filterType]);

    // Chargement initial et actualisation des filtres API
    useEffect(() => {
        chargeTdb();
    }, [chargeTdb]);

  return (
    <div>
      
      <TdbHeader loading={loading}></TdbHeader>
      
      <TdbFilters     
      filterOrganisme={filterOrganisme}
      organismes={organismes}     
      onFilterOrganismeChange={setFilterOrganisme}
      >
      </TdbFilters>

    {
        error && <div>Erreur</div>
    }

      <div className="grid w-full grid-cols-1 md:grid-cols-3 gap-6 mt-6">

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">En cours de Traitement</h3>
          <p className="text-3xl font-bold mt-2">{tdb?.EnCours}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">En cours de validité </h3>
          <p className="text-3xl font-bold mt-2">{tdb?.Valide}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">TCA non valide </h3>
          <p className="text-3xl font-bold mt-2">{tdb?.Invalide}</p>
        </div>

      </div>

    </div>
  );
}

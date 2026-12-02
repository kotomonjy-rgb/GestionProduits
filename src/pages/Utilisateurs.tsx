
import { useEffect, useState } from "react";
import { apiGet } from "../services/api";
import type { UtilisateurType } from "../components/type";
import Utilisateur from "../components/Utilisateur";


export default function Utilisateurs() {
    const [utilisateurs, setUtilisateurs] = useState<UtilisateurType[]>([]);

    useEffect(() => {
        apiGet<UtilisateurType[]>("personnels")
            .then(setUtilisateurs)
            .catch(console.error);
    }, []);

    return (
        <div>
            <p className="page-titre">Liste des utilisateurs</p>
            <table className="table-custom">
                    <thead>
                      <tr>
                        <th>Matricule</th>
                        <th>Nom</th>
                        <th>Fonction</th>                        
                      </tr>
                    </thead>
                    <tbody>
                      {utilisateurs.map((utilisateur:UtilisateurType) => (
                        <Utilisateur
                          key={utilisateur.matricule}
                          utilisateur={utilisateur}                                    
                        />
                      ))}
                    </tbody>        
            
                  </table>
            


        </div>
    );
}

import { useState } from "react";
import type { FruitType } from "./type";

interface FruitProps {
  fruit: FruitType;
  edition: boolean;
  setEdition: (active: boolean) => void;
  fruitDelete: () => void;
  fruitUpdate: (nouveauNom: string, nouveauCatégorie: string) => void;
}

export default function Fruit({fruit, edition, setEdition, fruitDelete, fruitUpdate}:FruitProps){    
    
    // const [edition, setEdition] = useState(false);
    const [nom, setNom] = useState(fruit.nom);
    const [catégorie, setCatégorie] = useState(fruit.catégorie);

    function modifier() {
        fruitUpdate(nom,catégorie);
        setEdition(false);
    }

    function annuler() {
    setNom(fruit.nom);
    setCatégorie(fruit.catégorie);
    setEdition(false);
  }

    return(
        <tr>
            <td>
                {fruit.id}
            </td>

            <td>
                {edition ? (
                    <input
                        type="text"
                        value={nom}
                        onChange={(e) => setNom(e.target.value)}
                        className="input-txb-full"
                    />
                    ) : (
                        <span>{fruit.nom}</span>
                )}
            </td>      

            <td>
                {edition ? (
                    <input
                        type="text"
                        value={catégorie}
                        onChange={(e) => setCatégorie(e.target.value)}
                        className="input-txb-full"
                    />
                    ) : (
                        <span>{fruit.catégorie}</span>
                )}
            </td>           

            <td>

                    {edition ? (
                        <div className="btn-container">
                            <button
                                onClick={modifier}
                                className="btn-save"
                            >
                                Enregistrer
                            </button>
                            <button
                                onClick={annuler}
                                className="btn-cancel"
                            >
                                Annuler
                            </button>
                        </div>
                        
                    ) : (
                        <div className="btn-container">
                            <button
                                onClick={() => setEdition(true)}
                                className="btn-update"
                            >
                                Modifier
                            </button>
                            <button
                                onClick={fruitDelete}
                                className="btn-delete"
                            >
                                Supprimer
                            </button>
                        </div>                    
                        
                    )}                    

            </td>
            
        </tr>
    )
}
import { useState } from "react";
import Fruit from "./Fruit";
import type { FruitType } from "./type";

function FruitList() {
  
  const categories = [
    { id: "1", nom: "Agrume" },
    { id: "2", nom: "Fruit tropical" },
    { id: "3", nom: "Fruit rouge" },
    { id: "4", nom: "Fruit à pépins" },
    { id: "5", nom: "Fruit à noyau" }
  ];  

  const [fruits,setFruits] = useState<FruitType[]>([
    {id:1,nom:"manga",catégorie:"cat1"},
    {id:2,nom:"voasary",catégorie:"cat2"},
    {id:3,nom:"paiso",catégorie:"cat3"}
  ]);

  const [nom, setNom] = useState("");
  const [catégorie,setCatégorie] = useState("");
  const [erreur, setErreur] = useState("");
  const [fruitEnEdition, setFruitEnEdition] = useState<number | null>(null);

  // Ajouter un fruit
  function ajouterFruit() {
     
    if (nom.trim() === ""  || catégorie.trim() === "") {
      setErreur("Veuillez saisir le nom et catégorie du fruit.");
      return;
    } 

    setFruits(prev => [
      ...prev,
      {
        id: Math.max(0, ...prev.map(f => f.id)) + 1,
        nom: nom.trim(),
        catégorie: catégorie.trim()
      }
    ]);

    setNom("");
    setCatégorie("");
    setErreur("");

  }

  function modifierFruit(id: number, nouveauNom: string, nouveauCatégorie: string) {
        setFruits(
            fruits.map(f =>
                f.id === id ? { ...f, nom: nouveauNom, catégorie: nouveauCatégorie } : f
            )
        );
    }
  
  function supprimerFruit(id: number) {
    setFruits(prev =>
      prev.filter(fruit => fruit.id !== id)
    );
  }

  // console.log("App start", fruits);

  return (
    <div>
      
      <h2 className="page-titre">Liste des fruits</h2>

      <table className="table-custom">
        <thead>
          <tr>
            <th>Id</th>
            <th>Libellé</th>
            <th>Catégorie</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {fruits.map((fruit:FruitType) => (
            <Fruit
              key={fruit.id}
              fruit={fruit}
              edition={fruitEnEdition === fruit.id}
              setEdition={(active) =>
                setFruitEnEdition(active ? fruit.id : null)
              }
              fruitDelete={()=>supprimerFruit(fruit.id)}
              fruitUpdate={(nom,catégorie) => modifierFruit(fruit.id, nom, catégorie)}
            />
          ))}
        </tbody>        

      </table>

      <div className="my-4 flex justify-start gap-2">
        <input
            type="text"
            value={nom}
            onChange={e => setNom(e.target.value)}
            placeholder="Saisir un nom de fruit"
            className="input-txb"
          />          

          <select
            value={catégorie}
            onChange={(e) => setCatégorie(e.target.value)}
            className="input-select"
          >
            <option value={0}>-- Choisir une catégorie --</option>

            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nom}
              </option>
            ))}
          </select>

          <button onClick={ajouterFruit} className="bg-green-600 hover:bg-green-700 text-white px-2 py-1 text-base rounded">
            Ajouter un fruit
          </button> 

          {erreur && (
            <p className="text-red-600 text-sm mt-2">
              {erreur}
            </p>
          )}

      </div>      

    </div>

  )
}

export default FruitList

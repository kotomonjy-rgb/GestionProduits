import type { CategorieType } from "./type";

interface CategorieProps {
  categorie: CategorieType;  
  openModal:(id:number) => void;
  openModalConfirm:(id:number) => void;
}

export default function Categorie({categorie,openModal,openModalConfirm}:CategorieProps){
    return(
       <tr>
        <td>{categorie.idCategorie}</td>
        <td>{categorie.libelle}</td>
        <td>{categorie.description}</td>
        <td>{
            categorie.actif ? (
                <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-sm">
                    Actif
                </span>
            ) : (
                <span className="px-2 py-1 rounded-full bg-red-100 text-red-700 text-sm">
                    Inactif
                </span>
            )
          }
        </td>
        <td className="w-1 whitespace-nowrap">
          <div className="flex items-center gap-2">
            <button
              onClick={() => openModal(categorie.idCategorie)}
              className="btn-success px-3 py-1"
            >
              Modifier
            </button>
            <button
              onClick={() => openModalConfirm(categorie.idCategorie)}
              className="btn-danger px-3 py-1"
            >
              Supprimer
            </button>
          </div>          
        </td>
    </tr> 
    )    

}
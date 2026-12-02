import type { ProduitType } from "./type";

interface CategorieProps {
  produit: ProduitType;  
  openModal:(id:number) => void;
  openModalConfirm:(id:number) => void;
}

export default function Produit({produit,openModal,openModalConfirm}:CategorieProps){
    return(
       <tr>       
        <td>{produit.nom}</td>
        <td>{produit.description}</td>
        <td>{produit.libelleCategorie}</td>
        <td>{produit.actif ? "Oui" : "Non"}</td>
        <td className="w-1 whitespace-nowrap">
          <div className="flex items-center gap-2">
            <button
              onClick={() => openModal(produit.idProduit)}
              className="btn-success px-3 py-1"
            >
              Modifier
            </button>
            <button
              onClick={() => openModalConfirm(produit.idProduit)}
              className="btn-danger px-3 py-1"
            >
              Supprimer
            </button>
          </div>          
        </td>
    </tr> 
    )    

}
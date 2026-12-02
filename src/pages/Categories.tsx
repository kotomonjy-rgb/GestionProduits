
import { useEffect, useState } from "react";
import { apiDelete, apiGet } from "../services/api";
import type { CategorieType } from "../components/type";
import Categorie from "../components/Categorie";
import ModalUpdate from "../components/ModalUpdate";
import CategorieModal from "../components/CategorieModal";
import ConfirmModal from "../components/ConfirmModal";


export default function Categories() {

    const [categories, setCategories] = useState<CategorieType[]>([]);
   
    const chargerCategories = async () => {
        try {
            const data = await apiGet<CategorieType[]>("Categories");
            setCategories(data);
        } catch (error) {
            console.error("Erreur chargement catégories :", error);
        }
    };

    useEffect(() => {
        chargerCategories()
    }, []);

    // Modal catégories
    const [isOpen, setIsOpen] = useState(false); 
    const [id, setId] = useState(0);
    const [titreModal, setTitreModal] = useState("");

    const openModal = (mode:number) => {
      setId(mode);
      mode == 0? setTitreModal("Nouvelle catégorie") : setTitreModal("Modifier catégorie");
      setIsOpen(true);
    };

    //Suppression
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [idSuppression, setIdSuppression] = useState(0);
    
    const openModalConfirm = (id: number) => {
        setIdSuppression(id);
        setIsConfirmOpen(true);
    };

    const supprimerCategorie = async () => {
        try {
            await apiDelete(`Categories/${idSuppression}`);

            setIsConfirmOpen(false);

            // Actualiser la liste
            await chargerCategories();

        } catch (error) {
            console.error("Erreur suppression :", error);
            alert("Impossible de supprimer cette catégorie.");
        }
    };

    return (
      <div>

          <div className="flex justify-between items-center mb-4">
              <h2 className="page-titre">Liste des catégories</h2>

              <button
                  onClick={() => openModal(0)}
                  className="btn-primary px-4 py-2 w-60"
              >
                  + Nouvelle catégorie
              </button>
          </div>            

          <table className="table-custom">
            <thead>
              <tr>
                <th>Id</th>
                <th>Libellé</th>
                <th>description</th>
                <th>Actif</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {categories.map((categorie:CategorieType) => (
                <Categorie
                  key={categorie.idCategorie}
                  categorie={categorie} 
                  openModal={openModal}  
                  openModalConfirm={openModalConfirm}                                 
                />
              ))}
            </tbody>        
    
          </table>          

          <ModalUpdate
            isOpen={isOpen}
            title={titreModal}
            onClose={() => setIsOpen(false)}
          >
    
            <CategorieModal
              id={id}
              onClose={() => setIsOpen(false)}
              onSave={chargerCategories}
            >          
            </CategorieModal>
    
          </ModalUpdate>

          {isConfirmOpen && (
              <ConfirmModal
                  titre="Supprimer la catégorie"
                  message="Voulez-vous vraiment supprimer cette catégorie ? Cette action est irréversible."
                  onClose={() => setIsConfirmOpen(false)}
                  onConfirm={supprimerCategorie}
              />
          )}
      </div>
    );
}

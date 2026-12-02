
import { useEffect, useState } from "react";
import { apiDelete, apiGet } from "../services/api";
import type { ItemType, ProduitType } from "../components/type";
import Produit from "../components/Produit";
import ModalUpdate from "../components/ModalUpdate";
import ProduitModal from "../components/ProduitModal";
import ConfirmModal from "../components/ConfirmModal";


export default function Produits() {
    
    const [categories, setCategories] = useState<ItemType[]>([]);        
    const [statutActif, setStatutActif] = useState("tous");
    
    const chargerCategories = async () => {
        try {
            const data = await apiGet<ItemType[]>("Categories/items");
            setCategories(data);
        } catch (error) {
            console.error("Erreur chargement catégories :", error);
        }
    };

    useEffect(() => {
        chargerCategories()
    }, []);

    const [produits, setProduits] = useState<ProduitType[]>([]);

    const chargerProduits = async () => {
        try {
            const data = await apiGet<ProduitType[]>("produits");
            setProduits(data);
        } catch (error) {
            console.error("Erreur chargement produits :", error);
        }
    };

    useEffect(() => {
        chargerProduits()
    }, []);    

    // Modal produits
    const [isOpen, setIsOpen] = useState(false); 
    const [id, setId] = useState(0);
    const [titreModal, setTitreModal] = useState("");
    const [categorieSelectionnee, setCategorieSelectionnee] = useState(0);

    const openModal = (idProduit:number) => {
      setId(idProduit);
      setTitreModal(idProduit === 0 ? "Nouveau produit" : "Modifier produit" );
      setIsOpen(true);
    };

    //Suppression
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [idSuppression, setIdSuppression] = useState(0);
    
    const openModalConfirm = (id: number) => {
        setIdSuppression(id);
        setIsConfirmOpen(true);
    };

    const supprimerProduit = async () => {
        try {
            await apiDelete(`Produits/${idSuppression}`);

            setIsConfirmOpen(false);

            // Actualiser la liste
            await chargerProduits();

        } catch (error) {
            console.error("Erreur suppression :", error);
            alert("Impossible de supprimer cette produit.");
        }
    };

    const produitsFiltres = produits.filter(produit => {

        const filtreCategorie =
            categorieSelectionnee === 0 ||
            produit.idCategorie === categorieSelectionnee;

        const filtreActif =
            statutActif === "tous" ||
            (statutActif === "actif" && produit.actif === true) ||
            (statutActif === "inactif" && produit.actif === false);

        return filtreCategorie && filtreActif;
    });

    return (
        <div>
            
            <h2 className="page-titre">Liste des produits</h2>            

            <div className="flex justify-between items-center mb-4">

                <div className="flex items-center gap-3 mb-4">
                  {/* Filtre catégorie */}
                  <div>
                    <label className="form-label">
                        Catégorie :
                    </label>

                    <select
                        value={categorieSelectionnee}
                        onChange={e => setCategorieSelectionnee(Number(e.target.value))}
                        className="input-select  w-64"
                    >
                        <option value={0}>Toutes les catégories</option>

                        {categories.map(categorie => (
                            <option key={categorie.id} value={categorie.id}>
                                {categorie.nom}
                            </option>
                        ))}
                    </select>
                  </div>
                  
                  {/* Filtre actif */}
                  <div>
                      <label className="form-label">Statut</label>

                      <select
                          value={statutActif}
                          onChange={e => setStatutActif(e.target.value)}
                          className="input-select w-48"
                      >
                          <option value="tous">Tous</option>
                          <option value="actif">Actif</option>
                          <option value="inactif">Non actif</option>
                      </select>
                  </div>

              </div>

              <button
                  onClick={() => openModal(0)}
                  className="btn-primary px-4 py-2 w-60"
              >
                  + Nouvelle produit
              </button>
          </div>

            <table className="table-custom">
              <thead>
                <tr>                  
                  <th>Libellé</th>
                  <th>Déscription</th>
                  <th>Catégorie</th>
                  <th>Actif</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {produitsFiltres.map((produit:ProduitType) => (
                  <Produit
                    key={produit.idProduit}
                    produit={produit} 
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
      
              <ProduitModal
                id={id}
                onClose={() => setIsOpen(false)}
                onSave={chargerProduits}
              >          
              </ProduitModal>
      
            </ModalUpdate>
  
            {isConfirmOpen && (
                <ConfirmModal
                    titre="Supprimer la produit"
                    message="Voulez-vous vraiment supprimer cette produit ? Cette action est irréversible."
                    onClose={() => setIsConfirmOpen(false)}
                    onConfirm={supprimerProduit}
                />
            )}

        </div>
    );
}

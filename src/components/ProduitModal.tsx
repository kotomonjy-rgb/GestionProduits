import { useEffect, useState } from "react";
import type { CategorieType, ItemType, ProduitType } from "./type";
import { apiGet, apiPost, apiPut } from "../services/api";
interface Props {
    id:number;    
    onClose: () => void;
    onSave: () => void;
}
export default function ProduitModal({id, onClose, onSave}:Props) {
   
    const [categories, setCategories] = useState<ItemType[]>([]);
    const [erreur, setErreur] = useState("");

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
    
    const [reference, setReference] = useState("");
    const [nom, setNom] = useState("");
    const [description, setDescription] = useState("");
    const [prix, setPrix] = useState(0);
    const [stock, setStock] = useState(0);
    const [idCategorie, setIdCategorie] = useState(0);   
    const [actif, setActif] = useState(true);    

    const chargerProduit = async () => {

            if (id <= 0) {
                // Mode ajout
                setReference("");
                setNom("");
                setDescription("");
                setPrix(0);
                setStock(0);
                setIdCategorie(1);
                setActif(true);

                setErreur("");
                return;
            }

            try {
                setErreur("");

                const produit = await apiGet<ProduitType>(`Produits/${id}`);               

                setReference(produit.reference ?? "");
                setNom(produit.nom ?? "");
                setDescription(produit.description ?? "");
                setPrix(produit.prix ?? 0);
                setStock(produit.stock ?? 0);
                setIdCategorie(produit.idCategorie ?? 0);
                setActif(produit.actif ?? true);

            } catch (error) {
                console.error(error);
                setErreur("Erreur lors du chargement de la catégorie.");
            }
        };

    useEffect(() => {        

        chargerProduit();

    }, [id]);

    console.log(categories);

    const enregistrer = async () => {

        if (!reference.trim()) {
            setErreur("Le référence est obligatoire.");
            return;
        }

        const donnees = {
            reference: reference.trim(),
            nom: nom.trim(),
            description: description.trim(),
            prix: prix,
            stock: stock,
            idCategorie: idCategorie,
            actif: actif
        };

        try {
            // setLoading(true);
            setErreur("");

            if (id > 0) {
                // Modification
                await apiPut(`Produits/${id}`, donnees);
            } else {
                // Ajout
                await apiPost("Produits", donnees);
            }

            onSave();
            onClose();

        } catch (error) {
            setErreur(
                error instanceof Error
                    ? error.message
                    : "Erreur lors de l'enregistrement."
            );
        } finally {
            // setLoading(false);
        }
    };

    return (   
        <>
        <div className="p-6 space-y-4 overflow-y-auto"> 

            {erreur && (
                    <p className="text-red-500">{erreur}</p>
                )}

            <div>
                <label className="form-label">
                Référence
                </label>

                <input
                type="text"
                value={reference}
                onChange={e => setReference(e.target.value)}
                placeholder="Saisir la reference"
                className="form-text"
                />
            </div>

            <div>
                <label className="form-label">
                Nom
                </label>

                <input
                type="text"
                value={nom}
                onChange={e => setNom(e.target.value)}
                placeholder="Saisir le nom..."
                className="form-text"
                />
            </div>
            <div className="flex-1">

            <label className="form-label">
                Catégorie
            </label>                      

            <select
                value={idCategorie}
                onChange={e => setIdCategorie(Number(e.target.value))}
                className="input-select w-full"
            >                
                {categories.map(categorie => (
                    <option key={categorie.id} value={categorie.id}>
                        {categorie.nom}
                    </option>
                ))}
            </select>

        </div>
            <div>
                <label className="form-label">
                Description
                </label>

                <textarea
                rows={3}
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Description..."
                className="form-textarea"
                />
            </div>
            <div className="flex gap-2">
                <div className="flex-1">
                    <label className="form-label">
                    Prix unitaire
                    </label>

                    <input
                    type="number"
                    step="0.01"
                    value={prix}
                    onChange={e => setPrix(Number(e.target.value))}
                    placeholder="Saisir le prix"
                    className="input-txb w-full"
                    />
                </div>
                <div className="flex-1">
                    <label className="form-label">
                    Quantité en stock
                    </label>

                    <input
                    type="number"
                    value={stock}
                    onChange={e => setStock(Number(e.target.value))}
                    placeholder="Saisir le stock"
                    className="input-txb w-full"
                    />
                </div>                
            </div>
            <div className="flex items-center gap-3">
                <input
                    type="checkbox"
                    id="actif"
                    checked={actif}
                    onChange={e => setActif(e.target.checked)}
                    className="w-5 h-5 accent-blue-600"
                />

                <label htmlFor="actif" className="form-label">
                    Catégorie active
                </label>
            </div>
                     
        </div>

        {/* Pied de fenêtre */}
        <div className="flex justify-end gap-3 px-6 py-4 bg-gray-50 border-t border-gray-200">          
           
            <button
                onClick={enregistrer}
                className="btn-success px-4 py-2"
                >
                Enregistrer
            </button>           

            <button    
                onClick={onClose}            
                className="btn-annuler px-4 py-2"
            >
                Annuler
            </button>

        </div>
        </>
    );
}

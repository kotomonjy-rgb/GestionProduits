import { useEffect, useState } from "react";
import type { CategorieType } from "./type";
import { apiGet, apiPost, apiPut } from "../services/api";
interface Props {
    id:number;    
    onClose: () => void;
    onSave: () => void;
}
export default function CategorieModal({id, onClose, onSave}:Props) { 
   
    const [libelle, setLibelle] = useState("");
    const [description, setDescription] = useState("");   
    const [actif, setActif] = useState(true);

    const [erreur, setErreur] = useState("");
   
    const chargerCategorie = async () => {

            if (id <= 0) {
                // Mode ajout
                setLibelle("");
                setDescription("");
                setActif(true);
                setErreur("");
                return;
            }

            try {
                setErreur("");

                const categorie = await apiGet<CategorieType>(`Categories/${id}`);               

                setLibelle(categorie.libelle ?? "");
                setDescription(categorie.description ?? "");
                setActif(categorie.actif ?? false);

            } catch (error) {
                console.error(error);
                setErreur("Erreur lors du chargement de la catégorie.");
            }
        };

    useEffect(() => {        

        chargerCategorie();

    }, [id]);

    const enregistrer = async () => {

        if (!libelle.trim()) {
            setErreur("Le libellé est obligatoire.");
            return;
        }

        const donnees = {
            libelle: libelle.trim(),
            description: description.trim(),
            actif: actif
        };

        try {
            // setLoading(true);
            setErreur("");

            if (id > 0) {
                // Modification
                await apiPut(`Categories/${id}`, donnees);
            } else {
                // Ajout
                await apiPost("Categories", donnees);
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
        <div className="p-6 space-y-4"> 

            {erreur && (
                    <p className="text-red-500">{erreur}</p>
                )}

            <div>
                <label className="form-label">
                Libellé
                </label>

                <input
                type="text"
                value={libelle}
                onChange={e => setLibelle(e.target.value)}
                placeholder="Saisir le nom..."
                className="form-text"
                />
            </div>

            <div>
                <label className="form-label">
                description
                </label>

                <textarea
                rows={3}
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Description..."
                className="form-textarea"
                />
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

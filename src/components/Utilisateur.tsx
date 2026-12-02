import type { UtilisateurType } from "./type";

interface UtilisateurProps {
  utilisateur: UtilisateurType;  
}

export default function Produit({utilisateur}:UtilisateurProps){
    return(
       <tr>
        <td>{utilisateur.matricule}</td>
        <td>{utilisateur.nom} {utilisateur.prénom}</td>
        <td>{utilisateur.fonction}</td>
    </tr> 
    )    

}
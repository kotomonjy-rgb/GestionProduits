
export interface Badge {
    Code_badge: string;
    Code_organisme: string;   
    Nom: string;
    "Prénom": string;
    Fonction: string;
    Lieu: string;
    Etat: number;
    Nom_organisme: string; 
    Date_validite: string | null;
    Image_url: string | null;
    TypeDemande : number;
    ZoneSur: string; 
    ZoneFonct: string; 
    Terminale: string; 
}

export interface Item {
    Code: string;
    Nom: string;
}



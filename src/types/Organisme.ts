
export interface Organisme {
    Code: string;
    Nom: string;
    Type: string;
    EMail: string;
    Payant: number;

    CST_Nom: string;
    CST_Téléphone: string;
    CST_EMail: string;

    CSS_Nom: string;
    CSS_Téléphone: string;
    CSS_EMail: string;

    Actif: number;
}

export interface TypeOrganisme {
    Code_type: string;
    Nom_type: string;
}
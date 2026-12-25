export interface BadgeUpdateDto {
    Code_organisme: string;
    Code_badge: string;
    Nom: string;
    Prénom: string;
    Fonction: string;
    Lieu: string;

    Zone_1: boolean;
    Zone_2: boolean;
    Zone_3: boolean;
    Zone_4: boolean;
    Zone_5: boolean;
    Zone_6: boolean;
    Zone_7: boolean;
    Zone_8: boolean;
    Zone_9: boolean;
    Zone_10: boolean;
    Zone_11: boolean;

    TerminaleA: boolean;
    TerminaleC: boolean;
    TerminaleG: boolean;

    Image_url:string;

    Etat: number;
    TypeDemande: number;
    Nom_organisme?: string;
}
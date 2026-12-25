export interface BadgeDetailsDto {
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

    Etat: number;
    TypeDemande: number;

    Date_creation: string;
    Date_modif: string | null;

    Date_Demande: string;
    Date_validite: string | null;

    Date_impression: string | null;
    Date_livraison: string | null;
    Date_Restitution: string | null;

    Image_url: string | null;

    NT_Code: number | null;
    NT_Num: number | null;

    Nom_organisme: string | null;
    ZoneSur: string; 
    ZoneFonct: string; 
    Terminale: string; 
}
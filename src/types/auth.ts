
export interface LoginResponse {
    token: string;
    expiration: string;

    matricule: string;
    nom: string;
    prénom: string;
    fonction: string;
    imageurl: string;
    direction: string;
    departement: string;
    service: string;
}

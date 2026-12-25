export interface ValiderDto {
    Code_badge: string;
    Nom: string;
    Etat: number;
    EtatEnd: number;
    Action: string;    
    Motif? : string;
}
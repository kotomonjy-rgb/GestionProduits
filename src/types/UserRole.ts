export interface UserRoleDto {
    Matricule: string;
    Nom: string | null;
    Fonction: string | null;
    Direction: string | null;
    Departement: string | null;
    Role: string;
}

export interface RoleDto {
    Code: string;
    Nom: string;
}
export type FruitType = {
  id: number;
  nom: string;
  catégorie: string;
};

export type CategorieType = {
    idCategorie: number;
    libelle: string;
    description: string;
    actif: boolean;
};

export interface CategorieForm {
  libelle: string;
  description: string;
  actif: boolean;
}

export type ProduitType = {
  idProduit: number;
  reference: string;
  nom: string;
  description: string;
  prix: number;
  stock: number;
  idCategorie: number;
  libelleCategorie: string;
  actif: boolean;
};

export type UtilisateurType = {
    matricule: string;
    nom: string;
    prénom: string;
    fonction: string;
    imageurl: string;
    direction: string;
    departement: string;
    service: string
};

export type ItemType = {
    id: number;
    nom: string;    
};

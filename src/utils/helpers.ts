
/**
 * Convertir une chaîne séparée par des virgules en string[]
 */
export const convertirEnTableau = (valeur: string | null | undefined): string[] => {
    return valeur
        ? valeur.split(",").map(code => code.trim()).filter(Boolean)
        : [];
};

/**
 * Convertir un tableau de chaînes en chaîne séparée par des virgules
 */
export const convertirEnChaine = (valeurs: string[]): string => {
    return valeurs.join(", ");
};

/**
 * Vérifier si une valeur est vide ou nulle
 */
export const estVide = (valeur: string | null | undefined): boolean => {
    return !valeur || valeur.trim() === "";
};

/**
 * Formater une date au format JJ/MM/AAAA
 */
export const formaterDate = (date: string | Date | null | undefined): string => {
    if (!date) return "";

    const d = new Date(date);

    if (isNaN(d.getTime())) return "";

    return d.toLocaleDateString("fr-FR");
};

/**
 * Formater un nombre avec séparateur de milliers
 */
export const formaterNombre = (valeur: number): string => {
    return valeur.toLocaleString("fr-FR");
};

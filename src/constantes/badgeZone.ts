
/* ZONES DE SÛRETÉ */

export const zonesSurete = [
    { code: "Zone_1", label: "Zone A", color: "blue" },
    { code: "Zone_2", label: "Zone B", color: "green" },
    { code: "Zone_3", label: "Zone P", color: "amber" },
    { code: "Zone_4", label: "Zone F", color: "red" },
    { code: "Zone_5", label: "Zone E", color: "purple" },
    { code: "Zone_11", label: "Zone LB", color: "indigo" }
] as const;
  
/* ZONES FONCTIONNELLES */

export const zonesFonctionnelles = [
    { code: "Zone_6", label: "NAV", color: "cyan" },
    { code: "Zone_7", label: "MAN", color: "teal" },
    { code: "Zone_8", label: "ENE", color: "orange" },
    { code: "Zone_9", label: "TRM", color: "pink" },
    { code: "Zone_10", label: "SHP", color: "lime" }
] as const;

/* TERMINAUX */
  
export const terminales = [
    { code: "TerminaleA", label: "Terminal A et B", color: "blue" },
    { code: "TerminaleC", label: "Terminal C", color: "green" },
    { code: "TerminaleG", label: "Aviation Générale", color: "purple" }
] as const;


/* TYPES */

// Clés des zones
export type ZoneKey =
    | typeof zonesSurete[number]["code"]
    | typeof zonesFonctionnelles[number]["code"];

// Clés des terminaux
export type TerminaleKey = typeof terminales[number]["code"];

// Configuration commune des autorisations
export type AutorisationConfig =
    | typeof zonesSurete[number]
    | typeof zonesFonctionnelles[number]
    | typeof terminales[number];

/* COULEURS */

export const zoneColors: Record<string, string> = {
    blue: "border-blue-200 bg-blue-50 text-blue-700",
    green: "border-green-200 bg-green-50 text-green-700",
    amber: "border-amber-200 bg-amber-50 text-amber-700",
    red: "border-red-200 bg-red-50 text-red-700",
    purple: "border-purple-200 bg-purple-50 text-purple-700",
    indigo: "border-indigo-200 bg-indigo-50 text-indigo-700",
    cyan: "border-cyan-200 bg-cyan-50 text-cyan-700",
    teal: "border-teal-200 bg-teal-50 text-teal-700",
    orange: "border-orange-200 bg-orange-50 text-orange-700",
    pink: "border-pink-200 bg-pink-50 text-pink-700",
    lime: "border-lime-200 bg-lime-50 text-lime-700"
};

// Même palette pour les zones et les terminaux
export const terminaleColors = zoneColors;

/* =========================================
   LIEUX
========================================= */

export const zoneLieus = [
    { code: "ANM", label: "ANTALAHA", color: "cyan" },
    { code: "DIE", label: "ANTSIRANANA", color: "blue" },
    { code: "FTU", label: "TOLAGNARO", color: "orange" },
    { code: "MJN", label: "MAHAJANGA", color: "green" },
    { code: "MNJ", label: "MANANJARY", color: "teal" },
    { code: "MOQ", label: "MORONDAVA", color: "amber" },
    { code: "MXT", label: "MAINTIRANO", color: "purple" },    
    { code: "NOS", label: "NOSY BE", color: "pink" },
    { code: "SMS", label: "SAINTE-MARIE", color: "lime" },
    { code: "SVB", label: "SAMBAVA", color: "red" },
    { code: "TLE", label: "TOLIARA", color: "cyan" },
    { code: "TMM", label: "TOAMASINA", color: "blue" },
    { code: "TNR", label: "IVATO", color: "green" },
    { code: "WFI", label: "FIANARANTSOA", color: "orange" },
    { code: "NAT", label: "NATIONAL", color: "indigo" },
] as const;

export type LieuKey = typeof zoneLieus[number]["code"];

export type LieuConfig = typeof zoneLieus[number];

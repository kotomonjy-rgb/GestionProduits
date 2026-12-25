export function logout() {
    // Supprimer les informations de connexion
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");

    // Supprimer également les éventuelles données d'authentification
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    // Redirection vers la page de connexion
    window.location.replace(`${import.meta.env.BASE_URL}login`);
}
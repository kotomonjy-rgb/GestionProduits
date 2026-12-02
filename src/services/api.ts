
const API_URL = "https://localhost/GestionProduitsAPI/api";

// Gestion des réponses HTTP
async function traiterReponse<T>(response: Response): Promise<T> {

    if (!response.ok) {

        let message = `Erreur HTTP : ${response.status}`;

        try {
            const erreur = await response.json();
            message = erreur.message || message;
        } catch {
            // Réponse sans JSON
        }

        throw new Error(message);
    }

    // Gestion des réponses sans contenu (204)
    if (response.status === 204) {
        return undefined as T;
    }

    return response.json();
}

// GET
export async function apiGet<T>(endpoint: string): Promise<T> {

    const token = sessionStorage.getItem("token");

    const response = await fetch(`${API_URL}/${endpoint}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            ...(token && {
                Authorization: `Bearer ${token}`
            })
        }
    });

    return traiterReponse<T>(response);
}

// POST
export async function apiPost<T>(
    endpoint: string,
    data: unknown
): Promise<T> {

    const token = sessionStorage.getItem("token");

    const response = await fetch(`${API_URL}/${endpoint}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            ...(token && {
                Authorization: `Bearer ${token}`
            })
        },
        body: JSON.stringify(data)
    });

    return traiterReponse<T>(response);
}

// PUT
export async function apiPut<T>(
    endpoint: string,
    data: unknown
): Promise<T> {

    const token = sessionStorage.getItem("token");

    const response = await fetch(`${API_URL}/${endpoint}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            ...(token && {
                Authorization: `Bearer ${token}`
            })
        },
        body: JSON.stringify(data)
    });

    return traiterReponse<T>(response);
}

// DELETE
export async function apiDelete<T>(
    endpoint: string
): Promise<T> {

    const token = sessionStorage.getItem("token");

    const response = await fetch(`${API_URL}/${endpoint}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            ...(token && {
                Authorization: `Bearer ${token}`
            })
        }
    });

    return traiterReponse<T>(response);
}
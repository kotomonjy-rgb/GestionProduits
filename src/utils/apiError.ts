import axios from "axios";

export function getApiError(error: unknown): string {
    if (axios.isAxiosError(error)) {
        const data = error.response?.data;

        if (data?.Message) {
            const errors = data.Errors?.length
                ? `\n${data.Errors.join("\n")}`
                : "";

            return `${data.Message}${errors}`;
        }

        return error.message || "Erreur de communication avec le serveur.";
    }

    if (error instanceof Error) {
        return error.message;
    }

    return "Une erreur inattendue est survenue.";
}
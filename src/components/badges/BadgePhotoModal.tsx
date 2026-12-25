
import { useEffect, useState } from "react";
import { X, Upload, Loader2, ImagePlus, Trash2 } from "lucide-react";

import api from "../../services/tcaService";
import type { Badge } from "../../types/Badge";
import BadgeImage from "./BadgeImage";
import { getApiError } from "../../utils/apiError";

interface Props {
    badge: Badge;
    onClose: () => void;
    onSuccess: () => void;
}

export default function BadgePhotoModal({
    badge,
    onClose,
    onSuccess
}: Props) {

    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Aperçu de la nouvelle photo
    useEffect(() => {
        if (!file) {
            setPreview(null);
            return;
        }

        const url = URL.createObjectURL(file);
        setPreview(url);

        return () => URL.revokeObjectURL(url);

    }, [file]);

    // Sélection de la photo
    const handleFileChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {

        const selectedFile = e.target.files?.[0];

        if (!selectedFile) return;

        setError("");

        const allowedTypes = [
            "image/jpeg"
        ];

        if (!allowedTypes.includes(selectedFile.type)) {
            setError("Format accepté : JPG, JPEG.");
            e.target.value = "";
            return;
        }

        if (selectedFile.size > 5 * 1024 * 1024) {
            setError("La taille maximale autorisée est de 5 Mo.");
            e.target.value = "";
            return;
        }

        setFile(selectedFile);
    };

    // Enregistrement
    const handleUpload = async () => {

        if (!file) {
            setError("Veuillez sélectionner une photo.");
            return;
        }

        try {

            setLoading(true);
            setError("");

            const formData = new FormData();

            formData.append("Code_badge", badge.Code_badge);
            formData.append("File", file);

            const response = await api.post(
                "/Badge/UploadPhoto",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        "Accept": "application/json"
                    }
                }
            );

            if (!response.data.Success) {
                throw new Error(
                    response.data.Message || "Erreur lors de l'enregistrement."
                );
            }

            onSuccess();

        } catch (err: unknown) {

            setError(getApiError(error));

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">

            <div className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-xl">

                {/* Header */}
                <div className="flex shrink-0 items-center justify-between border-b px-6 py-4">

                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            Modifier la photo
                        </h2>

                        <p className="text-sm text-slate-500">
                            Badge : {badge.Code_badge}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="rounded-lg p-2 hover:bg-slate-100 disabled:opacity-50"
                    >
                        <X size={22} />
                    </button>

                </div>

                {/* Contenu */}
                <div className="flex-1 overflow-y-auto p-6">

                    <div className="flex flex-col items-center gap-4">

                        {/* Aperçu */}
                        <div className="flex h-52 w-44 items-center justify-center overflow-hidden rounded-xl border bg-slate-50">

                            {preview ? (
                                <img
                                    src={preview}
                                    alt="Nouvelle photo"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <BadgeImage
                                    imageUrl={badge.Image_url}
                                    nom={`${badge.Nom} ${badge.Prénom}`}
                                    size={176}
                                    rounded="none"
                                />
                            )}

                        </div>

                        <div className="text-center">
                            <p className="font-semibold text-slate-800">
                                {badge.Nom} {badge.Prénom}
                            </p>

                            <p className="text-sm text-slate-500">
                                {badge.Fonction}
                            </p>
                        </div>

                        {/* Sélection */}
                        <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 px-4 py-5 text-sm font-medium text-blue-600 transition hover:border-blue-400 hover:bg-blue-50">

                            <ImagePlus size={22} />

                            {file
                                ? "Choisir une autre photo"
                                : "Sélectionner une photo"}

                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleFileChange}
                                disabled={loading}
                                className="hidden"
                            />

                        </label>

                        {file && (
                            <div className="flex w-full items-center justify-between rounded-lg bg-slate-50 px-3 py-2">

                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-slate-700">
                                        {file.name}
                                    </p>

                                    <p className="text-xs text-slate-500">
                                        {(file.size / 1024).toFixed(0)} Ko
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setFile(null)}
                                    disabled={loading}
                                    className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                                    title="Annuler la sélection"
                                >
                                    <Trash2 size={18} />
                                </button>

                            </div>
                        )}

                        {/* <p className="text-xs text-slate-400">
                            Formats JPG, JPEG — 5 Mo maximum.
                        </p> */}

                        {error && (
                            <div className="w-full rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                    </div>

                </div>

                {/* Footer */}
                <div className="flex shrink-0 justify-end gap-3 border-t px-6 py-4">

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="rounded-lg border px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                    >
                        Annuler
                    </button>

                    <button
                        type="button"
                        onClick={handleUpload}
                        disabled={!file || loading}
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? (
                            <>
                                <Loader2 size={17} className="animate-spin" />
                                Enregistrement...
                            </>
                        ) : (
                            <>
                                <Upload size={17} />
                                Enregistrer
                            </>
                        )}
                    </button>

                </div>

            </div>
        </div>
    );
}

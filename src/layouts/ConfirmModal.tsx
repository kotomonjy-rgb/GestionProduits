
import { AlertTriangle, X } from "lucide-react";

interface ConfirmModalProps {
    isOpen: boolean;
    title?: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function ConfirmModal({
    isOpen,
    title = "Confirmation",
    message,
    confirmText = "Confirmer",
    cancelText = "Annuler",
    onConfirm,
    onCancel
}: ConfirmModalProps) {

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center
                       justify-center bg-black/50 p-4"
            onClick={onCancel}
        >
            <div
                className="w-full max-w-md rounded-xl bg-white
                           shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* En-tête */}
                <div className="flex items-center justify-between
                                border-b border-slate-200 p-5">

                    <div className="flex items-center gap-3">
                        <div className="rounded-full bg-amber-100 p-2
                                        text-amber-600">
                            <AlertTriangle size={22} />
                        </div>

                        <h2 className="text-lg font-semibold text-slate-800">
                            {title}
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-lg p-2 text-slate-400
                                   hover:bg-slate-100 hover:text-slate-700"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Message */}
                <div className="p-5">
                    <p className="text-sm leading-relaxed text-slate-600">
                        {message}
                    </p>
                </div>

                {/* Boutons */}
                <div className="flex justify-end gap-3
                                border-t border-slate-200 p-5">

                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-lg border border-slate-300
                                   px-4 py-2 text-sm font-medium
                                   text-slate-700 hover:bg-slate-50"
                    >
                        {cancelText}
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        className="rounded-lg bg-red-600 px-4 py-2
                                   text-sm font-medium text-white
                                   hover:bg-red-700"
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}


interface Props {
    titre?: string;
    message: string;
    onConfirm: () => void;
    onClose: () => void;
}

export default function ConfirmModal({
    titre = "Confirmation",
    message,
    onConfirm,
    onClose
}: Props) {

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

            <div className="bg-white w-full max-w-md rounded-xl shadow-2xl mx-4">

                {/* En-tête */}
                <div className="flex items-center gap-3 px-6 py-4 border-b">

                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-red-100">
                        <span className="text-red-600 text-xl">!</span>
                    </div>

                    <h2 className="text-lg font-semibold text-gray-800">
                        {titre}
                    </h2>

                </div>

                {/* Corps */}
                <div className="px-6 py-6">
                    <p className="text-gray-600">
                        {message}
                    </p>
                </div>

                {/* Pied */}
                <div className="flex justify-end gap-3 px-6 py-4 bg-gray-50 border-t rounded-b-xl">

                    <button
                        type="button"
                        onClick={onClose}
                        className="btn-annuler px-4 py-2"
                    >
                        Annuler
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        className="btn-danger px-4 py-2"
                    >
                        Confirmer
                    </button>

                </div>

            </div>
        </div>
    );
}

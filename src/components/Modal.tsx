
import type { ReactNode } from "react";

interface ModalProps {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export default function Modal({
  isOpen,
  title,
  onClose,
  children
}: ModalProps) {

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

      <div className="w-full max-w-2xl max-h-[90vh] bg-white rounded-xl shadow-xl flex flex-col">

        {/* En-tête */}
        <div className="flex items-center justify-between border-b p-4">

          <h2 className="text-lg font-semibold">
            {title}
          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-600 text-xl"
          >
            &times;
          </button>

        </div>

        {/* Contenu */}
        <div className="p-5">
          {children}
        </div>

        {/* Pied */}
        <div className="flex justify-end border-t p-4 gap-2">

          <button
            onClick={onClose}
            className="text-base px-4 py-2 bg-blue-600 text-white rounded"
          >
            Enregistrer
          </button>

          <button
            onClick={onClose}
            className="btn-cancel"
          >
            Fermer
          </button>

        </div>

      </div>

    </div>
  );
}

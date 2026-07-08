import { X } from "lucide-react";

const Modal = ({ open, onClose, title, children, wide }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-black/20 z-40 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className={`bg-white rounded-xl shadow-lg w-full ${wide ? "max-w-md" : "max-w-sm"} max-h-[90vh] overflow-y-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="font-semibold text-gray-800">{title}</div>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Modal;

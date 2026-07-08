import { CheckCircle, XCircle, X } from "lucide-react";
import { useEffect } from "react";

const icons = {
  success: CheckCircle,
  error: XCircle,
};

const styles = {
  success: "bg-emerald-50 border-emerald-200 text-emerald-700",
  error: "bg-red-50 border-red-200 text-red-700",
};

function Toast({ message, type = "success", onClose }) {
  const Icon = icons[type];

  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg text-sm font-medium ${styles[type]}`}
    >
      <Icon size={18} />
      {message}
      <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100">
        <X size={16} />
      </button>
    </div>
  );
}

export default Toast;

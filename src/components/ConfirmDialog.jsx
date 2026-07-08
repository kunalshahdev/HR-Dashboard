import Modal from "./Modal";

const ConfirmDialog = ({ open, onClose, onConfirm, title, message }) => {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <div className="px-5 py-4">
        <p className="text-sm text-gray-600">{message}</p>
      </div>
      <div className="px-5 py-3 border-t border-gray-100 flex justify-end gap-3">
        <button
          onClick={onClose}
          className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
        >
          Delete
        </button>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;

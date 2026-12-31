const ConfirmationModal = ({ isOpen, title, message, onCancel, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl p-5 sm:p-6 w-full max-w-md">
        <h2 className="text-lg sm:text-xl font-bold mb-2.5 sm:mb-3">{title}</h2>

        <p className="text-sm sm:text-base text-gray-600 mb-6">{message}</p>

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-2.5 sm:gap-3">
          <button
            onClick={onCancel}
            className="w-full sm:w-auto px-4 py-2 rounded-xl border border-gray-300 hover:bg-gray-100 text-sm font-semibold transition cursor-pointer"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700 text-sm font-semibold transition cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;

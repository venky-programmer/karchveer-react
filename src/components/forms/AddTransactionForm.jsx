import { useEffect, useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { AppContext } from "../../context/AppContext";
import { showSuccessToast, showErrorToast } from "../../utils/toast";
import { FiDollarSign, FiCalendar, FiTag, FiFileText, FiPaperclip, FiX } from "react-icons/fi";

const AddTransactionForm = ({ editingTransaction, setEditingTransaction }) => {
  const { state, addTransaction, updateTransaction } = useContext(AppContext);
  const [receiptFile, setReceiptFile] = useState(null);
  const [receiptPreview, setReceiptPreview] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: "",
      amount: "",
      category: "",
      type: "expense",
      date: new Date().toISOString().split("T")[0],
      notes: "",
    },
  });

  useEffect(() => {
    if (editingTransaction) {
      reset({
        title: editingTransaction.title || "",
        amount: editingTransaction.amount || "",
        category: editingTransaction.category || "",
        type: editingTransaction.type || "expense",
        date: editingTransaction.date || new Date().toISOString().split("T")[0],
        notes: editingTransaction.notes || "",
      });
      setReceiptPreview(editingTransaction.receipt || "");
      setReceiptFile(null);
    } else {
      reset({
        title: "",
        amount: "",
        category: "",
        type: "expense",
        date: new Date().toISOString().split("T")[0],
        notes: "",
      });
      setReceiptPreview("");
      setReceiptFile(null);
    }
  }, [editingTransaction, reset]);

  const handleReceiptChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setReceiptFile(file);
      setReceiptPreview(URL.createObjectURL(file));
    }
  };

  const removeReceipt = () => {
    setReceiptFile(null);
    setReceiptPreview("");
  };

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title.trim());
      formData.append("amount", Number(data.amount));
      formData.append("category", data.category);
      formData.append("type", data.type);
      formData.append("date", data.date);
      if (data.notes) formData.append("notes", data.notes.trim());

      if (receiptFile) {
        formData.append("receiptFile", receiptFile);
      } else if (!receiptPreview && editingTransaction?.receipt) {
        formData.append("receipt", "");
      }

      const txId = editingTransaction?.id || editingTransaction?._id;

      if (editingTransaction) {
        await updateTransaction(txId, formData);
        showSuccessToast("Transaction updated successfully!", "✏️");
        setEditingTransaction(null);
      } else {
        await addTransaction(formData);
        showSuccessToast("Transaction recorded successfully!", "💰");
      }

      reset({
        title: "",
        amount: "",
        category: "",
        type: "expense",
        date: new Date().toISOString().split("T")[0],
        notes: "",
      });
      setReceiptFile(null);
      setReceiptPreview("");
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to save transaction"
      );
    }
  };

  return (
    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h3 className="text-lg font-bold text-gray-800">
          {editingTransaction ? "Edit Transaction" : "Record New Transaction"}
        </h3>
        {editingTransaction && (
          <button
            type="button"
            onClick={() => setEditingTransaction(null)}
            className="text-xs font-semibold text-gray-400 hover:text-gray-600 px-2 py-1 bg-slate-100 rounded-lg transition"
          >
            Cancel Edit
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Row 1: Title & Amount */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">
              Title / Description *
            </label>
            <input
              {...register("title", {
                required: "Title is required",
                setValueAs: (v) => v.trim(),
              })}
              placeholder="e.g. Organic Groceries, Uber to Office"
              className="w-full border border-gray-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm font-medium text-gray-800 bg-slate-50 focus:bg-white"
            />
            {errors.title && (
              <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">
              Amount ({state.currency || "INR"}) *
            </label>
            <input
              type="number"
              step="any"
              {...register("amount", {
                required: "Amount is required",
                min: { value: 1, message: "Amount must be at least 1" },
              })}
              placeholder="e.g. 1500"
              className="w-full border border-gray-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm font-semibold text-gray-800 bg-slate-50 focus:bg-white"
            />
            {errors.amount && (
              <p className="text-red-500 text-xs mt-1">{errors.amount.message}</p>
            )}
          </div>
        </div>

        {/* Row 2: Type, Category, Date */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">
              Type *
            </label>
            <select
              {...register("type", { required: "Type is required" })}
              className="w-full border border-gray-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm font-medium text-gray-800 bg-slate-50 focus:bg-white cursor-pointer"
            >
              <option value="expense">Expense (-)</option>
              <option value="income">Income (+)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">
              Category *
            </label>
            <select
              {...register("category", { required: "Category is required" })}
              className="w-full border border-gray-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm font-medium text-gray-800 bg-slate-50 focus:bg-white cursor-pointer"
            >
              <option value="" disabled>
                Select Category
              </option>
              {state.categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="text-red-500 text-xs mt-1">{errors.category.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">
              Date *
            </label>
            <input
              type="date"
              {...register("date", { required: "Date is required" })}
              className="w-full border border-gray-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm font-medium text-gray-800 bg-slate-50 focus:bg-white cursor-pointer"
            />
            {errors.date && (
              <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>
            )}
          </div>
        </div>

        {/* Row 3: Notes & Receipt Upload */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">
              Notes (Optional)
            </label>
            <input
              {...register("notes")}
              placeholder="e.g. Paid via UPI, bill split with friend"
              className="w-full border border-gray-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm text-gray-800 bg-slate-50 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">
              Receipt / Bill Image (Cloudinary)
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl text-xs font-semibold text-gray-700 cursor-pointer transition">
                <FiPaperclip />
                <span>{receiptFile ? "Change Receipt" : "Attach Receipt"}</span>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={handleReceiptChange}
                  className="hidden"
                />
              </label>

              {receiptPreview && (
                <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-xl text-xs font-medium border border-blue-200 max-w-full">
                  <span className="truncate max-w-[140px]">
                    {receiptFile?.name || "Receipt Attached"}
                  </span>
                  <button
                    type="button"
                    onClick={removeReceipt}
                    className="text-blue-500 hover:text-red-500 shrink-0"
                  >
                    <FiX size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm shadow-md shadow-blue-500/25 transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <span>{editingTransaction ? "Update Transaction" : "Save Transaction"}</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTransactionForm;

import { useState, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import API, { authAPI } from "../services/api";
import { showSuccessToast, showErrorToast } from "../utils/toast";
import ConfirmationModal from "../components/common/ConfirmationModal";
import {
  FiUser,
  FiDatabase,
  FiRefreshCw,
  FiTrash2,
  FiCheckCircle,
  FiAlertCircle,
  FiExternalLink,
  FiDollarSign,
  FiSave,
} from "react-icons/fi";

const Settings = () => {
  const { state, seedDummyData, fetchAppData, dispatch } = useContext(AppContext);
  const { user, updateUser } = useAuth();

  const [currency, setCurrency] = useState(user?.currency || state.currency || "INR");
  const [seeding, setSeeding] = useState(false);
  const [apiStatus, setApiStatus] = useState("checking");
  const [showResetModal, setShowResetModal] = useState(false);
  const [showClearModal, setShowClearModal] = useState(false);

  // Check backend health
  useEffect(() => {
    API.get("/health")
      .then((res) => {
        if (res.data?.status === "ok") setApiStatus("connected");
        else setApiStatus("error");
      })
      .catch(() => setApiStatus("disconnected"));
  }, []);

  const handleCurrencySave = async () => {
    try {
      const res = await authAPI.updateProfile({ currency });
      if (res.data.success) {
        updateUser({ currency });
        showSuccessToast(`Currency updated to ${currency}!`, "💰");
      }
    } catch (err) {
      showErrorToast("Failed to save currency preference");
    }
  };

  const handleSeedDummyData = async () => {
    try {
      setSeeding(true);
      const res = await seedDummyData(true);
      showSuccessToast(
        res.message || "Loaded 50 dummy expenses, budgets, and goals!",
        "🚀"
      );
      setShowResetModal(false);
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to seed dummy data"
      );
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Settings & System</h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Manage system configurations, data seeds, API status, and account settings.
        </p>
      </div>

      {/* Backend & Cloud Connectivity Status */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-3 h-3 rounded-full ${
              apiStatus === "connected"
                ? "bg-emerald-500 animate-pulse"
                : apiStatus === "checking"
                ? "bg-amber-500"
                : "bg-rose-500"
            }`}
          />
          <div>
            <h3 className="font-bold text-gray-800 text-sm">
              Backend REST API & MongoDB
            </h3>
            <p className="text-xs text-gray-500">
              {apiStatus === "connected" && "Connected (Node.js + Express + MongoDB)"}
              {apiStatus === "checking" && "Connecting to server..."}
              {apiStatus === "disconnected" && "Server offline. Run: npm run server"}
            </p>
          </div>
        </div>

        <Link
          to="/profile"
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs transition"
        >
          <FiUser />
          <span>Edit My Profile</span>
          <FiExternalLink size={12} />
        </Link>
      </div>

      {/* Currency Preference */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm border border-gray-100 space-y-4">
        <h3 className="font-bold text-gray-800 text-base flex items-center gap-2">
          <FiDollarSign className="text-blue-600" />
          <span>Currency & Display Settings</span>
        </h3>
        <p className="text-xs text-gray-500">
          Select the default currency symbol and formatting for your reports, budgets, and transactions.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full sm:w-64 border border-gray-200 p-2.5 rounded-xl text-sm font-semibold text-gray-800 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
          >
            <option value="INR">INR (₹) - Indian Rupee</option>
            <option value="USD">USD ($) - US Dollar</option>
            <option value="EUR">EUR (€) - Euro</option>
            <option value="GBP">GBP (£) - British Pound</option>
          </select>

          <button
            onClick={handleCurrencySave}
            className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <FiSave />
            <span>Save Currency</span>
          </button>
        </div>
      </div>

      {/* Testing Data Management (50 Dummy Expenses + Budgets + Goals) */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm border border-gray-100 space-y-6">
        <div>
          <h3 className="font-bold text-gray-800 text-base flex items-center gap-2">
            <FiDatabase className="text-indigo-600" />
            <span>Test Data & Demo Generator</span>
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            Instantly seed 50 realistic dummy expenses across all categories, monthly category budgets, and financial goals with history directly to your MongoDB database.
          </p>
        </div>

        {/* Current Database Counts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <p className="text-xs font-semibold text-gray-400 uppercase">
              Current Transactions
            </p>
            <p className="text-2xl font-black text-gray-800 mt-1">
              {state.transactions.length}
            </p>
            <p className="text-[11px] text-gray-400 mt-0.5">
              {state.transactions.filter((t) => t.type === "expense").length} Expenses •{" "}
              {state.transactions.filter((t) => t.type === "income").length} Incomes
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <p className="text-xs font-semibold text-gray-400 uppercase">
              Configured Budgets
            </p>
            <p className="text-2xl font-black text-gray-800 mt-1">
              {state.budgets.length}
            </p>
            <p className="text-[11px] text-gray-400 mt-0.5">Monthly Category Limits</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <p className="text-xs font-semibold text-gray-400 uppercase">
              Financial Goals
            </p>
            <p className="text-2xl font-black text-gray-800 mt-1">
              {state.goals.length}
            </p>
            <p className="text-[11px] text-gray-400 mt-0.5">With Deposit History</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            disabled={seeding}
            onClick={() => setShowResetModal(true)}
            className="flex-1 py-3 px-4 sm:px-5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl text-xs sm:text-sm shadow-md shadow-blue-500/25 transition-all flex items-center justify-center gap-2 text-center leading-snug cursor-pointer disabled:opacity-50"
          >
            {seeding ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <FiRefreshCw className="shrink-0" />
                <span>⚡ Load / Reset 50 Dummy Expenses, Budgets & Goals</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={showResetModal}
        title="Load 50 Dummy Expenses & Sample Data?"
        message="This will populate 50 realistic expense transactions across Food, Transport, Shopping, Bills, Healthcare, Entertainment, and Other, plus matching budgets and goals in your MongoDB account. Proceed?"
        onCancel={() => setShowResetModal(false)}
        onConfirm={handleSeedDummyData}
      />
    </div>
  );
};

export default Settings;

import { useState } from "react";
import { Link } from "react-router-dom";
import { authAPI } from "../services/api";
import { showSuccessToast, showErrorToast } from "../utils/toast";
import { FiMail, FiArrowLeft, FiSend, FiCheckCircle } from "react-icons/fi";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [testResetUrl, setTestResetUrl] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      showErrorToast("Please enter your registered email");
      return;
    }

    try {
      setLoading(true);
      const res = await authAPI.forgotPassword(email);
      setSubmitted(true);
      if (res.data.testResetUrl) {
        setTestResetUrl(res.data.testResetUrl);
      }
      showSuccessToast(res.data.message || "Password reset link sent!");
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to send reset link"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 sm:p-8 border border-slate-100">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-blue-600 transition-colors mb-6"
        >
          <FiArrowLeft />
          <span>Back to Sign In</span>
        </Link>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl mb-3 text-xl">
            🔑
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Forgot Password?</h2>
          <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">
            Enter your email and we'll send you a secure link to reset your account password.
          </p>
        </div>

        {submitted ? (
          <div className="space-y-4">
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-emerald-800 text-sm flex items-start gap-3">
              <FiCheckCircle className="w-5 h-5 flex-shrink-0 text-emerald-600 mt-0.5" />
              <div>
                <p className="font-bold">Reset Instructions Sent!</p>
                <p className="text-xs text-emerald-700 mt-0.5">
                  If an account exists for <strong>{email}</strong>, you will receive an email shortly.
                </p>
              </div>
            </div>

            {testResetUrl && (
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs space-y-2">
                <p className="font-bold text-gray-700 uppercase tracking-wider text-[11px]">
                  🧪 Instant Testing Link:
                </p>
                <p className="text-gray-500 text-[11px]">
                  (Because email credentials might not be configured, use this direct link to test password reset immediately):
                </p>
                <a
                  href={testResetUrl}
                  className="block text-blue-600 font-semibold underline break-all"
                >
                  {testResetUrl}
                </a>
              </div>
            )}

            <button
              onClick={() => {
                setSubmitted(false);
                setTestResetUrl(null);
              }}
              className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-gray-700 font-semibold rounded-xl text-xs transition cursor-pointer"
            >
              Try another email
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                Registered Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <FiMail />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm shadow-md shadow-blue-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <FiSend />
                  <span>Send Reset Link</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;


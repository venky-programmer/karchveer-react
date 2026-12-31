import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { showSuccessToast } from "../../utils/toast";
import { FiUser, FiLogOut, FiSettings, FiChevronDown, FiMenu } from "react-icons/fi";

const Navbar = ({ onMenuClick }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    showSuccessToast("Logged out successfully. See you soon! 👋");
    navigate("/login", { replace: true });
  };

  return (
    <header className="fixed top-0 left-0 right-0 lg:left-64 z-30 h-16 bg-white shadow-xs border-b border-gray-100 flex items-center justify-between gap-3 px-4 sm:px-6">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        {onMenuClick && (
          <button
            type="button"
            onClick={onMenuClick}
            className="lg:hidden p-2 -ml-1.5 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-slate-100 transition cursor-pointer shrink-0"
            aria-label="Open navigation menu"
          >
            <FiMenu size={20} />
          </button>
        )}

        <h1 className="font-brand text-2xl sm:text-3xl text-gray-900 tracking-wide truncate leading-none">
          Karch<span className="text-blue-600">veer</span>
        </h1>
        <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full border border-blue-200 shrink-0">
          Cloud v2.0
        </span>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        {isAuthenticated && user ? (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 sm:gap-2.5 p-1.5 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <img
                src={
                  user.avatar ||
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80"
                }
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover border border-gray-200 shrink-0"
              />
              <div className="hidden md:block text-left">
                <p className="text-xs font-bold text-gray-800 leading-none">
                  {user.name}
                </p>
                <p className="text-[10px] text-gray-400 leading-tight mt-0.5">
                  {user.email}
                </p>
              </div>
              <FiChevronDown className="text-gray-400 w-3.5 h-3.5" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-xl border border-gray-100 py-1.5 z-50 animate-in fade-in duration-150">
                <div className="px-4 py-2 border-b border-gray-100 md:hidden">
                  <p className="text-xs font-bold text-gray-800 truncate">{user.name}</p>
                  <p className="text-[10px] text-gray-400 truncate">{user.email}</p>
                </div>

                <Link
                  to="/profile"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-slate-50 transition"
                >
                  <FiUser className="text-gray-400" />
                  <span>User Profile</span>
                </Link>

                <Link
                  to="/settings"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-slate-50 transition"
                >
                  <FiSettings className="text-gray-400" />
                  <span>Settings</span>
                </Link>

                <div className="border-t border-gray-100 my-1"></div>

                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    handleLogout();
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition text-left cursor-pointer"
                >
                  <FiLogOut />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            to="/login"
            className="text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition"
          >
            Sign In
          </Link>
        )}
      </div>
    </header>
  );
};

export default Navbar;

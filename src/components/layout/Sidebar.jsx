import { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { showSuccessToast } from "../../utils/toast";
import {
  FiPieChart,
  FiRepeat,
  FiSliders,
  FiTarget,
  FiFileText,
  FiUser,
  FiSettings,
  FiLogOut,
  FiX,
} from "react-icons/fi";

const Sidebar = ({ isOpen = false, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Close drawer on Escape key and prevent background scrolling on mobile/tablet
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose?.();
      }
    };

    const previousOverflow = document.body.style.overflow;
    if (window.innerWidth < 1024) {
      document.body.style.overflow = "hidden";
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  const menus = [
    { name: "Dashboard", path: "/", icon: FiPieChart },
    { name: "Transactions", path: "/transactions", icon: FiRepeat },
    { name: "Budget Planner", path: "/budget", icon: FiSliders },
    { name: "Financial Goals", path: "/goals", icon: FiTarget },
    { name: "Reports & Export", path: "/reports", icon: FiFileText },
    { name: "User Profile", path: "/profile", icon: FiUser },
    { name: "Settings", path: "/settings", icon: FiSettings },
  ];

  const handleLogout = () => {
    onClose?.();
    logout();
    showSuccessToast("Signed out successfully!");
    navigate("/login", { replace: true });
  };

  return (
    <>
      {/* Mobile / Tablet Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Primary Navigation"
        className={`fixed inset-y-0 left-0 z-50 lg:z-30 w-64 h-dvh bg-slate-900 text-white p-5 flex flex-col justify-between border-r border-slate-800 transform transition-transform duration-300 ease-in-out overflow-y-auto lg:translate-x-0 ${
          isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-8 px-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-black text-lg shadow-md shadow-blue-500/30 shrink-0">
                ₹
              </div>
              <div className="min-w-0">
                <h2 className="font-brand text-xl tracking-wide leading-none truncate">
                  Karchveer
                </h2>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mt-1 truncate">
                  Personal Wealth
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer shrink-0"
              aria-label="Close navigation menu"
            >
              <FiX size={18} />
            </button>
          </div>

          <nav className="flex flex-col gap-1.5">
            {menus.map((menu) => {
              const Icon = menu.icon;
              return (
                <NavLink
                  key={menu.path}
                  to={menu.path}
                  end={menu.path === "/"}
                  onClick={() => onClose?.()}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                        : "text-slate-400 hover:text-white hover:bg-slate-800/80"
                    }`
                  }
                >
                  <Icon size={16} className="shrink-0" />
                  <span className="truncate">{menu.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* User card & sign out footer */}
        <div className="pt-6 mt-6 border-t border-slate-800/80">
          {user && (
            <div className="flex items-center gap-3 px-2 mb-3">
              <img
                src={
                  user.avatar ||
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80"
                }
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover border border-slate-700 shrink-0"
              />
              <div className="overflow-hidden min-w-0">
                <p className="text-xs font-bold text-slate-200 truncate leading-none">
                  {user.name}
                </p>
                <p className="text-[10px] text-slate-400 truncate mt-0.5">
                  {user.email}
                </p>
              </div>
            </div>
          )}

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-xl transition cursor-pointer"
          >
            <FiLogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

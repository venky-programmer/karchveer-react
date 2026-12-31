import { useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";

const MainLayout = ({ children }) => {
  const [openPath, setOpenPath] = useState(null);
  const location = useLocation();

  const sidebarOpen = openPath === location.pathname;

  return (
    <div className="min-h-screen bg-slate-100">
      <Sidebar isOpen={sidebarOpen} onClose={() => setOpenPath(null)} />

      <div className="min-h-screen flex flex-col min-w-0 lg:pl-64">
        <Navbar
          onMenuClick={() =>
            setOpenPath((prev) =>
              prev === location.pathname ? null : location.pathname
            )
          }
        />

        <main className="flex-1 pt-16 min-w-0">
          <div className="p-4 sm:p-6">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;

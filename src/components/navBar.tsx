import React from "react";
import { Link, useLocation } from "react-router-dom"; // Tipp: useLocation für aktiven Status
import { useSelector } from "react-redux";

import LogoutButton from "./login_logout/logoutButton";
import { RootState } from "../main";

const NavBar: React.FC = () => {
  const isAdmin = useSelector((state: RootState) => state.auth.isAdministrator);
  const location = useLocation();

  // Kleine Hilfsfunktion für die Link-Styles
  const getLinkClass = (path: string) => {
    const isActive = location.pathname === path;
    return `px-4 py-2 text-sm font-medium transition-colors duration-200 
      ${isActive 
        ? "bg-blue-600 text-white shadow-sm" 
        : "text-slate-600 hover:bg-slate-100 hover:text-blue-600"
      } first:rounded-l-lg last:rounded-r-lg border-r last:border-r-0 border-slate-200`;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Navigation Links als Gruppe */}
        <div className="flex items-center bg-slate-50 p-1 rounded-xl border border-slate-200">
          <Link to="/home" className={getLinkClass("/home")}>
            Startseite
          </Link>

          {isAdmin && (
            <Link to="/userManagement" className={getLinkClass("/userManagement")}>
              User Management
            </Link>
          )}

          <Link to="/degreeCourseManagement" className={getLinkClass("/degreeCourseManagement")}>
            Studiengänge
          </Link>

          <Link to="/degreeCourseApplicationManagement" className={getLinkClass("/degreeCourseApplicationManagement")}>
            Studienbewerbungen
          </Link>
        </div>

        {/* Rechter Bereich (Logout) */}
        <div className="flex items-center gap-4">
          <LogoutButton />
        </div>

      </div>
    </nav>
  );
};

export default NavBar;
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleMobile = () => setMobileOpen(!mobileOpen);

  const navigate = useNavigate();

  const menuItems = [
    { label: "Accueil", path: "/" },
    { label: "Explorer", path: "/explorer" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <nav className="navbar bg-white dark:bg-gray-900 shadow-md">
      <div className="navbar-container flex justify-between items-center p-4">
        {/* Logo */}
        <div
          className="logo flex items-center cursor-pointer"
          onClick={() => navigate("/")}
        >
          <span className="logo-icon text-2xl mr-2">📚</span>
          <span className="logo-text font-bold text-xl text-gray-800 dark:text-white">
            LibraryApp
          </span>
        </div>

        {/* Desktop Menu */}
        <ul className="desktop-menu hidden md:flex gap-6">
          {menuItems.map((item) => (
            <li key={item.label}>
              <Link
                to={item.path}
                className="text-gray-800 dark:text-white hover:text-blue-500 transition"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="actions flex items-center gap-4">
          {/* Toggle Theme */}
          <div
            className={`toggle-switch w-12 h-6 rounded-full border ${
              theme === "dark" ? "bg-gray-700" : "bg-gray-300"
            } relative cursor-pointer`}
            onClick={onToggleTheme}
          >
            <div
              className={`toggle-thumb w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${
                theme === "dark" ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </div>

          {/* Login Button */}
          <button className="btn-login px-4 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
            Se connecter
          </button>

          {/* Hamburger Mobile */}
          <button
            className="hamburger-btn md:hidden text-2xl"
            onClick={toggleMobile}
          >
            {mobileOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mobile-menu md:hidden bg-white dark:bg-gray-900 shadow-md">
          <ul className="flex flex-col p-4 gap-4">
            {menuItems.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.path}
                  className="block text-gray-800 dark:text-white hover:text-blue-500 transition"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

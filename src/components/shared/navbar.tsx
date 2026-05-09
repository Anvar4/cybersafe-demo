import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../../constants";
import { ModeToggle } from "./mode-toggle";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="w-full border-b sticky top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[10vh] flex justify-between items-center">
        {/* 🔹 Logo */}
        <Link to="/" className="flex items-center gap-1">
          <h1 className="text-2xl font-bold uppercase tracking-wide">
            Cyber<span className="text-primary">Safe</span>
          </h1>
        </Link>

        {/* 🔹 Desktop menyu */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((nav) => {
            return (
              <Link
                key={nav.path}
                to={nav.path}
                className={`font-medium transition-colors hover:text-primary ${
                  location.pathname === nav.path
                    ? "text-primary font-semibold"
                    : "text-foreground"
                }`}
              >
                {nav.label}
              </Link>
            );
          })}

          {/* Tema */}
          <ModeToggle />
        </div>

        {/* 🔹 Mobil menyu tugmasi */}
        <div className="flex md:hidden items-center gap-3">
          <ModeToggle />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* 🔹 Mobil menyu oynasi */}
      {menuOpen && (
        <div className="md:hidden bg-background border-t animate-slide-down">
          <div className="flex flex-col gap-4 p-4">
            {navLinks.map((nav) => {
              return (
                <Link
                  key={nav.path}
                  to={nav.path}
                  onClick={() => setMenuOpen(false)}
                  className={`font-medium transition-colors hover:text-primary ${
                    location.pathname === nav.path
                      ? "text-primary font-semibold"
                      : "text-foreground"
                  }`}
                >
                  {nav.label}
                </Link>
              );
            })}

          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

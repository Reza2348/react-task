import React, { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { Link, useLocation } from "react-router";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/countries", label: "Countries" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav className="top-0 left-0 right-0 bg-white">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 md:h-20">
        <Link to="/" className="text-xl font-bold">
          REST<span className="text-blue-500">Explorer</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 lg:gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`text-sm font-medium relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-red-500 after:transition-all
                ${
                  location.pathname === link.href
                    ? ""
                    : "text-gray-700 hover:text-black"
                }
              `}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-gray-700 relative w-8 h-8 flex items-center justify-center"
        >
          <HiMenu
            size={26}
            className={`absolute transition-transform duration-300 ease-in-out ${
              isMenuOpen
                ? "opacity-0 rotate-90 scale-75"
                : "opacity-100 rotate-0 scale-100"
            }`}
          />
          <HiX
            size={26}
            className={`absolute transition-transform duration-300 ease-in-out ${
              isMenuOpen
                ? "opacity-100 rotate-0 scale-100"
                : "opacity-0 -rotate-90 scale-75"
            }`}
          />
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out
          ${isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <div className="bg-white border-t text-center border-gray-200 px-4 py-5 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setIsMenuOpen(false)}
              className={`block text-base font-medium ${
                location.pathname === link.href
                  ? ""
                  : "text-gray-700 hover:text-black"
              } `}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="bg-white border-t text-center border-gray-200 px-4 py-5 space-y-4"></div>
      </div>
    </nav>
  );
};

export default Header;

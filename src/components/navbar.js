import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { path: "/movies", label: "Movies", icon: "🎬" },
    { path: "/theaters", label: "Theaters", icon: "🏛️" },
    { path: "/halls", label: "Halls", icon: "📽️" },
    { path: "/shows", label: "Shows", icon: "🎭" },
    { path: "/bookings", label: "Bookings", icon: "🎫" },
  ];

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest(".navbar-content")) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? "bg-gradient-to-r from-blue-800 to-blue-600 shadow-xl py-2" : "bg-gradient-to-r from-blue-700 to-blue-500 shadow-lg py-4"}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo/Brand */}
          <NavLink 
            to="/" 
            className="flex items-center space-x-2 text-white hover:text-yellow-300 transition-colors duration-200"
          >
            <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm">
              <span className="text-2xl">🎥</span>
            </div>
            <h1 className="text-xl font-bold tracking-wide">Cinema Manager</h1>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-4 py-2 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? "bg-white/10 text-yellow-300 font-semibold backdrop-blur-sm"
                      : "text-white hover:bg-white/5"
                  }`
                }
              >
                <span className="mr-2 text-sm">{item.icon}</span>
                <span>{item.label}</span>
                <span className="block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-yellow-300 absolute -bottom-1"></span>
              </NavLink>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center relative">
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : '-translate-y-1'}`}></span>
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-1'}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {/* <div className={`navbar-content md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? "max-h-96 opacity-100 py-4" : "max-h-0 opacity-0"}`}>
          <div className="flex flex-col space-y-3 pt-4">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? "bg-white/10 text-yellow-300 font-semibold backdrop-blur-sm"
                      : "text-white hover:bg-white/5"
                  }`
                }
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div> */}
      </div>
    </nav>
  );
}
import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import logoImage from "../assets/images/upperroom.jpg";
import profileImage from "../assets/images/picko.jpg";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-[#2a2a2a] text-[#c89968] shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <img
                src={logoImage}
                alt="Upperroom Cafe Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-2xl font-serif font-bold tracking-wide">
              Upperroom Coffee
            </span>
          </Link>

          {/* Right Side: Welcome Text + Profile Dropdown */}
          <div className="flex items-center space-x-4">
            {/* Welcome Text */}
            <span className="hidden sm:block text-lg font-serif font-semibold tracking-wide text-[#c89968]">
              Welcome, Ernest
            </span>

            {/* Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="focus:outline-none bg-transparent p-0 flex items-center justify-center"
              >
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#c89968] transform hover:scale-105 transition-transform duration-300 shadow-md"
                />
              </button>

              {/* Dropdown Menu */}
              <div
                className={`absolute right-0 mt-4 w-64 rounded-xl shadow-2xl bg-gradient-to-br from-[#3a3a3a] to-[#2a2a2a] overflow-hidden transition-all duration-300 origin-top-right ${
                  isOpen
                    ? "opacity-100 scale-100 visible translate-y-0"
                    : "opacity-0 scale-95 invisible -translate-y-2"
                }`}
              >
                <div className="py-2">
                  <div className="px-4 py-3 border-b border-[#c89968]/10 mb-1">
                    <p className="text-xs font-serif text-[#c89968]/60 uppercase tracking-wider">
                      Navigation
                    </p>
                  </div>
                  <Link
                    to="/"
                    className="flex items-center px-5 py-3.5 text-base font-serif hover:bg-[#c89968] hover:text-[#2a2a2a] transition-all duration-300 group"
                    onClick={() => setIsOpen(false)}
                  >
                    <svg
                      className="w-5 h-5 mr-4 group-hover:scale-110 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                      />
                    </svg>
                    Home
                  </Link>
                  <Link
                    to="/menu"
                    className="flex items-center px-5 py-3.5 text-base font-serif hover:bg-[#c89968] hover:text-[#2a2a2a] transition-all duration-300 group"
                    onClick={() => setIsOpen(false)}
                  >
                    <svg
                      className="w-5 h-5 mr-4 group-hover:scale-110 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                      />
                    </svg>
                    Menu
                  </Link>
                  <Link
                    to="/about"
                    className="flex items-center px-5 py-3.5 text-base font-serif hover:bg-[#c89968] hover:text-[#2a2a2a] transition-all duration-300 group"
                    onClick={() => setIsOpen(false)}
                  >
                    <svg
                      className="w-5 h-5 mr-4 group-hover:scale-110 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    About
                  </Link>
                  <Link
                    to="/contact"
                    className="flex items-center px-5 py-3.5 text-base font-serif hover:bg-[#c89968] hover:text-[#2a2a2a] transition-all duration-300 group"
                    onClick={() => setIsOpen(false)}
                  >
                    <svg
                      className="w-5 h-5 mr-4 group-hover:scale-110 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    Contact
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
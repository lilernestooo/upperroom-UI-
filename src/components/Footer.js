import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative bg-[#2a2a2a] text-[#e8b887] py-16 mt-0 overflow-hidden">
      
      {/* Decorative overlay (very subtle) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-24 h-24 border border-[#e8b887]/20 rounded-full rotate-45"></div>
        <div className="absolute bottom-10 right-20 w-20 h-20 border border-[#e8b887]/20 rounded-full -rotate-12"></div>
        <div className="absolute top-20 right-32 w-16 h-16 border border-[#e8b887]/20 rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">

          {/* About */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-serif font-bold mb-4 text-[#e8b887]">
              Upperroom Cafe
            </h3>
            <p className="text-sm leading-relaxed text-[#e8b887]">
              Experience the perfect blend of comfort and quality. Your favorite
              spot for coffee, conversations, and connections.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h3 className="text-xl font-serif font-bold mb-4 text-[#e8b887]">
              Quick Links
            </h3>
            <div className="flex flex-col space-y-2">
              {["Home", "Menu", "About Us", "Contact"].map((item) => (
                <Link
                  key={item}
                  to={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "")}`}
                  className="text-sm text-[#e8b887] hover:text-[#c89968] transition-colors duration-300"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact - Visit Us Section */}
          <div className="text-center md:text-right">
            <h3 className="text-xl font-serif font-bold mb-4 text-[#e8b887]">
              Visit Us
            </h3>
            <div className="space-y-2 text-sm text-[#e8b887]">
              <p className="text-[#e8b887]">📍 123 Cafe Street, Your City</p>
              <p className="text-[#e8b887]">⏰ 8:00 AM – 10:00 PM</p>
              <p className="text-[#e8b887]">📞 Philippines</p>
            </div>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mb-10">
          {["F", "I", "T"].map((icon) => (
            <div
              key={icon}
              className="w-10 h-10 rounded-full border border-[#e8b887]/30 flex items-center justify-center text-sm text-[#e8b887] hover:bg-[#e8b887] hover:text-[#2a2a2a] transition transform hover:scale-110"
            >
              {icon}
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-[#e8b887]/20 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#e8b887]">
            <p className="font-serif text-[#e8b887]">
              © 2026 Upperroom Cafe. All rights reserved.
            </p>
            <div className="flex gap-6">
              <button className="text-[#2a2a2a] hover:text-[#c89968] transition-colors duration-300">
                Privacy Policy
              </button>
              <button className="text-[#2a2a2a] hover:text-[#c89968] transition-colors duration-300">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
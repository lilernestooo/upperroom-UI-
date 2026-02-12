import React from "react";
import { Link } from "react-router-dom";

export default function Button({ children, to, onClick, className = "" }) {
  /**
   * Props:
   * - children: text or JSX inside the button
   * - to: optional, if provided the button acts as a React Router link
   * - onClick: optional, click handler for normal buttons
   * - className: extra Tailwind classes
   */

  const baseClasses =
    "group relative px-8 py-4 bg-gradient-to-r from-[#c89968] to-[#e8b887] hover:from-[#e8b887] hover:to-[#c89968] rounded-lg text-[#2a2a2a] font-serif font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl overflow-hidden";

  const shimmerEffect = (
    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
  );

  const rippleEffect = (
    <span className="absolute inset-0 bg-white/10 rounded-lg scale-0 group-active:scale-100 transition-transform duration-300"></span>
  );

  const content = (
    <>
      {rippleEffect}
      {shimmerEffect}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
        <svg
          className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M13 7l5 5m0 0l-5 5m5-5H6"
          />
        </svg>
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`${baseClasses} ${className} inline-block`}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={`${baseClasses} ${className}`}>
      {content}
    </button>
  );
}
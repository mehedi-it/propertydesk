"use client";

import React from "react";

export interface MobileMenuToggleProps {
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
  ariaLabel?: string;
}

/** Accessible Mobile Hamburger / Close toggle button */
export function MobileMenuToggle({
  isOpen,
  onToggle,
  className = "",
  ariaLabel = "Toggle Navigation Menu",
}: MobileMenuToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`p-2 rounded transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0F2A4A] ${className}`}
      aria-label={ariaLabel}
      aria-expanded={isOpen}
    >
      <svg
        className="w-6 h-6 transition-transform duration-200"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        {isOpen ? (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        ) : (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        )}
      </svg>
    </button>
  );
}


"use client";

import React from "react";
import Link from "next/link";
import { LanguageToggle, MobileMenuToggle, Dropdown } from "@/components/ui";

export interface TopbarProps {
  title?: string;
  mobileMenuOpen?: boolean;
  onMobileMenuToggle?: () => void;
  className?: string;
}

export function Topbar({
  title,
  mobileMenuOpen = false,
  onMobileMenuToggle,
  className = "",
}: TopbarProps) {
  return (
    <header
      className={`h-16 bg-white border-b border-[#E3E7ED] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20 ${className}`}
    >
      <div className="flex items-center gap-3">
        {onMobileMenuToggle && (
          <MobileMenuToggle
            isOpen={mobileMenuOpen}
            onToggle={onMobileMenuToggle}
            className="lg:hidden text-[#566171] hover:text-[#0F2A4A] hover:bg-[#F4F6F9]"
            ariaLabel="Open navigation menu"
          />
        )}
        {title && <h1 className="text-lg font-semibold text-[#1B2430]">{title}</h1>}
      </div>

      <div className="flex items-center gap-3">
        {/* Language Segmented Toggle Component */}
        <LanguageToggle variant="light" />

        {/* Notifications Bell */}
        <button
          type="button"
          className="relative p-2 text-[#566171] hover:text-[#0F2A4A] hover:bg-[#F4F6F9] rounded-full transition-colors cursor-pointer"
          aria-label="Notifications"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#F2B01E] rounded-full ring-2 ring-white" />
        </button>

        {/* User Status / Dropdown Menu Component */}
        <Dropdown
          align="right"
          trigger={
            <div className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full hover:bg-[#F4F6F9] border border-[#E3E7ED] transition-colors">
              <div className="w-7 h-7 rounded-full bg-[#0F2A4A] text-white flex items-center justify-center text-xs font-bold">
                D
              </div>
              <span className="text-xs font-semibold text-[#1B2430] hidden sm:inline">User</span>
              <span className="w-2 h-2 rounded-full bg-[#1E8E5A]" title="Approved" />
            </div>
          }
        >
          <div className="px-4 py-2 border-b border-[#E3E7ED]">
            <p className="text-xs text-[#566171]">Account Status</p>
            <p className="text-xs font-bold text-[#1E8E5A]">Approved</p>
          </div>
          <Link
            href="/change-pin"
            className="block px-4 py-2 text-[#1B2430] hover:bg-[#F4F6F9] transition-colors"
          >
            Change PIN
          </Link>
          <Link
            href="/login"
            className="block px-4 py-2 text-[#D64545] hover:bg-[#FCE8E8] transition-colors"
          >
            Logout
          </Link>
        </Dropdown>
      </div>
    </header>
  );
}



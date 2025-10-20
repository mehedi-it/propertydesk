"use client";

import React, { useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavGroup } from "@/lib/nav";
import { MobileMenuToggle, LanguageToggle, Icon } from "@/components/ui";
import { useLanguage } from "@/lib/i18n";

export interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  navGroups: NavGroup[];
  roleTitle?: string;
}

export function MobileNav({ open, onClose, navGroups, roleTitle }: MobileNavProps) {
  const pathname = usePathname();
  const { locale } = useLanguage();

  // Esc key to close mobile nav
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, handleKeyDown]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0F2A4A]/40 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 left-0 w-[280px] bg-[#0F2A4A] text-white flex flex-col shadow-2xl z-10 animate-in slide-in-from-left duration-200">
        <div className="h-16 flex items-center justify-between px-6 border-b border-[#00152F]">
          <Link href="/" onClick={onClose} className="flex flex-col gap-0.5">
            <img
              src="/api/site-logo/header"
              alt="Logo"
              className="h-8 w-auto max-w-[150px] object-contain"
              height={32}
            />
            {roleTitle && (
              <span className="text-[10px] uppercase tracking-wider text-[#7A92B7]">
                {roleTitle}
              </span>
            )}
          </Link>
          <MobileMenuToggle
            isOpen={true}
            onToggle={onClose}
            className="text-[#7A92B7] hover:text-white"
            ariaLabel="Close navigation menu"
          />
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
          {navGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1">
              {group.title && navGroups.length > 1 && (
                <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#7A92B7] mb-2">
                  {locale === "bn" ? group.titleBn || group.title : group.title}
                </p>
              )}
              {group.items.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center gap-3 px-3 py-2 rounded text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#00152F] text-white font-semibold"
                        : "text-[#E3E7ED] hover:bg-[#00152F]/50 hover:text-white"
                    }`}
                  >
                    <Icon name={item.icon} className="text-lg text-[#7A92B7]" />
                    <span>{locale === "bn" ? item.labelBn || item.label : item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Drawer Footer with Language Toggle */}
        <div className="p-4 border-t border-[#00152F] flex items-center justify-between">
          <LanguageToggle variant="dark" />
          <span className="text-xs text-[#7A92B7]">Chattogram</span>
        </div>
      </div>
    </div>
  );
}



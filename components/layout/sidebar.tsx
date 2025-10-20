"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dropdown, LanguageToggle, Icon } from "@/components/ui";
import { useLanguage } from "@/lib/i18n";
import {
  NavGroup,
  getBuyerNav,
  getSellerNav,
  getAgentNav,
  getDeveloperNav,
  getAdminNav,
} from "@/lib/nav";

export type RoleType = "buyer" | "seller" | "agent" | "developer" | "admin";

export interface SidebarProps {
  role?: RoleType;
  navGroups?: NavGroup[];
  className?: string;
}

export function Sidebar({ role, navGroups, className = "" }: SidebarProps) {
  const pathname = usePathname();
  const { locale } = useLanguage();

  const groups =
    navGroups ||
    (role === "buyer"
      ? getBuyerNav()
      : role === "seller"
      ? getSellerNav()
      : role === "agent"
      ? getAgentNav()
      : role === "developer"
      ? getDeveloperNav()
      : role === "admin"
      ? getAdminNav()
      : getBuyerNav());

  return (
    <aside
      className={`w-[260px] bg-[#0F2A4A] text-white flex flex-col shrink-0 h-screen sticky top-0 border-r border-[#00152F] ${className}`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 border-b border-[#00152F]">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/api/site-logo/dashboard"
            alt="PropertyDesk"
            className="h-8 w-auto max-w-[190px] object-contain"
            height={32}
          />
        </Link>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        {groups.map((group, gIdx) => (
          <div key={gIdx} className="space-y-1">
            {group.title && groups.length > 1 && (
              <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#7A92B7] mb-2">
                {locale === "bn" ? group.titleBn || group.title : group.title}
              </p>
            )}
            {group.items.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== `/${role}` && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded text-sm font-medium transition-colors relative ${
                    isActive
                      ? "bg-[#00152F] text-white font-semibold"
                      : "text-[#E3E7ED] hover:bg-[#00152F]/50 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <span className="absolute left-0 top-1 bottom-1 w-[3px] bg-[#F2B01E] rounded-r" />
                  )}
                  <Icon name={item.icon} className="text-lg text-[#7A92B7]" />
                  <span>{locale === "bn" ? item.labelBn || item.label : item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer Info & Quick Actions */}
      <div className="p-4 border-t border-[#00152F] text-xs text-[#7A92B7] space-y-3">
        <div className="flex items-center justify-between">
          <LanguageToggle variant="dark" />
          <Dropdown
            align="right"
            menuClassName="bottom-full mb-2 bg-[#0F2A4A] text-white border-[#00152F]"
            trigger={
              <button
                type="button"
                className="p-1 rounded text-[#7A92B7] hover:text-white hover:bg-[#00152F] transition-colors"
                aria-label="Portal options"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                </svg>
              </button>
            }
          >
            <div className="px-3 py-1.5 border-b border-[#00152F] text-[11px] text-[#7A92B7]">
              {role ? `${role.toUpperCase()} PORTAL` : "EXCHANGE"}
            </div>
            <Link
              href="/change-pin"
              className="block px-3 py-1.5 text-xs text-[#E3E7ED] hover:bg-[#00152F] transition-colors"
            >
              {locale === "bn" ? "পাসওয়ার্ড পরিবর্তন" : "Change Password"}
            </Link>
            <Link
              href="/account-status"
              className="block px-3 py-1.5 text-xs text-[#E3E7ED] hover:bg-[#00152F] transition-colors"
            >
              {locale === "bn" ? "অ্যাকাউন্টের অবস্থা" : "Account Status"}
            </Link>
          </Dropdown>
        </div>
        <div>
          <p className="font-semibold text-white">Chattogram Exchange</p>
          <p className="text-[11px]">Strict Fiduciary Audit</p>
        </div>
      </div>
    </aside>
  );
}


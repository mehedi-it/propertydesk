"use client";

import React, { useState } from "react";
import { Sidebar, RoleType } from "./sidebar";
import { Topbar } from "./topbar";
import { MobileNav } from "./mobile-nav";
import { LanguageProvider } from "@/lib/i18n";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import {
  getBuyerNav,
  getSellerNav,
  getAgentNav,
  getDeveloperNav,
  getAdminNav,
} from "@/lib/nav";

export interface DashboardShellProps {
  children: React.ReactNode;
  role: RoleType;
  title?: string;
}

function DashboardShellInner({ children, role, title }: DashboardShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navGroups =
    role === "buyer"
      ? getBuyerNav()
      : role === "seller"
      ? getSellerNav()
      : role === "agent"
      ? getAgentNav()
      : role === "developer"
      ? getDeveloperNav()
      : getAdminNav();

  return (
    <div className="min-h-screen bg-[#F4F6F9] flex">
      {/* Desktop Sidebar */}
      <Sidebar role={role} navGroups={navGroups} className="hidden lg:flex" />

      {/* Mobile Drawer */}
      <MobileNav
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navGroups={navGroups}
        roleTitle={`${role.toUpperCase()} PORTAL`}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          title={title}
          mobileMenuOpen={mobileMenuOpen}
          onMobileMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
        />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* WhatsApp support button for non-admin roles */}
      {role !== "admin" && <WhatsAppButton />}
    </div>
  );
}

export function DashboardShell(props: DashboardShellProps) {
  return <DashboardShellInner {...props} />;
}



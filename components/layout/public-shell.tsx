"use client";

import React, { useState, useEffect } from "react";
import { getPublicNav } from "@/lib/nav";
import { DEFAULT_CATEGORY_TREE, type CategoryNode } from "@/lib/categories";
import { LanguageProvider, useLanguage } from "@/lib/i18n";
import { LanguageToggle, MobileMenuToggle, LocalizedLink as Link, ContactItem, SocialIcons, Icon } from "@/components/ui";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export interface ContactInfo {
  company_name?: string;
  site_title_bn?: string;
  site_title_en?: string;
  site_tagline_bn?: string;
  site_tagline_en?: string;
  client_representative?: string;
  whatsapp_number?: string;
  phone?: string;
  email?: string;
  office_address?: string;
  office_hours?: string;
  // Social links & toggles
  facebook?: string;
  instagram?: string;
  youtube?: string;
  linkedin?: string;
  x?: string;
  tiktok?: string;
  telegram?: string;
  messenger?: string;
  social_show_header?: boolean;
  social_show_footer?: boolean;
}

export interface PublicShellProps {
  children: React.ReactNode;
  contactSettings?: ContactInfo;
  categoryTree?: CategoryNode[];
  currentUser?: {
    name?: string | null;
    role?: string | null;
    mobile?: string | null;
  } | null;
}

function PublicShellInner({ children, contactSettings, categoryTree, currentUser }: PublicShellProps) {
  const { locale, t } = useLanguage();
  const basePublicNav = getPublicNav();
  const [dynamicCategories, setDynamicCategories] = useState<CategoryNode[]>(
    categoryTree && categoryTree.length > 0 ? categoryTree : DEFAULT_CATEGORY_TREE
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(currentUser || null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    if (categoryTree && categoryTree.length > 0) {
      setDynamicCategories(categoryTree);
      return;
    }
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data: any) => {
        if (Array.isArray(data?.categories) && data.categories.length > 0) {
          setDynamicCategories(data.categories);
        }
      })
      .catch(() => {});
  }, [categoryTree]);

  const publicNav = (() => {
    const plotCat = dynamicCategories.find((c) => c.id === "plot");
    const buildingCat = dynamicCategories.find((c) => c.id === "building");
    const devCat = dynamicCategories.find((c) => c.id === "development-project");

    return [
      {
        label: plotCat?.name_en || "Plot",
        labelBn: plotCat?.name_bn || "প্লট",
        href: "/properties?category=plot",
        icon: plotCat?.icon || "landscape",
        children: (plotCat?.children || []).map((sub) => ({
          label: sub.name_en,
          labelBn: sub.name_bn,
          href: `/properties?category=${encodeURIComponent(sub.id)}`,
          icon: sub.icon || "subdirectory_arrow_right",
        })),
      },
      {
        label: buildingCat?.name_en || "Building",
        labelBn: buildingCat?.name_bn || "বিল্ডিং",
        href: "/properties?category=building",
        icon: buildingCat?.icon || "domain",
        children: (buildingCat?.children || []).map((sub) => ({
          label: sub.name_en,
          labelBn: sub.name_bn,
          href: `/properties?category=${encodeURIComponent(sub.id)}`,
          icon: sub.icon || "subdirectory_arrow_right",
        })),
      },
      {
        label: devCat?.name_en || "Development Project",
        labelBn: devCat?.name_bn || "ডেভেলপমেন্ট প্রোজেক্ট",
        href: "/properties?category=development-project",
        icon: devCat?.icon || "handshake",
        children: (devCat?.children || []).map((sub) => ({
          label: sub.name_en,
          labelBn: sub.name_bn,
          href: `/properties?category=${encodeURIComponent(sub.id)}`,
          icon: sub.icon || "subdirectory_arrow_right",
        })),
      },
      {
        label: "About Us",
        labelBn: "আমাদের সম্পর্কে",
        href: "/about",
        icon: "info",
        children: [],
      },
      {
        label: "Contact Us",
        labelBn: "যোগাযোগ",
        href: "/contact",
        icon: "call",
        children: [],
      },
    ];
  })();

  useEffect(() => {
    if (currentUser !== undefined) {
      setUser(currentUser);
      return;
    }
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data: any) => {
        if (data?.authenticated && data?.user) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      })
      .catch(() => setUser(null));
  }, [currentUser]);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      window.location.href = "/login";
    }
  };

  const siteTitle =
    locale === "en"
      ? contactSettings?.site_title_en || "PropertyDesk"
      : contactSettings?.site_title_bn || "প্রপার্টিডেস্ক";
  const siteTagline =
    locale === "en"
      ? contactSettings?.site_tagline_en || "An integrated platform for property buying, selling, and handover."
      : contactSettings?.site_tagline_bn || "প্রপার্টি ক্রয়-বিক্রয় ও হস্তান্তরের সমন্বিত প্ল্যাটফর্ম।";
  const companyName = contactSettings?.company_name || siteTitle;
  let clientRepresentative =
    contactSettings?.client_representative || (locale === "bn" ? "মেহেদী আইটি সল্যুশন" : "Mehedi IT Solution");
  if (locale === "bn" && clientRepresentative === "Mehedi IT Solution") {
    clientRepresentative = "মেহেদী আইটি সল্যুশন";
  }
  const phone = contactSettings?.phone || "+8801788326333";
  const whatsappNumber = contactSettings?.whatsapp_number || "+8801788326333";
  const email = contactSettings?.email || "info@mehediit.com";
  let officeAddress =
    contactSettings?.office_address ||
    (locale === "bn"
      ? "চকবাজার, চট্টগ্রাম, বাংলাদেশ।"
      : "Chawkbazar, Chattogram, Bangladesh.");
  if (locale === "en" && /[\u0980-\u09FF]/.test(officeAddress)) {
    officeAddress = "Chawkbazar, Chattogram, Bangladesh.";
  }

  const topWhatsAppLink = buildWhatsAppLink(
    whatsappNumber,
    `Hello ${companyName}, I have an inquiry`
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-[#1B2430]">
      {/* Top Banner Bar */}
      <div className="bg-[#00152F] text-white py-1.5 px-4 sm:px-6 border-b border-[#0F2A4A] overflow-x-hidden">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-y-1.5 gap-x-3 text-xs">
          {/* Left: Contact Details with Icons */}
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <ContactItem
              type="phone"
              value={phone}
              className="text-[#DAE3F4] hover:text-[#FEBB2B] font-medium transition-colors"
              iconClassName="text-[14px] text-[#FEBB2B]"
            />
            <span className="hidden md:inline text-[#7A92B7]/60">|</span>
            <ContactItem
              type="email"
              value={email}
              className="text-[#DAE3F4] hover:text-[#FEBB2B] hidden md:inline-flex transition-colors"
              iconClassName="text-[14px] text-[#FEBB2B]"
            />
          </div>

          {/* Right: WhatsApp, Social Channels, and Language Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 ml-auto flex-wrap sm:flex-nowrap">
            {whatsappNumber && (
              <ContactItem
                type="whatsapp"
                value={whatsappNumber}
                className="text-[#25D366] hover:text-[#20bd5a] font-semibold text-xs"
                iconClassName="text-[14px] text-[#25D366]"
              >
                <span>{locale === "bn" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}</span>
              </ContactItem>
            )}

            {/* Social Icons row if enabled */}
            {contactSettings?.social_show_header !== false && (
              <SocialIcons
                links={contactSettings}
                variant="header"
                className="flex items-center"
              />
            )}

            {/* Language Switcher */}
            <LanguageToggle variant="dark" />
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="h-16 bg-white/95 backdrop-blur-md border-b border-[#E3E7ED] sticky top-0 z-40">
        <div className="max-w-[1600px] h-full mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <img
              src="/api/site-logo/header"
              alt={companyName}
              className="h-9 w-auto max-w-[200px] object-contain shrink-0"
              height={36}
            />
          </Link>

          {/* Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6">
            {publicNav.map((item) => {
              const hasChildren = item.children && item.children.length > 0;
              if (hasChildren) {
                return (
                  <div key={item.href} className="relative group py-2">
                    <Link
                      href={item.href}
                      className="text-sm font-medium text-[#43474E] hover:text-[#00152F] transition-colors flex items-center gap-1"
                    >
                      <span>{locale === "bn" ? item.labelBn : item.label}</span>
                      <Icon name="expand_more" className="text-[16px] text-[#7A92B7] group-hover:text-[#00152F] transition-transform group-hover:rotate-180" />
                    </Link>
                    {/* Dropdown Menu */}
                    <div className="absolute left-0 top-full hidden group-hover:block group-focus-within:block pt-1 z-50">
                      <div className="bg-white rounded-lg shadow-xl border border-[#E3E7ED] py-2 min-w-[240px]">
                        {item.children!.map((sub: any) => (
                          <div key={sub.href}>
                            <Link
                              href={sub.href}
                              className="flex items-center gap-2.5 px-3.5 py-2 text-xs font-bold text-[#00152F] hover:bg-[#F4F6F9] transition-colors"
                            >
                              <Icon name={sub.icon} className="text-[16px] text-[#7A92B7]" />
                              <span>{locale === "bn" ? sub.labelBn : sub.label}</span>
                            </Link>
                            {Array.isArray(sub.children) && sub.children.length > 0 && (
                              <div className="pl-7 pr-2 pb-1 space-y-0.5">
                                {sub.children.map((child: any) => (
                                  <Link
                                    key={child.href}
                                    href={child.href}
                                    className="flex items-center gap-2 px-2.5 py-1.5 text-[11px] font-medium text-[#43474E] hover:bg-[#F4F6F9] hover:text-[#00152F] rounded transition-colors"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#FEBB2B]" />
                                    <span>{locale === "bn" ? child.labelBn : child.label}</span>
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-[#43474E] hover:text-[#00152F] transition-colors"
                >
                  {locale === "bn" ? item.labelBn : item.label}
                </Link>
              );
            })}
          </nav>

          {/* Auth Actions & Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            {user && user.role ? (
              <div className="flex items-center gap-2">
                <Link
                  href={`/${user.role}`}
                  className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold bg-[#0F2A4A] text-white hover:bg-[#00152F] px-3 py-1.5 rounded transition-colors shadow-xs"
                >
                  <Icon name="space_dashboard" className="text-[16px] text-[#FEBB2B]" />
                  <span>{locale === "bn" ? "ড্যাশবোর্ড" : "Dashboard"}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#BA1A1A] hover:bg-[#FFEDEA] border border-[#FFDAD6] px-2.5 sm:px-3 py-1.5 rounded transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Icon name="logout" className="text-[15px]" />
                  <span className="hidden sm:inline">{locale === "bn" ? "লগ আউট" : "Log Out"}</span>
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-semibold text-[#00152F] px-3 py-1.5 rounded hover:bg-[#E5EEFF] transition-colors hidden sm:inline-block"
                >
                  {t("auth.login", "লগইন")}
                </Link>
                <Link
                  href="/register"
                  className="text-sm font-semibold bg-[#FEBB2B] text-[#6D4C00] hover:bg-[#FFDEA9] px-4 py-1.5 rounded transition-colors shadow-xs"
                >
                  {t("auth.register", "নিবন্ধন")}
                </Link>
              </>
            )}

            {/* Mobile Menu Toggle Component */}
            <MobileMenuToggle
              isOpen={mobileMenuOpen}
              onToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden text-[#43474E] hover:text-[#00152F] hover:bg-[#F8F9FF]"
            />
          </div>
        </div>

        {/* Mobile Navigation Dropdown & Backdrop */}
        {mobileMenuOpen && (
          <>
            <div
              className="fixed inset-0 top-16 bg-black/40 z-30 xl:hidden backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative z-40 xl:hidden bg-white border-b border-[#E3E7ED] px-4 py-3 space-y-2 shadow-lg max-h-[calc(100vh-5rem)] overflow-y-auto">
              {publicNav.map((item) => {
                const hasChildren = item.children && item.children.length > 0;
                return (
                  <div key={item.href} className="space-y-1">
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between py-2 text-sm font-semibold text-[#00152F] hover:text-[#FEBB2B]"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon name={item.icon} className="text-[18px] text-[#7A92B7]" />
                        <span>{locale === "bn" ? item.labelBn : item.label}</span>
                      </div>
                    </Link>
                    {hasChildren && (
                      <div className="pl-6 pb-1 space-y-1 border-l-2 border-[#E3E7ED] ml-2">
                        {item.children!.map((sub: any) => (
                          <div key={sub.href} className="space-y-0.5">
                            <Link
                              href={sub.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center gap-2 py-1.5 text-xs font-bold text-[#00152F] hover:text-[#7D5800]"
                            >
                              <Icon name={sub.icon} className="text-[14px] text-[#7A92B7]" />
                              <span>{locale === "bn" ? sub.labelBn : sub.label}</span>
                            </Link>
                            {Array.isArray(sub.children) && sub.children.length > 0 && (
                              <div className="pl-5 space-y-0.5">
                                {sub.children.map((child: any) => (
                                  <Link
                                    key={child.href}
                                    href={child.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-2 py-1 text-[11px] font-medium text-[#43474E] hover:text-[#00152F]"
                                  >
                                    <span className="w-1 h-1 rounded-full bg-[#FEBB2B]" />
                                    <span>{locale === "bn" ? child.labelBn : child.label}</span>
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              <div className="pt-2 border-t border-[#E3E7ED] flex items-center justify-between pb-1">
                <span className="text-xs text-[#566171] font-medium">{locale === "bn" ? "ভাষা পরিবর্তন" : "Language"}</span>
                <LanguageToggle variant="default" />
              </div>
              <div className="pt-2 border-t border-[#E3E7ED] flex gap-2">
                {user && user.role ? (
                  <>
                    <Link
                      href={`/${user.role}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-1/2 flex items-center justify-center gap-1.5 text-center py-2 text-sm font-semibold text-white bg-[#0F2A4A] rounded"
                    >
                      <Icon name="space_dashboard" className="text-[16px] text-[#FEBB2B]" />
                      <span>{locale === "bn" ? "ড্যাশবোর্ড" : "Dashboard"}</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        handleLogout();
                      }}
                      disabled={isLoggingOut}
                      className="w-1/2 flex items-center justify-center gap-1.5 text-center py-2 text-sm font-semibold text-[#BA1A1A] bg-[#FFEDEA] border border-[#FFDAD6] rounded cursor-pointer disabled:opacity-50"
                    >
                      <Icon name="logout" className="text-[16px]" />
                      <span>{locale === "bn" ? "লগ আউট" : "Log Out"}</span>
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-1/2 text-center py-2 text-sm font-semibold text-[#00152F] bg-[#E5EEFF] rounded"
                    >
                      {t("auth.login", "লগইন")}
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-1/2 text-center py-2 text-sm font-semibold text-[#6D4C00] bg-[#FEBB2B] rounded"
                    >
                      {t("auth.register", "নিবন্ধন")}
                    </Link>
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full bg-[#F8F9FF]">{children}</main>

      {/* Footer */}
      <footer className="bg-[#0F2A4A] text-white border-t border-[#00152F]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <img
                src="/api/site-logo/footer"
                alt={companyName}
                className="h-9 w-auto max-w-[220px] object-contain"
                height={36}
              />
            </div>
            {siteTagline && (
              <p className="text-xs text-[#FEBB2B] font-semibold tracking-wide">
                {siteTagline}
              </p>
            )}
            <p className="text-xs text-[#7A92B7] leading-relaxed max-w-md">
              {locale === "bn"
                ? "সম্পত্তি সংক্রান্ত প্রতিটি পদক্ষেপে সর্বোচ্চ গোপনীয়তা, পূর্ণ স্বচ্ছতা এবং নিরাপদ লেনদেনের নিশ্চয়তা দিতে আমরা অঙ্গীকারবদ্ধ।"
                : "We are committed to ensuring maximum privacy, complete transparency, and secure transactions at every step of your property journey."}
            </p>
            {/* Social Icons moved to Left Column */}
            {contactSettings?.social_show_footer !== false && (
              <div className="mt-3 pt-3 border-t border-[#0F2A4A] flex flex-col gap-2 max-w-xs">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7A92B7]">
                  {locale === "bn" ? "সোশ্যাল মিডিয়া" : "Social Media"}
                </span>
                <SocialIcons links={contactSettings} variant="footer" />
              </div>
            )}
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FEBB2B] mb-3">
              {locale === "bn" ? "প্রপার্টি সমূহ" : "Properties"}
            </h3>
            <ul className="space-y-2 text-xs text-[#DAE3F4]">
              <li>
                <Link href="/properties?category=commercial" className="hover:text-white">
                  {locale === "bn" ? "বাণিজ্যিক প্লট" : "Commercial Plots"}
                </Link>
              </li>
              <li>
                <Link href="/properties?category=development-project" className="hover:text-white">
                  {locale === "bn" ? "ডেভেলপমেন্ট প্রোজেক্ট" : "Development Project"}
                </Link>
              </li>
              <li>
                <Link href="/properties?category=industrial" className="hover:text-white">
                  {locale === "bn" ? "শিল্প ও পোর্ট অঞ্চল" : "Industrial & Port Zone"}
                </Link>
              </li>
              <li>
                <Link href="/properties?category=residential" className="hover:text-white">
                  {locale === "bn" ? "আবাসিক প্লট ও ফ্ল্যাট" : "Residential Plots & Flats"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FEBB2B] mb-3">
              {locale === "bn" ? "মালিক ও ডেভেলপারদের জন্য" : "For Owners & Developers"}
            </h3>
            <ul className="space-y-2 text-xs text-[#DAE3F4]">
              <li>
                <Link href="/post-property" className="hover:text-white">
                  {locale === "bn" ? "প্রপার্টি পোস্ট করুন" : "Post Property"}
                </Link>
              </li>
              <li>
                <Link href="/post-requirement" className="hover:text-white">
                  {locale === "bn" ? "চাহিদা পোস্ট করুন" : "Post Requirement"}
                </Link>
              </li>
              <li>
                <Link href="/developers" className="hover:text-white">
                  {locale === "bn" ? "জেভি পার্টনারশিপ মডেল" : "JV Partnership Model"}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  {locale === "bn" ? "আমাদের অডিট নীতি" : "Audit Principles"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FEBB2B] mb-3">
              {locale === "bn" ? "চট্টগ্রাম অফিস ও যোগাযোগ" : "Chattogram Office & Contact"}
            </h3>
            <div className="space-y-2 text-xs text-[#DAE3F4] flex flex-col items-start">
              {/* Address */}
              <ContactItem
                type="address"
                value={officeAddress}
                label={locale === "bn" ? "ঠিকানা:" : "Address:"}
                iconClassName="text-[15px] text-[#FEBB2B] mt-0.5"
                className="items-start text-[#DAE3F4]"
              />

              {/* Phone */}
              <ContactItem
                type="phone"
                value={phone}
                label={locale === "bn" ? "ফোন:" : "Phone:"}
                iconClassName="text-[15px] text-[#FEBB2B]"
                className="text-white font-medium hover:text-[#FEBB2B]"
              />

              {/* WhatsApp */}
              {whatsappNumber && (
                <ContactItem
                  type="whatsapp"
                  value={whatsappNumber}
                  label={locale === "bn" ? "হোয়াটসঅ্যাপ:" : "WhatsApp:"}
                  iconClassName="text-[15px] text-[#25D366]"
                  className="text-[#25D366] font-medium"
                />
              )}

              {/* Email */}
              <ContactItem
                type="email"
                value={email}
                label={locale === "bn" ? "ইমেইল:" : "Email:"}
                iconClassName="text-[15px] text-[#FEBB2B]"
                className="text-[#DAE3F4] hover:text-[#FEBB2B]"
              />
            </div>

          </div>
        </div>

        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-4 border-t border-[#00152F] flex flex-col sm:flex-row items-center justify-between text-xs text-[#7A92B7] gap-2">
          <p>© {locale === "bn" ? `${siteTitle}।` : `${siteTitle}.`} {locale === "bn" ? "সর্বস্বত্ব সংরক্ষিত।" : "All rights reserved."}</p>
          <p>
            {locale === "bn" ? "টেকনিক্যাল পার্টনার: " : "Technical Partner: "}
            <a
              href="https://mehediit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FEBB2B] hover:underline font-semibold"
            >
              Mehedi IT Solution
            </a>
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Support Button */}
      <WhatsAppButton
        number={whatsappNumber}
        label={locale === "bn" ? "সহায়তা" : "Support"}
      />
    </div>
  );
}

export function PublicShell(props: PublicShellProps) {
  return <PublicShellInner {...props} />;
}

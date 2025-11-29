"use client";

import React from "react";
import { useLanguage } from "@/lib/i18n";

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  youtube?: string;
  linkedin?: string;
  x?: string;
  tiktok?: string;
  telegram?: string;
  messenger?: string;
  whatsapp?: string;
}

export interface SocialIconsProps {
  links?: SocialLinks;
  className?: string;
  itemClassName?: string;
  variant?: "header" | "footer" | "default";
}

interface SocialPlatform {
  key: keyof SocialLinks;
  nameEn: string;
  nameBn: string;
  viewBox: string;
  path: string;
}

const PLATFORMS: SocialPlatform[] = [
  {
    key: "facebook",
    nameEn: "Facebook",
    nameBn: "ফেসবুক",
    viewBox: "0 0 24 24",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    key: "instagram",
    nameEn: "Instagram",
    nameBn: "ইনস্টাগ্রাম",
    viewBox: "0 0 24 24",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    key: "youtube",
    nameEn: "YouTube",
    nameBn: "ইউটিউব",
    viewBox: "0 0 24 24",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    key: "linkedin",
    nameEn: "LinkedIn",
    nameBn: "লিংকডইন",
    viewBox: "0 0 24 24",
    path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  },
  {
    key: "x",
    nameEn: "X (Twitter)",
    nameBn: "এক্স (টুইটার)",
    viewBox: "0 0 24 24",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    key: "tiktok",
    nameEn: "TikTok",
    nameBn: "টিকটক",
    viewBox: "0 0 24 24",
    path: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  },
  {
    key: "telegram",
    nameEn: "Telegram",
    nameBn: "টেলিগ্রাম",
    viewBox: "0 0 24 24",
    path: "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.94z",
  },
  {
    key: "messenger",
    nameEn: "Messenger",
    nameBn: "মেসেঞ্জার",
    viewBox: "0 0 24 24",
    path: "M12 0C5.23 0 0 4.965 0 11.393c0 3.553 1.6 6.643 4.108 8.706V24l3.774-2.074c1.318.366 2.716.567 4.118.567 6.77 0 12-4.965 12-11.393S18.77 0 12 0zm1.192 15.357l-3.055-3.26-5.96 3.26 6.554-6.96 3.13 3.26 5.885-3.26-6.554 6.96z",
  },
  {
    key: "whatsapp",
    nameEn: "WhatsApp",
    nameBn: "হোয়াটসঅ্যাপ",
    viewBox: "0 0 24 24",
    path: "M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z",
  },
];

export function SocialIcons({
  links = {},
  className = "",
  itemClassName = "",
  variant = "default",
}: SocialIconsProps) {
  const { locale } = useLanguage();

  // Filter only active platforms with non-empty URLs starting with http:// or https://
  const activePlatforms = PLATFORMS.filter((p) => {
    const url = links[p.key];
    return typeof url === "string" && url.trim().length > 0 && /^https?:\/\//i.test(url.trim());
  });

  if (activePlatforms.length === 0) return null;

  // Variant styling
  const variantButtonStyles =
    variant === "header"
      ? "w-9 h-9 text-[#7A92B7] hover:text-[#FEBB2B] hover:bg-white/10 rounded-full flex items-center justify-center transition-all"
      : variant === "footer"
      ? "w-9 h-9 sm:w-10 sm:h-10 text-[#DAE3F4] hover:text-white bg-[#00152F] hover:bg-[#FEBB2B]/20 hover:border-[#FEBB2B] border border-[#0F2A4A] rounded-full flex items-center justify-center transition-all shadow-sm"
      : "w-9 h-9 sm:w-10 sm:h-10 text-primary hover:text-primary-container bg-surface-container hover:bg-surface-container-high rounded-full flex items-center justify-center transition-all";

  return (
    <div className={`flex items-center gap-1.5 sm:gap-2 flex-wrap ${className}`}>
      {activePlatforms.map((p) => {
        const rawUrl = links[p.key]?.trim() || "";
        const label = locale === "bn" ? p.nameBn : p.nameEn;

        return (
          <a
            key={p.key}
            href={rawUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            aria-label={label}
            title={label}
            className={`${variantButtonStyles} ${itemClassName} shrink-0`}
          >
            <svg
              viewBox={p.viewBox}
              className="w-4 h-4 sm:w-4.5 sm:h-4.5 fill-current shrink-0"
              aria-hidden="true"
            >
              <path d={p.path} />
            </svg>
          </a>
        );
      })}
    </div>
  );
}

export default SocialIcons;


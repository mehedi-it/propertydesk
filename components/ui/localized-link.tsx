"use client";

import Link, { type LinkProps } from "next/link";
import React from "react";
import { useLanguage } from "@/lib/i18n";
import { localizeHref } from "@/lib/i18n/href";

export interface LocalizedLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>,
    LinkProps {
  children?: React.ReactNode;
}

/**
 * LocalizedLink: Thin wrapper over next/link that transparently prefixes /en
 * for public pages when active language is English.
 */
export const LocalizedLink = React.forwardRef<HTMLAnchorElement, LocalizedLinkProps>(
  function LocalizedLink({ href, ...props }, ref) {
    const { locale } = useLanguage();
    const finalHref = typeof href === "string" ? localizeHref(href, locale) : href;
    return <Link ref={ref} href={finalHref} {...props} />;
  }
);

export default LocalizedLink;


"use client";

import React, { useState } from "react";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { useLanguage } from "@/lib/i18n";

interface WhatsAppButtonProps {
  number?: string;
  defaultMessage?: string;
  label?: string;
}

export function WhatsAppButton({
  number = "+8801700000001",
  defaultMessage = "Hello PropertyDesk, I have an inquiry",
  label,
}: WhatsAppButtonProps) {
  const { locale } = useLanguage();
  const displayLabel = label || (locale === "en" ? "Support" : "সহায়তা");
  const [showTooltip, setShowTooltip] = useState(false);

  const url = buildWhatsAppLink(number, defaultMessage);
  if (!url) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 flex items-center gap-2 group">
      {/* Tooltip showing number */}
      <div
        className={`bg-[#00152F] text-white text-xs px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap transition-all duration-200 pointer-events-none ${
          showTooltip ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"
        }`}
      >
        {label === "সহায়তা" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}: {number}
      </div>

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label === "সহায়তা" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}: ${number}`}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="h-12 min-w-12 px-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
      >
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          stroke="currentColor"
          strokeWidth="0"
          fill="currentColor"
          className="w-6 h-6 fill-current shrink-0"
        >
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.044c.101-.116.433-.506.549-.68.116-.173.232-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-10.416c-4.405 0-7.989 3.584-7.989 7.989 0 1.407.367 2.784 1.066 3.996l-1.134 4.14 4.238-1.111c1.173.64 2.496.977 3.818.977 4.405 0 7.99-3.584 7.99-7.989 0-4.405-3.585-7.99-7.989-7.99z" />
        </svg>
        <span className="text-xs font-semibold hidden sm:inline">{displayLabel}</span>
      </a>
    </div>
  );
}

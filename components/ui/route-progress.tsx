"use client";

import React, { useEffect, useState, useTransition } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * PropertyDesk Ultra-Lightweight Brand Top Route Progress Bar
 * - Under 1.5 KB, zero external dependencies.
 * - Starts immediately on internal link click.
 * - Completes smoothly when pathname or searchParams update.
 * - Respects prefers-reduced-motion.
 */
export function RouteProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  // Finish progress whenever route changes
  useEffect(() => {
    if (!visible) return;
    setProgress(100);
    const timer = setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 250);
    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  // Intercept internal link clicks to start loading bar instantly
  useEffect(() => {
    function handleAnchorClick(e: MouseEvent) {
      if (e.defaultPrevented) return;
      if (e.button !== 0) return; // Only main left click
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // Ignore new tabs

      const target = (e.target as HTMLElement)?.closest("a");
      if (!target || !target.href) return;
      if (target.target && target.target !== "_self") return;
      if (target.hasAttribute("download")) return;

      const href = target.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }

      try {
        const url = new URL(target.href);
        const current = new URL(window.location.href);

        // Same origin and different destination URL
        if (url.origin === current.origin && (url.pathname !== current.pathname || url.search !== current.search)) {
          setVisible(true);
          setProgress(25);
        }
      } catch {
        // Invalid URL, ignore
      }
    }

    document.addEventListener("click", handleAnchorClick, true);
    return () => document.removeEventListener("click", handleAnchorClick, true);
  }, []);

  // Trickle animation while navigating
  useEffect(() => {
    if (!visible || progress >= 90) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 85) return prev;
        const inc = Math.random() * 15;
        return Math.min(prev + inc, 88);
      });
    }, 200);
    return () => clearInterval(interval);
  }, [visible, progress]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[9999] pointer-events-none h-[3px] bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-[#FEBB2B] via-[#F2B01E] to-[#2C5E3B] shadow-[0_0_8px_rgba(254,187,43,0.8)] motion-reduce:transition-none transition-all duration-200 ease-out"
        style={{
          width: `${progress}%`,
          opacity: progress >= 100 ? 0 : 1,
        }}
      />
    </div>
  );
}

export default RouteProgress;


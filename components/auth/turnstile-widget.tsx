"use client";

import { useEffect, useRef } from "react";

interface Props {
  siteKey?: string;
}

export function TurnstileWidget({ siteKey }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const effectiveKey = siteKey || process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!effectiveKey || !containerRef.current) return;

    // Load Turnstile script if not present
    if (!document.getElementById("cf-turnstile-script")) {
      const script = document.createElement("script");
      script.id = "cf-turnstile-script";
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    const interval = setInterval(() => {
      const turnstile = (window as any).turnstile;
      if (turnstile && containerRef.current && containerRef.current.childElementCount === 0) {
        try {
          turnstile.render(containerRef.current, {
            sitekey: effectiveKey,
            theme: "light",
          });
          clearInterval(interval);
        } catch {
          // ignore
        }
      }
    }, 200);

    return () => clearInterval(interval);
  }, [effectiveKey]);

  if (!effectiveKey) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center my-2">
      <div ref={containerRef} className="cf-turnstile" />
    </div>
  );
}


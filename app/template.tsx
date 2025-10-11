"use client";

import React from "react";

/**
 * PropertyDesk Page Template
 * Provides smooth 150ms micro-fade / slide-in transitions between route changes,
 * completely bypassed when prefers-reduced-motion is active.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex-1 flex flex-col w-full animate-route-enter motion-reduce:animate-none">
      {children}
    </div>
  );
}


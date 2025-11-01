"use client";

import React from "react";

export interface ConfirmSubmitButtonProps {
  confirmMessage?: string;
  className?: string;
  title?: string;
  children: React.ReactNode;
}

/**
 * Accessible button for destructive form submissions that prompts for user confirmation.
 */
export function ConfirmSubmitButton({
  confirmMessage = "আপনি কি নিশ্চিত?",
  className = "",
  title,
  children,
}: ConfirmSubmitButtonProps) {
  return (
    <button
      type="submit"
      title={title}
      className={className}
      onClick={(e) => {
        if (!window.confirm(confirmMessage)) {
          e.preventDefault();
        }
      }}
    >
      {children}
    </button>
  );
}

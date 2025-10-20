'use client';

import { type ReactNode, useState } from 'react';

const variantStyles = {
  success: 'border-l-[#1E8E5A] bg-[#E8F8F0] text-[#1E8E5A]',
  warning: 'border-l-[#E39B1B] bg-[#FEF7E8] text-[#B87708]',
  error: 'border-l-[#D64545] bg-[#FCE8E8] text-[#D64545]',
  info: 'border-l-[#2F6FDE] bg-[#EBF3FD] text-[#2F6FDE]',
} as const;

export interface AlertProps {
  variant: keyof typeof variantStyles;
  title?: string;
  children: ReactNode;
  className?: string;
  onDismiss?: () => void;
}

/** Semantic alert box with optional dismiss. */
export function Alert({ variant, title, children, className = '', onDismiss }: AlertProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="alert"
      className={`border-l-4 rounded-[0.25rem] p-4 ${variantStyles[variant]} ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          {title && <p className="text-sm font-semibold mb-1">{title}</p>}
          <div className="text-sm">{children}</div>
        </div>
        {onDismiss && (
          <button
            onClick={() => {
              setDismissed(true);
              onDismiss();
            }}
            className="shrink-0 cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
            aria-label="Dismiss"
          >
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
              <path fillRule="evenodd" d="M3.47 3.47a.75.75 0 011.06 0L8 6.94l3.47-3.47a.75.75 0 111.06 1.06L9.06 8l3.47 3.47a.75.75 0 11-1.06 1.06L8 9.06l-3.47 3.47a.75.75 0 01-1.06-1.06L6.94 8 3.47 4.53a.75.75 0 010-1.06z" clipRule="evenodd" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

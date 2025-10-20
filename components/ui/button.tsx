'use client';

import { type ButtonHTMLAttributes, type ReactNode } from 'react';

const variantStyles = {
  primary: 'bg-[#0f2a4a] text-white hover:bg-[#1a3d62] active:bg-[#0a1f38]',
  secondary: 'bg-[#febb2b] text-[#6d4c00] hover:bg-[#fed95c] active:bg-[#e5a820]',
  outline: 'border border-[#E3E7ED] text-[#131c28] bg-white hover:bg-[#F4F6F9] active:bg-[#e5eeff]',
  ghost: 'text-[#43474e] hover:bg-[#F4F6F9] active:bg-[#e5eeff]',
  danger: 'bg-[#D64545] text-white hover:bg-[#c03030] active:bg-[#a82828]',
} as const;

const sizeStyles = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2.5',
} as const;

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variantStyles;
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  children: ReactNode;
}

/** Primary action button with variant and size options. */
export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center font-medium rounded-[0.25rem] transition-colors cursor-pointer disabled:opacity-50 disabled:pointer-events-none ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  );
}

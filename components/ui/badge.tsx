import { type ReactNode } from 'react';

const variantStyles = {
  default: 'bg-[#e5eeff] text-[#43474e]',
  primary: 'bg-[#0f2a4a] text-white',
  secondary: 'bg-[#febb2b] text-[#6d4c00]',
} as const;

export interface BadgeProps {
  variant?: keyof typeof variantStyles;
  children: ReactNode;
  className?: string;
}

/** Compact pill badge for labels and counts. */
export function Badge({ variant = 'default', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold uppercase ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

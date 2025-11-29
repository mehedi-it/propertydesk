import { type ReactNode } from 'react';

const variantStyles = {
  success: 'bg-[#E8F8F0] text-[#1E8E5A] border-[#A3E5C4]',
  warning: 'bg-[#FEF7E8] text-[#B87708] border-[#FCDDA2]',
  danger: 'bg-[#FCE8E8] text-[#D64545] border-[#F7A8A8]',
  critical: 'bg-[#FCE8E8] text-[#9B1C1C] border-[#F7A8A8]',
  info: 'bg-[#EBF3FD] text-[#2F6FDE] border-[#A4C7FB]',
  violet: 'bg-[#F3EDFD] text-[#7E3AF2] border-[#D2B4F8]',
} as const;

export interface StatusBadgeProps {
  variant: keyof typeof variantStyles;
  children: ReactNode;
  className?: string;
}

/** Semantic status badge with coloured background and border. */
export function StatusBadge({ variant, children, className = '' }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

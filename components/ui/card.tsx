import { type ReactNode } from 'react';

export interface CardProps {
  children: ReactNode;
  className?: string;
}

/** White card container with border and padding. */
export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-white border border-[#E3E7ED] rounded-lg p-6 ${className}`}>
      {children}
    </div>
  );
}

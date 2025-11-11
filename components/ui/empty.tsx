import Link from "next/link";
import { Icon } from "./icon";

export interface EmptyProps {
  title: string;
  description?: string;
  actionText?: string;
  actionHref?: string;
  onAction?: () => void;
  icon?: string;
  className?: string;
}

/** Empty state placeholder with icon, 2-line explanation, and primary action button */
export function Empty({
  title,
  description,
  actionText,
  actionHref,
  onAction,
  icon,
  className = "",
}: EmptyProps) {
  return (
    <div className={`flex flex-col items-center justify-center py-16 px-4 text-center ${className}`}>
      <div className="w-14 h-14 rounded-full bg-[#F4F6F9] border border-[#E3E7ED] flex items-center justify-center text-[#566171] mb-4">
        {icon ? (
          <Icon name={icon} className="text-3xl" />
        ) : (
          <svg className="w-8 h-8 text-[#74777F]" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="12" y="8" width="40" height="48" rx="4" />
            <line x1="22" y1="22" x2="42" y2="22" />
            <line x1="22" y1="30" x2="38" y2="30" />
            <line x1="22" y1="38" x2="34" y2="38" />
          </svg>
        )}
      </div>
      <h3 className="text-base font-semibold text-[#1B2430]">{title}</h3>
      {description && <p className="text-sm text-[#566171] mt-1 max-w-sm">{description}</p>}
      {actionText && actionHref && (
        <Link
          href={actionHref}
          className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2C5E3B] hover:bg-[#1E4329] text-white text-sm font-semibold shadow-xs transition-colors"
        >
          {actionText}
        </Link>
      )}
      {actionText && !actionHref && onAction && (
        <button
          onClick={onAction}
          className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2C5E3B] hover:bg-[#1E4329] text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
        >
          {actionText}
        </button>
      )}
    </div>
  );
}

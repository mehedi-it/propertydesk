'use client';

import { StatusBadge } from './status-badge';
import { useLanguage } from '@/lib/i18n';
import { toBengaliDigits } from '@/lib/format';

const accentColors = {
  industrial: '#0F2A4A',
  'developer-land': '#F2B01E',
  commercial: '#2F6FDE',
  agricultural: '#1E8E5A',
  residential: '#7E3AF2',
} as const;

export interface PropertyCardProps {
  listingId: string;
  autoLabel: string;
  area: string;
  price: string;
  ratePerUnit: string;
  category: keyof typeof accentColors;
  isVerified?: boolean;
  isNegotiable?: boolean;
  className?: string;
  onClick?: () => void;
}

/** Text-only property card with category accent stripe. */
export function PropertyCard({
  listingId,
  autoLabel,
  area,
  price,
  ratePerUnit,
  category,
  isVerified,
  isNegotiable,
  className = '',
  onClick,
}: PropertyCardProps) {
  const { locale } = useLanguage();
  const displayPrice = locale === 'bn' ? toBengaliDigits(price) : price;
  const displayRate = locale === 'bn' ? toBengaliDigits(ratePerUnit) : ratePerUnit;
  const displayLabel = locale === 'bn' ? toBengaliDigits(autoLabel) : autoLabel;

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); } : undefined}
      className={`relative bg-white border border-[#E3E7ED] rounded-[0.25rem] pl-5 pr-4 py-4 ${onClick ? 'cursor-pointer hover:bg-[#F8FAFC] transition-colors' : ''} ${className}`}
    >
      {/* Accent stripe */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[5px] rounded-l-[0.25rem]"
        style={{ backgroundColor: accentColors[category] }}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-[#566171] font-medium">{listingId}</p>
          <p className="text-sm font-semibold text-[#1B2430] mt-0.5 truncate">{displayLabel}</p>
          <p className="text-xs text-[#566171] mt-1">{area}</p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-sm font-bold text-[#1B2430]">{displayPrice}</p>
          <p className="text-xs text-[#566171]">{displayRate}</p>
        </div>
      </div>

      {(isVerified || isNegotiable) && (
        <div className="flex items-center gap-2 mt-3">
          {isVerified && <StatusBadge variant="success">{locale === 'en' ? 'Verified' : 'যাচাইকৃত'}</StatusBadge>}
          {isNegotiable && <StatusBadge variant="info">{locale === 'en' ? 'Negotiable' : 'আলোচনা সাপেক্ষ'}</StatusBadge>}
        </div>
      )}
    </div>
  );
}

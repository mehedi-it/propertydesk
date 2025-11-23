'use client';

import { Button } from './button';
import { useLanguage } from '@/lib/i18n';
import { toBengaliDigits } from '@/lib/format';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

/** Page navigation with prev/next and numbered pages. */
export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const { locale } = useLanguage();
  if (totalPages <= 1) return null;

  const pages = generatePageNumbers(currentPage, totalPages);

  return (
    <nav className="flex items-center justify-center gap-1" aria-label="Pagination">
      <Button
        variant="outline"
        size="sm"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
      >
        <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
          <path fillRule="evenodd" d="M10.53 3.47a.75.75 0 010 1.06L7.06 8l3.47 3.47a.75.75 0 11-1.06 1.06l-4-4a.75.75 0 010-1.06l4-4a.75.75 0 011.06 0z" clipRule="evenodd" />
        </svg>
      </Button>

      {pages.map((p, i) =>
        p === '...' ? (
          <span key={`ellipsis-${i}`} className="px-2 text-sm text-[#566171]">
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p as number)}
            className={`h-8 w-8 rounded-[0.25rem] text-sm font-medium transition-colors cursor-pointer ${
              p === currentPage
                ? 'bg-[#0f2a4a] text-white'
                : 'text-[#1B2430] hover:bg-[#F4F6F9]'
            }`}
          >
            {locale === 'bn' ? toBengaliDigits(p) : p}
          </button>
        ),
      )}

      <Button
        variant="outline"
        size="sm"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
      >
        <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
          <path fillRule="evenodd" d="M5.47 12.53a.75.75 0 010-1.06L8.94 8 5.47 4.53a.75.75 0 011.06-1.06l4 4a.75.75 0 010 1.06l-4 4a.75.75 0 01-1.06 0z" clipRule="evenodd" />
        </svg>
      </Button>
    </nav>
  );
}

function generatePageNumbers(current: number, total: number): (number | '...')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages: (number | '...')[] = [1];

  if (current > 3) pages.push('...');

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) pages.push(i);

  if (current < total - 2) pages.push('...');

  pages.push(total);

  return pages;
}

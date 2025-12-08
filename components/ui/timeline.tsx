export interface TimelineItem {
  title: string;
  description?: string;
  date?: string;
  status?: 'completed' | 'active' | 'pending';
}

export interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

const dotStyles = {
  completed: 'bg-[#1E8E5A] border-[#1E8E5A]',
  active: 'bg-[#0f2a4a] border-[#0f2a4a]',
  pending: 'bg-[#E3E7ED] border-[#C4C6CF]',
} as const;

/** Vertical timeline with status dots. */
export function Timeline({ items, className = '' }: TimelineProps) {
  return (
    <div className={`relative ${className}`}>
      {items.map((item, i) => {
        const status = item.status || 'pending';
        const isLast = i === items.length - 1;
        return (
          <div key={i} className="relative flex gap-4 pb-6 last:pb-0">
            {/* Line */}
            {!isLast && (
              <div className="absolute left-[7px] top-4 bottom-0 w-px bg-[#E3E7ED]" />
            )}
            {/* Dot */}
            <div className={`relative z-10 mt-1 w-[15px] h-[15px] rounded-full border-2 shrink-0 ${dotStyles[status]}`} />
            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#1B2430]">{item.title}</p>
              {item.description && (
                <p className="text-xs text-[#566171] mt-0.5">{item.description}</p>
              )}
              {item.date && (
                <p className="text-xs text-[#74777f] mt-0.5">{item.date}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

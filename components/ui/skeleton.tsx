export interface SkeletonProps {
  className?: string;
}

/** Animated loading placeholder. */
export function Skeleton({ className = '' }: SkeletonProps) {
  return <div className={`bg-[#E3E7ED] animate-pulse rounded ${className}`} />;
}

/** Full-width skeleton row. */
export function SkeletonRow({ className = '' }: SkeletonProps) {
  return <Skeleton className={`w-full h-10 ${className}`} />;
}

/** Full-width skeleton card. */
export function SkeletonCard({ className = '' }: SkeletonProps) {
  return <Skeleton className={`w-full h-32 rounded-lg ${className}`} />;
}

export default function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-dark-600/50 ${className}`}
      role="status"
      aria-label="Cargando..."
    />
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="bg-dark-700/50 rounded-xl overflow-hidden border border-dark-500/20">
      <Skeleton className="aspect-[3/4] rounded-none" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-6 w-1/3" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  )
}

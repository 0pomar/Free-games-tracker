export function GameCardSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden border border-border-subtle bg-bg-card animate-pulse">
      {/* Thumbnail */}
      <div className="aspect-[16/9] bg-bg-elevated relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <div className="h-5 bg-bg-elevated rounded-lg w-3/4" />
        {/* Description */}
        <div className="space-y-2">
          <div className="h-3.5 bg-bg-elevated rounded-lg w-full" />
          <div className="h-3.5 bg-bg-elevated rounded-lg w-4/5" />
        </div>
        {/* Genres */}
        <div className="flex gap-2">
          <div className="h-5 w-16 bg-bg-elevated rounded-full" />
          <div className="h-5 w-20 bg-bg-elevated rounded-full" />
        </div>
        {/* Price row */}
        <div className="flex items-center justify-between pt-3 border-t border-border-subtle">
          <div className="h-6 w-16 bg-bg-elevated rounded-lg" />
          <div className="h-8 w-20 bg-bg-elevated rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function GameSkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <GameCardSkeleton key={i} />
      ))}
    </div>
  );
}

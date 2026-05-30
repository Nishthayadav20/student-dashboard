export function SkeletonCard({ className = "" }: { className?: string }) {
  return (
    <div 
      className={`animate-pulse bg-card/50 rounded-xl ${className}`}
      aria-hidden="true"
    />
  );
}

export function SkeletonGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
      <SkeletonCard className="h-48 lg:col-span-2" />
      <SkeletonCard className="h-48" />
      <SkeletonCard className="h-32" />
      <SkeletonCard className="h-32" />
      <SkeletonCard className="h-32" />
      <SkeletonCard className="h-32" />
    </div>
  );
}

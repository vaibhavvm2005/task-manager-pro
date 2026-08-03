const Skeleton = ({ className = '' }) => (
  <div className={`animate-pulse rounded-xl bg-panel2/80 shimmer-bg ${className}`} />
);

export const TaskCardSkeleton = () => (
  <div className="flex items-center gap-4 rounded-2xl border border-border/80 bg-panel/60 p-4 backdrop-blur-md">
    <Skeleton className="h-6 w-6 rounded-lg shrink-0" />
    <div className="flex-1 space-y-2">
      <div className="flex items-center gap-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-12 rounded-full" />
      </div>
      <Skeleton className="h-3 w-1/4" />
    </div>
    <Skeleton className="h-8 w-8 rounded-xl shrink-0" />
    <Skeleton className="h-8 w-8 rounded-xl shrink-0" />
  </div>
);

export const KanbanSkeleton = () => (
  <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
    {[1, 2, 3].map((col) => (
      <div key={col} className="rounded-3xl border border-border/70 bg-panel/40 p-4 space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-border/50">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-5 w-6 rounded-full" />
        </div>
        <div className="space-y-3 pt-2">
          {[1, 2].map((card) => (
            <div key={card} className="rounded-2xl border border-border/60 bg-panel2/70 p-4 space-y-3">
              <Skeleton className="h-4 w-3/4" />
              <div className="flex justify-between items-center pt-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-5 w-14 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default Skeleton;

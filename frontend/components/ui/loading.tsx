import { cn } from "@/lib/utils";

export function LoadingSpinner({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-spin rounded-full h-6 w-6 border-2 border-primary border-t-transparent",
        className
      )}
    />
  );
}

export function TableSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center space-x-4 p-4">
          <div className="h-4 bg-muted rounded w-1/4 animate-pulse" />
          <div className="h-4 bg-muted rounded w-1/2 animate-pulse" />
          <div className="h-4 bg-muted rounded w-1/6 animate-pulse" />
          <div className="h-4 bg-muted rounded w-1/8 animate-pulse" />
          <div className="h-4 bg-muted rounded w-1/12 animate-pulse" />
        </div>
      ))}
    </div>
  );
}

export function PageLoading() {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="h-8 bg-muted rounded w-48 animate-pulse mb-2" />
            <div className="h-4 bg-muted rounded w-64 animate-pulse" />
          </div>
          <div className="h-10 bg-muted rounded w-24 animate-pulse" />
        </div>

        <div className="rounded-lg border bg-card p-6">
          <TableSkeleton />
        </div>
      </div>
    </div>
  );
}
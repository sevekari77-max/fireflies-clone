import { Skeleton } from "@/components/ui/skeleton";

export function MeetingCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-xl p-5 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <Skeleton className="h-5 w-2/3 rounded" />
        <Skeleton className="h-5 w-20 rounded-full" />
      </div>
      <div className="flex gap-4">
        <Skeleton className="h-4 w-20 rounded" />
        <Skeleton className="h-4 w-14 rounded" />
        <Skeleton className="h-4 w-24 rounded" />
      </div>
      <div className="space-y-1.5">
        <Skeleton className="h-3.5 w-full rounded" />
        <Skeleton className="h-3.5 w-4/5 rounded" />
      </div>
      <div className="flex items-center justify-between pt-1">
        <div className="flex -space-x-1.5">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="w-6 h-6 rounded-full border-2 border-background" />
          ))}
        </div>
      </div>
    </div>
  );
}

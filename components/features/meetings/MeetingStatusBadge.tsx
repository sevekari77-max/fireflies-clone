import { cn } from "@/lib/utils";
import type { MeetingStatus } from "@/types";

const STATUS_CONFIG: Record<
  MeetingStatus,
  { label: string; className: string }
> = {
  completed: {
    label: "Completed",
    className: "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-900",
  },
  processing: {
    label: "Processing",
    className: "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-900",
  },
  scheduled: {
    label: "Scheduled",
    className: "bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-950 dark:text-blue-400 dark:border-blue-900",
  },
};

interface MeetingStatusBadgeProps {
  status: MeetingStatus;
  className?: string;
}

export function MeetingStatusBadge({ status, className }: MeetingStatusBadgeProps) {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG.completed;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border",
        config.className,
        className
      )}
    >
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full",
          status === "completed" && "bg-emerald-500",
          status === "processing" && "bg-amber-500 animate-pulse",
          status === "scheduled" && "bg-blue-500"
        )}
      />
      {config.label}
    </span>
  );
}

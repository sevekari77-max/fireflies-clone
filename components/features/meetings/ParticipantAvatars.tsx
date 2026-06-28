import { getInitials } from "@/lib/utils";
import type { Participant } from "@/types";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface ParticipantAvatarsProps {
  participants: Participant[];
  max?: number;
  size?: "sm" | "md";
}

export function ParticipantAvatars({
  participants,
  max = 4,
  size = "sm",
}: ParticipantAvatarsProps) {
  const visible = participants.slice(0, max);
  const overflow = participants.length - max;
  const dim = size === "sm" ? "w-6 h-6 text-[10px]" : "w-8 h-8 text-xs";

  return (
    <TooltipProvider>
      <div className="flex items-center -space-x-1.5">
        {visible.map((p) => (
          <Tooltip key={p.id}>
            <TooltipTrigger asChild>
              <div
                className={`${dim} rounded-full border-2 border-background flex items-center justify-center font-semibold flex-shrink-0 cursor-default`}
                style={{
                  backgroundColor: p.avatar_color || "#6366f1",
                  color: "#fff",
                }}
              >
                {getInitials(p.name)}
              </div>
            </TooltipTrigger>
            <TooltipContent side="top">{p.name}</TooltipContent>
          </Tooltip>
        ))}
        {overflow > 0 && (
          <div
            className={`${dim} rounded-full border-2 border-background bg-muted flex items-center justify-center font-semibold text-muted-foreground flex-shrink-0`}
          >
            +{overflow}
          </div>
        )}
      </div>
    </TooltipProvider>
  );
}

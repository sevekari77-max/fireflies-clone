"use client";
import Link from "next/link";
import { Calendar, Clock, Users, ChevronRight, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDate, formatDuration } from "@/lib/utils";
import type { Meeting } from "@/types";
import { MeetingStatusBadge } from "./MeetingStatusBadge";
import { ParticipantAvatars } from "./ParticipantAvatars";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface MeetingCardProps {
  meeting: Meeting;
  onEdit: (meeting: Meeting) => void;
  onDelete: (meeting: Meeting) => void;
}

export function MeetingCard({ meeting, onEdit, onDelete }: MeetingCardProps) {
  return (
    <div className="group relative bg-card border border-border rounded-xl p-5 hover:shadow-md hover:border-primary/20 transition-all duration-200">
      {/* Header row */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <Link
            href={`/meetings/${meeting.id}`}
            className="block hover:text-primary transition-colors"
          >
            <h3 className="font-semibold text-[15px] text-foreground leading-snug truncate group-hover:text-primary transition-colors">
              {meeting.title}
            </h3>
          </Link>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <MeetingStatusBadge status={meeting.status} />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground"
                onClick={(e) => e.stopPropagation()}
              >
                <MoreHorizontal size={15} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(meeting);
                }}
              >
                <Pencil size={14} className="mr-2" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(meeting);
                }}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 size={14} className="mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Meta row */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3 text-[13px] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Calendar size={13} />
          {formatDate(meeting.date)}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock size={13} />
          {formatDuration(meeting.duration)}
        </span>
        <span className="flex items-center gap-1.5">
          <Users size={13} />
          {meeting.participants.length} participants
        </span>
      </div>

      {/* Preview */}
      {meeting.preview && (
        <p className="text-[13px] text-muted-foreground leading-relaxed line-clamp-2 mb-4">
          {meeting.preview}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between">
        <ParticipantAvatars participants={meeting.participants} max={5} size="sm" />
        <Link
          href={`/meetings/${meeting.id}`}
          className="flex items-center gap-1 text-[13px] text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity hover:gap-2 transition-all duration-150"
        >
          View details <ChevronRight size={13} />
        </Link>
      </div>
    </div>
  );
}

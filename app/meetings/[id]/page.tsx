"use client";
import { useParams, useRouter } from "next/navigation";
import { useState, useCallback, useEffect, useRef } from "react";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Users,
  Pencil,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { AudioPlayer } from "@/components/features/player/AudioPlayer";
import { TranscriptViewer } from "@/components/features/transcript/TranscriptViewer";
import { SummaryPanel } from "@/components/features/summary/SummaryPanel";
import { MeetingStatusBadge } from "@/components/features/meetings/MeetingStatusBadge";
import { ParticipantAvatars } from "@/components/features/meetings/ParticipantAvatars";
import { EditMeetingDialog } from "@/components/features/meetings/EditMeetingDialog";
import { DeleteMeetingDialog } from "@/components/features/meetings/DeleteMeetingDialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useMeeting } from "@/hooks/useMeeting";
import { formatDate, formatDuration, formatFullDate } from "@/lib/utils";
import type { MeetingDetail } from "@/types";

export default function MeetingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { meeting, setMeeting, loading, error } = useMeeting(Number(id));

  // Simulated audio player state
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  // Simulate audio playback
  useEffect(() => {
    if (isPlaying && meeting) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((t) => {
          const next = t + 0.5;
          if (next >= meeting.duration) {
            setIsPlaying(false);
            return 0;
          }
          return next;
        });
      }, 500);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, meeting]);

  const handleSeek = useCallback((time: number) => {
    setCurrentTime(time);
  }, []);

  const handlePlayPause = () => setIsPlaying((p) => !p);

  if (error) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center h-full text-center">
          <p className="text-destructive font-medium mb-2">Failed to load meeting</p>
          <p className="text-sm text-muted-foreground mb-4">{error}</p>
          <Button variant="outline" asChild>
            <Link href="/">Back to meetings</Link>
          </Button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="flex flex-col h-full overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center gap-4 px-6 py-3 border-b border-border flex-shrink-0 bg-background">
          <Button variant="ghost" size="sm" asChild className="gap-1.5 text-muted-foreground">
            <Link href="/">
              <ArrowLeft size={15} />
              Meetings
            </Link>
          </Button>

          <div className="flex-1 min-w-0">
            {loading ? (
              <Skeleton className="h-5 w-64 rounded" />
            ) : meeting ? (
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="font-semibold text-[15px] truncate">{meeting.title}</h2>
                <MeetingStatusBadge status={meeting.status} />
              </div>
            ) : null}

            {!loading && meeting && (
              <div className="flex items-center gap-4 mt-0.5 text-[12px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar size={11} />
                  {formatDate(meeting.date)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={11} />
                  {formatDuration(meeting.duration)}
                </span>
                <span className="flex items-center gap-1">
                  <Users size={11} />
                  {meeting.participants.length} participants
                </span>
                <ParticipantAvatars participants={meeting.participants} max={5} size="sm" />
              </div>
            )}
          </div>

          {!loading && meeting && (
            <div className="flex items-center gap-2 flex-shrink-0">
              <Button
                variant="outline"
                size="sm"
                className="h-8 text-xs gap-1.5"
                onClick={() => setEditOpen(true)}
              >
                <Pencil size={12} />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 text-xs gap-1.5 text-destructive hover:text-destructive hover:border-destructive/50"
                onClick={() => setDeleteOpen(true)}
              >
                <Trash2 size={12} />
                Delete
              </Button>
            </div>
          )}
        </div>

        {/* Three-column layout */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left: Transcript */}
          <div className="flex flex-col w-0 flex-1 min-w-0 border-r border-border">
            {/* Audio Player */}
            <div className="px-4 py-3 border-b border-border flex-shrink-0">
              {loading ? (
                <div className="space-y-2">
                  <Skeleton className="h-14 w-full rounded-lg" />
                  <Skeleton className="h-2 w-full rounded" />
                  <Skeleton className="h-8 w-32 rounded mx-auto" />
                </div>
              ) : meeting ? (
                <AudioPlayer
                  currentTime={currentTime}
                  duration={meeting.duration}
                  onTimeChange={handleSeek}
                  isPlaying={isPlaying}
                  onPlayPause={handlePlayPause}
                  meetingTitle={meeting.title}
                />
              ) : null}
            </div>

            {/* Transcript */}
            <div className="flex-1 overflow-hidden">
              {loading ? (
                <div className="p-4 space-y-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="flex gap-3">
                      <Skeleton className="w-7 h-7 rounded-full flex-shrink-0" />
                      <div className="flex-1 space-y-1.5">
                        <Skeleton className="h-3 w-24 rounded" />
                        <Skeleton className="h-3.5 w-full rounded" />
                        <Skeleton className="h-3.5 w-4/5 rounded" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : meeting ? (
                <TranscriptViewer
                  segments={meeting.transcript_segments}
                  currentTime={currentTime}
                  onSeek={handleSeek}
                />
              ) : null}
            </div>
          </div>

          {/* Right: AI Summary Panel */}
          <div className="w-80 xl:w-96 flex-shrink-0 flex flex-col overflow-hidden">
            {loading ? (
              <div className="p-4 space-y-3">
                <Skeleton className="h-6 w-32 rounded" />
                <Skeleton className="h-4 w-full rounded" />
                <Skeleton className="h-4 w-4/5 rounded" />
                <Skeleton className="h-4 w-3/4 rounded" />
                <Skeleton className="h-4 w-full rounded" />
              </div>
            ) : meeting ? (
              <SummaryPanel
                meeting={meeting}
                onSeek={handleSeek}
                onMeetingChange={setMeeting}
              />
            ) : null}
          </div>
        </div>
      </div>

      {/* Dialogs */}
      {meeting && (
        <>
          <EditMeetingDialog
            meeting={meeting}
            open={editOpen}
            onOpenChange={setEditOpen}
            onUpdated={(updated) => setMeeting(updated)}
          />
          <DeleteMeetingDialog
            meeting={meeting}
            open={deleteOpen}
            onOpenChange={setDeleteOpen}
            onDeleted={() => router.push("/")}
          />
        </>
      )}
    </AppShell>
  );
}

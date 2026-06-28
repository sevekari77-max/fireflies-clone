"use client";
import { useState } from "react";
import { Search, Mic2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { MeetingCard } from "@/components/features/meetings/MeetingCard";
import { EditMeetingDialog } from "@/components/features/meetings/EditMeetingDialog";
import { DeleteMeetingDialog } from "@/components/features/meetings/DeleteMeetingDialog";
import { Input } from "@/components/ui/input";
import { useMeetings } from "@/hooks/useMeetings";
import type { Meeting, MeetingDetail } from "@/types";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [editMeeting, setEditMeeting] = useState<Meeting | null>(null);
  const [deleteMeeting, setDeleteMeeting] = useState<Meeting | null>(null);
  const { meetings, loading, reload } = useMeetings({ search: query, sort: "newest" });

  return (
    <AppShell title="Search">
      <div className="max-w-4xl mx-auto px-6 py-6">
        <h1 className="text-2xl font-bold mb-2">Search</h1>
        <p className="text-muted-foreground text-sm mb-6">
          Search across all your meetings, transcripts, and notes.
        </p>

        <div className="relative mb-6">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search meetings, transcripts, participants..."
            className="pl-11 h-12 text-base rounded-xl"
          />
        </div>

        {query && (
          <p className="text-sm text-muted-foreground mb-4">
            {loading ? "Searching..." : `${meetings.length} result${meetings.length !== 1 ? "s" : ""} for "${query}"`}
          </p>
        )}

        {!query && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-4">
              <Search size={24} className="text-muted-foreground/50" />
            </div>
            <p className="text-sm text-muted-foreground">
              Type to search across all meetings and transcripts
            </p>
          </div>
        )}

        {query && !loading && meetings.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Mic2 size={32} className="text-muted-foreground/30 mb-3" />
            <p className="font-medium mb-1">No results found</p>
            <p className="text-sm text-muted-foreground">
              Try different keywords or check the spelling
            </p>
          </div>
        )}

        {meetings.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {meetings.map((meeting) => (
              <MeetingCard
                key={meeting.id}
                meeting={meeting}
                onEdit={setEditMeeting}
                onDelete={setDeleteMeeting}
              />
            ))}
          </div>
        )}
      </div>

      <EditMeetingDialog
        meeting={editMeeting}
        open={!!editMeeting}
        onOpenChange={(o) => !o && setEditMeeting(null)}
        onUpdated={() => reload()}
      />
      <DeleteMeetingDialog
        meeting={deleteMeeting}
        open={!!deleteMeeting}
        onOpenChange={(o) => !o && setDeleteMeeting(null)}
        onDeleted={() => reload()}
      />
    </AppShell>
  );
}

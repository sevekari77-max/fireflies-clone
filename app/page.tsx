"use client";
import { useState, useCallback } from "react";
import { Plus, Search, SortAsc, SortDesc, Mic2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { MeetingCard } from "@/components/features/meetings/MeetingCard";
import { MeetingCardSkeleton } from "@/components/features/meetings/MeetingCardSkeleton";
import { CreateMeetingDialog } from "@/components/features/meetings/CreateMeetingDialog";
import { EditMeetingDialog } from "@/components/features/meetings/EditMeetingDialog";
import { DeleteMeetingDialog } from "@/components/features/meetings/DeleteMeetingDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMeetings } from "@/hooks/useMeetings";
import type { Meeting, MeetingDetail, MeetingFilters, SortOrder } from "@/types";

export default function MeetingsPage() {
  const [filters, setFilters] = useState<MeetingFilters>({
    search: "",
    sort: "newest",
  });
  const [searchInput, setSearchInput] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [editMeeting, setEditMeeting] = useState<Meeting | null>(null);
  const [deleteMeeting, setDeleteMeeting] = useState<Meeting | null>(null);

  const { meetings, loading, reload } = useMeetings(filters);

  const handleSearch = useCallback((val: string) => {
    setSearchInput(val);
    setFilters((f) => ({ ...f, search: val }));
  }, []);

  const handleSort = (sort: SortOrder) => {
    setFilters((f) => ({ ...f, sort }));
  };

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Meetings</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {loading ? "Loading..." : `${meetings.length} meeting${meetings.length !== 1 ? "s" : ""}`}
            </p>
          </div>
          <Button onClick={() => setCreateOpen(true)} className="gap-2">
            <Plus size={16} />
            New Meeting
          </Button>
        </div>

        {/* Filters bar */}
        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              value={searchInput}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search meetings..."
              className="pl-9 h-9"
            />
          </div>

          <Select
            value={filters.sort}
            onValueChange={(v) => handleSort(v as SortOrder)}
          >
            <SelectTrigger className="w-36 h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">
                <span className="flex items-center gap-2">
                  <SortDesc size={13} />
                  Newest first
                </span>
              </SelectItem>
              <SelectItem value="oldest">
                <span className="flex items-center gap-2">
                  <SortAsc size={13} />
                  Oldest first
                </span>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <MeetingCardSkeleton key={i} />
            ))}
          </div>
        ) : meetings.length === 0 ? (
          <EmptyState
            hasSearch={!!filters.search}
            onClear={() => handleSearch("")}
            onNew={() => setCreateOpen(true)}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {meetings.map((meeting) => (
              <MeetingCard
                key={meeting.id}
                meeting={meeting}
                onEdit={(m) => setEditMeeting(m)}
                onDelete={(m) => setDeleteMeeting(m)}
              />
            ))}
          </div>
        )}
      </div>

      <CreateMeetingDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        onCreated={() => reload()}
      />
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

function EmptyState({
  hasSearch,
  onClear,
  onNew,
}: {
  hasSearch: boolean;
  onClear: () => void;
  onNew: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
        <Mic2 size={28} className="text-muted-foreground/50" />
      </div>
      {hasSearch ? (
        <>
          <h3 className="text-base font-semibold mb-1">No meetings found</h3>
          <p className="text-sm text-muted-foreground mb-4">
            No meetings match your search. Try different keywords.
          </p>
          <Button variant="outline" onClick={onClear}>
            Clear search
          </Button>
        </>
      ) : (
        <>
          <h3 className="text-base font-semibold mb-1">No meetings yet</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Add your first meeting to get started.
          </p>
          <Button onClick={onNew}>
            <Plus size={14} className="mr-2" />
            New Meeting
          </Button>
        </>
      )}
    </div>
  );
}

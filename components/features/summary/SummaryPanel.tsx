"use client";
import { useState } from "react";
import { toast } from "sonner";
import {
  Sparkles,
  ListTodo,
  AlignLeft,
  Hash,
  Plus,
  ChevronDown,
  ChevronUp,
  Download,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatTimestamp } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ActionItemRow } from "./ActionItemRow";
import { createActionItem, updateActionItem, deleteActionItem } from "@/services/api";
import type { ActionItem, Summary, Topic, MeetingDetail } from "@/types";

interface SummaryPanelProps {
  meeting: MeetingDetail;
  onSeek: (time: number) => void;
  onMeetingChange: (meeting: MeetingDetail) => void;
}

export function SummaryPanel({
  meeting,
  onSeek,
  onMeetingChange,
}: SummaryPanelProps) {
  const [newItemText, setNewItemText] = useState("");
  const [addingItem, setAddingItem] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);

  const actionItems = meeting.action_items;
  const completed = actionItems.filter((a) => a.completed);
  const pending = actionItems.filter((a) => !a.completed);

  const handleAddItem = async () => {
    if (!newItemText.trim()) return;
    setLoadingAction(true);
    try {
      const item = await createActionItem({
        meeting_id: meeting.id,
        text: newItemText.trim(),
      });
      onMeetingChange({
        ...meeting,
        action_items: [...meeting.action_items, item],
      });
      setNewItemText("");
      setAddingItem(false);
      toast.success("Action item added");
    } catch {
      toast.error("Failed to add action item");
    } finally {
      setLoadingAction(false);
    }
  };

  const handleToggleComplete = async (id: number, completed: boolean) => {
    try {
      const updated = await updateActionItem(id, { completed });
      onMeetingChange({
        ...meeting,
        action_items: meeting.action_items.map((a) =>
          a.id === id ? updated : a
        ),
      });
    } catch {
      toast.error("Failed to update action item");
    }
  };

  const handleEdit = async (id: number, text: string, assignee: string) => {
    try {
      const updated = await updateActionItem(id, {
        text,
        assignee: assignee || undefined,
      });
      onMeetingChange({
        ...meeting,
        action_items: meeting.action_items.map((a) =>
          a.id === id ? updated : a
        ),
      });
      toast.success("Action item updated");
    } catch {
      toast.error("Failed to update action item");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteActionItem(id);
      onMeetingChange({
        ...meeting,
        action_items: meeting.action_items.filter((a) => a.id !== id),
      });
      toast.success("Action item deleted");
    } catch {
      toast.error("Failed to delete action item");
    }
  };

  const handleExportMarkdown = () => {
    const lines: string[] = [];
    lines.push(`# ${meeting.title}\n`);
    lines.push(`**Date:** ${new Date(meeting.date).toLocaleDateString()}\n`);
    lines.push(`**Participants:** ${meeting.participants.map((p) => p.name).join(", ")}\n`);
    if (meeting.summary) {
      lines.push(`\n## Summary\n\n${meeting.summary.content}\n`);
    }
    if (meeting.topics.length > 0) {
      lines.push(`\n## Topics\n`);
      meeting.topics.forEach((t, i) => {
        lines.push(`${i + 1}. ${t.title}${t.start_time !== null ? ` (${formatTimestamp(t.start_time)})` : ""}`);
      });
    }
    if (actionItems.length > 0) {
      lines.push(`\n## Action Items\n`);
      actionItems.forEach((a) => {
        lines.push(`- [${a.completed ? "x" : " "}] ${a.text}${a.assignee ? ` — @${a.assignee}` : ""}`);
      });
    }
    const blob = new Blob([lines.join("\n")], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${meeting.title.replace(/[^a-z0-9]/gi, "_")}.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Summary exported as Markdown");
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-primary" />
          <span className="font-semibold text-sm">AI Notes</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 text-xs text-muted-foreground"
          onClick={handleExportMarkdown}
        >
          <Download size={12} className="mr-1.5" />
          Export .md
        </Button>
      </div>

      <Tabs defaultValue="summary" className="flex flex-col flex-1 overflow-hidden">
        <TabsList className="mx-4 my-2 h-8 flex-shrink-0 grid grid-cols-4 bg-muted/50">
          <TabsTrigger value="summary" className="text-xs gap-1">
            <AlignLeft size={12} />
            Summary
          </TabsTrigger>
          <TabsTrigger value="topics" className="text-xs gap-1">
            <Hash size={12} />
            Topics
          </TabsTrigger>
          <TabsTrigger value="actions" className="text-xs gap-1">
            <ListTodo size={12} />
            Tasks
            {pending.length > 0 && (
              <span className="ml-0.5 bg-primary text-primary-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {pending.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="outline" className="text-xs gap-1">
            <AlignLeft size={12} />
            Outline
          </TabsTrigger>
        </TabsList>

        {/* Summary Tab */}
        <TabsContent
          value="summary"
          className="flex-1 overflow-y-auto scrollbar-thin px-4 pb-4 mt-0"
        >
          {meeting.summary ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2 py-2">
                <Sparkles size={14} className="text-primary" />
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  AI-Generated Summary
                </span>
              </div>
              <p className="text-[13px] leading-relaxed text-foreground">
                {meeting.summary.content}
              </p>
            </div>
          ) : (
            <EmptyState
              icon={<Sparkles size={28} className="text-muted-foreground/40" />}
              title="No summary yet"
              description="AI summary will appear here once the meeting is processed."
            />
          )}
        </TabsContent>

        {/* Topics Tab */}
        <TabsContent
          value="topics"
          className="flex-1 overflow-y-auto scrollbar-thin px-4 pb-4 mt-0"
        >
          {meeting.topics.length > 0 ? (
            <div className="space-y-1 pt-2">
              {meeting.topics.map((topic, idx) => (
                <button
                  key={topic.id}
                  onClick={() => topic.start_time !== null && onSeek(topic.start_time)}
                  className={cn(
                    "w-full flex items-center gap-3 p-2.5 rounded-lg text-left transition-colors",
                    topic.start_time !== null
                      ? "hover:bg-muted/60 cursor-pointer"
                      : "cursor-default"
                  )}
                >
                  <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="flex-1 text-[13px] font-medium">{topic.title}</span>
                  {topic.start_time !== null && (
                    <span className="text-[11px] text-muted-foreground font-mono flex items-center gap-1">
                      <Clock size={10} />
                      {formatTimestamp(topic.start_time)}
                    </span>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<Hash size={28} className="text-muted-foreground/40" />}
              title="No topics"
              description="Topics will be extracted from the transcript."
            />
          )}
        </TabsContent>

        {/* Action Items Tab */}
        <TabsContent
          value="actions"
          className="flex-1 overflow-y-auto scrollbar-thin px-4 pb-4 mt-0"
        >
          <div className="pt-2 space-y-1">
            {/* Add new item */}
            {addingItem ? (
              <div className="flex gap-2 mb-3">
                <Input
                  value={newItemText}
                  onChange={(e) => setNewItemText(e.target.value)}
                  placeholder="Describe the action item..."
                  className="text-sm h-8 flex-1"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleAddItem();
                    if (e.key === "Escape") {
                      setAddingItem(false);
                      setNewItemText("");
                    }
                  }}
                />
                <Button
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={handleAddItem}
                  disabled={loadingAction}
                >
                  Add
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 px-2"
                  onClick={() => {
                    setAddingItem(false);
                    setNewItemText("");
                  }}
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="w-full h-8 text-xs mb-3 border-dashed"
                onClick={() => setAddingItem(true)}
              >
                <Plus size={12} className="mr-1.5" />
                Add action item
              </Button>
            )}

            {/* Pending items */}
            {pending.length > 0 && (
              <div className="space-y-0.5">
                {pending.map((item) => (
                  <ActionItemRow
                    key={item.id}
                    item={item}
                    onToggleComplete={handleToggleComplete}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}

            {/* Completed items */}
            {completed.length > 0 && (
              <div className="mt-4">
                <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1 px-2.5">
                  Completed ({completed.length})
                </p>
                <div className="space-y-0.5">
                  {completed.map((item) => (
                    <ActionItemRow
                      key={item.id}
                      item={item}
                      onToggleComplete={handleToggleComplete}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </div>
            )}

            {actionItems.length === 0 && (
              <EmptyState
                icon={<ListTodo size={28} className="text-muted-foreground/40" />}
                title="No action items"
                description="Add action items or they'll be extracted from the transcript."
              />
            )}
          </div>
        </TabsContent>

        {/* Outline Tab */}
        <TabsContent
          value="outline"
          className="flex-1 overflow-y-auto scrollbar-thin px-4 pb-4 mt-0"
        >
          {meeting.transcript_segments.length > 0 ? (
            <div className="pt-2 space-y-4">
              {meeting.topics.map((topic, idx) => {
                const nextTopic = meeting.topics[idx + 1];
                const topicSegments = meeting.transcript_segments.filter(
                  (s) =>
                    topic.start_time !== null &&
                    s.start_time >= topic.start_time &&
                    (nextTopic?.start_time === undefined ||
                      nextTopic.start_time === null ||
                      s.start_time < nextTopic.start_time)
                );
                return (
                  <div key={topic.id} className="space-y-1">
                    <button
                      onClick={() => topic.start_time !== null && onSeek(topic.start_time)}
                      className="flex items-center gap-2 w-full text-left"
                    >
                      <span className="text-[11px] font-bold text-primary uppercase tracking-wide">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[13px] font-semibold">{topic.title}</span>
                      {topic.start_time !== null && (
                        <span className="ml-auto text-[11px] text-muted-foreground font-mono">
                          {formatTimestamp(topic.start_time)}
                        </span>
                      )}
                    </button>
                    {topicSegments.slice(0, 2).map((seg) => (
                      <button
                        key={seg.id}
                        onClick={() => onSeek(seg.start_time)}
                        className="ml-5 block text-[12px] text-muted-foreground hover:text-foreground text-left leading-relaxed line-clamp-2 transition-colors"
                      >
                        {seg.text}
                      </button>
                    ))}
                  </div>
                );
              })}
              {meeting.topics.length === 0 && (
                <EmptyState
                  icon={<AlignLeft size={28} className="text-muted-foreground/40" />}
                  title="No outline"
                  description="Outline will be generated from the transcript."
                />
              )}
            </div>
          ) : (
            <EmptyState
              icon={<AlignLeft size={28} className="text-muted-foreground/40" />}
              title="No outline"
              description="Outline will be generated from the transcript."
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function EmptyState({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="mb-3">{icon}</div>
      <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
      <p className="text-xs text-muted-foreground/70 max-w-[200px] leading-relaxed">
        {description}
      </p>
    </div>
  );
}

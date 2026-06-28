"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { formatTimestamp, getInitials, getSpeakerColor } from "@/lib/utils";
import type { TranscriptSegment } from "@/types";
import { TranscriptSearch, highlightText } from "./TranscriptSearch";

interface TranscriptViewerProps {
  segments: TranscriptSegment[];
  currentTime: number;
  onSeek: (time: number) => void;
}

export function TranscriptViewer({
  segments,
  currentTime,
  onSeek,
}: TranscriptViewerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentMatchIdx, setCurrentMatchIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLDivElement>(null);

  // Find active segment
  const activeIdx = segments.findIndex(
    (s) => currentTime >= s.start_time && currentTime < s.end_time
  );

  // Find all matches for transcript search
  const matchingSegmentIndices: number[] = [];
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    segments.forEach((seg, idx) => {
      if (seg.text.toLowerCase().includes(query)) {
        matchingSegmentIndices.push(idx);
      }
    });
  }
  const matchCount = matchingSegmentIndices.length;

  // Auto-scroll to active segment
  useEffect(() => {
    if (activeIdx !== -1 && activeRef.current && !searchQuery) {
      activeRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [activeIdx, searchQuery]);

  // Scroll to current search match
  useEffect(() => {
    if (matchingSegmentIndices.length > 0) {
      const el = containerRef.current?.querySelector(
        `[data-segment-idx="${matchingSegmentIndices[currentMatchIdx]}"]`
      );
      el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [currentMatchIdx, searchQuery]);

  const handlePrev = () =>
    setCurrentMatchIdx((i) => (i - 1 + matchCount) % matchCount);
  const handleNext = () =>
    setCurrentMatchIdx((i) => (i + 1) % matchCount);

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    setCurrentMatchIdx(0);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Search bar */}
      <div className="px-4 py-3 border-b border-border flex-shrink-0">
        <TranscriptSearch
          query={searchQuery}
          onQueryChange={handleSearchChange}
          matchCount={matchCount}
          currentMatch={currentMatchIdx}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </div>

      {/* Segments */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto scrollbar-thin px-4 py-3 space-y-1"
      >
        {segments.length === 0 && (
          <div className="flex flex-col items-center justify-center h-40 text-muted-foreground text-sm">
            <p>No transcript available for this meeting.</p>
          </div>
        )}

        {segments.map((seg, idx) => {
          const isActive = idx === activeIdx;
          const isSearchMatch = matchingSegmentIndices.includes(idx);
          const isCurrentSearchMatch =
            matchingSegmentIndices[currentMatchIdx] === idx;
          const color = getSpeakerColor(seg.speaker_name);

          return (
            <div
              key={seg.id}
              ref={isActive ? activeRef : undefined}
              data-segment-idx={idx}
              className={cn(
                "flex gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200 group",
                isActive && "transcript-active border border-primary/20",
                !isActive && isSearchMatch && "bg-yellow-50 dark:bg-yellow-950/20",
                !isActive && !isSearchMatch && "hover:bg-muted/50"
              )}
              onClick={() => onSeek(seg.start_time)}
            >
              {/* Speaker avatar */}
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0 mt-0.5"
                style={{ backgroundColor: color }}
              >
                {getInitials(seg.speaker_name)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span
                    className="text-[12px] font-semibold"
                    style={{ color }}
                  >
                    {seg.speaker_name}
                  </span>
                  <button
                    className="text-[11px] text-muted-foreground hover:text-primary transition-colors font-mono"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSeek(seg.start_time);
                    }}
                  >
                    {formatTimestamp(seg.start_time)}
                  </button>
                </div>
                <p
                  className={cn(
                    "text-[13px] leading-relaxed",
                    isActive ? "text-foreground font-medium" : "text-muted-foreground"
                  )}
                >
                  {searchQuery
                    ? highlightText(seg.text, searchQuery, isCurrentSearchMatch)
                    : seg.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

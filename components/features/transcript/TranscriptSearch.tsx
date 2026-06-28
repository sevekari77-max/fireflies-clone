"use client";
import { useEffect, useRef, useState } from "react";
import { Search, X, ChevronUp, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface TranscriptSearchProps {
  query: string;
  onQueryChange: (q: string) => void;
  matchCount: number;
  currentMatch: number;
  onPrev: () => void;
  onNext: () => void;
}

export function TranscriptSearch({
  query,
  onQueryChange,
  matchCount,
  currentMatch,
  onPrev,
  onNext,
}: TranscriptSearchProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex items-center gap-2 p-2 bg-muted/60 border border-border rounded-lg">
      <Search size={14} className="text-muted-foreground flex-shrink-0" />
      <Input
        ref={inputRef}
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Search transcript..."
        className="h-7 border-0 bg-transparent shadow-none focus-visible:ring-0 text-sm px-0 flex-1"
      />
      {query && (
        <>
          <span className="text-[11px] text-muted-foreground whitespace-nowrap">
            {matchCount > 0 ? `${currentMatch + 1}/${matchCount}` : "0 results"}
          </span>
          <div className="flex items-center gap-0.5">
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-muted-foreground"
              onClick={onPrev}
              disabled={matchCount === 0}
            >
              <ChevronUp size={13} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-muted-foreground"
              onClick={onNext}
              disabled={matchCount === 0}
            >
              <ChevronDown size={13} />
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-muted-foreground"
            onClick={() => onQueryChange("")}
          >
            <X size={13} />
          </Button>
        </>
      )}
    </div>
  );
}

export function highlightText(
  text: string,
  query: string,
  isCurrentMatch: boolean
): React.ReactNode {
  if (!query.trim()) return text;

  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, i) => {
    if (regex.test(part)) {
      return (
        <mark
          key={i}
          className={
            isCurrentMatch
              ? "bg-primary text-primary-foreground rounded px-0.5"
              : "bg-yellow-200 dark:bg-yellow-900/50 text-foreground rounded px-0.5"
          }
        >
          {part}
        </mark>
      );
    }
    return part;
  });
}

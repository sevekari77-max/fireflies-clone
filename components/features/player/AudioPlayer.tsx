"use client";
import { useRef, useState, useEffect, useCallback } from "react";
import { Play, Pause, Volume2, VolumeX, SkipBack, SkipForward } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatTimestamp } from "@/lib/utils";
import { Slider } from "@/components/ui/slider";

interface AudioPlayerProps {
  currentTime: number;
  duration: number;
  onTimeChange: (time: number) => void;
  isPlaying: boolean;
  onPlayPause: () => void;
  meetingTitle?: string;
}

export function AudioPlayer({
  currentTime,
  duration,
  onTimeChange,
  isPlaying,
  onPlayPause,
  meetingTitle,
}: AudioPlayerProps) {
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [displayTime, setDisplayTime] = useState(currentTime);

  useEffect(() => {
    if (!isDragging) {
      setDisplayTime(currentTime);
    }
  }, [currentTime, isDragging]);

  const skip = (seconds: number) => {
    const newTime = Math.max(0, Math.min(duration, currentTime + seconds));
    onTimeChange(newTime);
  };

  const progress = duration > 0 ? (displayTime / duration) * 100 : 0;

  return (
    <div className="bg-card border border-border rounded-xl p-4 shadow-sm">
      {/* Waveform placeholder */}
      <div className="mb-3 h-14 bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
        {/* Simulated waveform bars */}
        <div className="flex items-center gap-0.5 h-full py-2 px-4 w-full">
          {Array.from({ length: 80 }).map((_, i) => {
            const barProgress = (i / 80) * 100;
            const isActive = barProgress <= progress;
            const height = 20 + Math.sin(i * 0.7) * 12 + Math.cos(i * 0.3) * 8;
            return (
              <div
                key={i}
                className={cn(
                  "flex-1 rounded-sm transition-colors duration-100",
                  isActive ? "bg-primary" : "bg-border"
                )}
                style={{ height: `${Math.abs(height)}%` }}
              />
            );
          })}
        </div>
        {!duration && (
          <div className="absolute inset-0 flex items-center justify-center text-[12px] text-muted-foreground">
            Demo audio — no actual file loaded
          </div>
        )}
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <Slider
          value={[displayTime]}
          max={Math.max(duration, 1)}
          step={1}
          className="w-full cursor-pointer"
          onValueChange={([val]) => {
            setIsDragging(true);
            setDisplayTime(val);
          }}
          onValueCommit={([val]) => {
            setIsDragging(false);
            onTimeChange(val);
          }}
        />
        <div className="flex justify-between mt-1 text-[11px] text-muted-foreground">
          <span>{formatTimestamp(displayTime)}</span>
          <span>{formatTimestamp(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        {/* Left: title */}
        <div className="flex-1 min-w-0 mr-4">
          {meetingTitle && (
            <p className="text-[12px] text-muted-foreground truncate">{meetingTitle}</p>
          )}
        </div>

        {/* Center: playback controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => skip(-10)}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            title="Skip back 10s"
          >
            <SkipBack size={16} />
          </button>
          <button
            onClick={onPlayPause}
            className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90 transition-opacity shadow-sm"
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
          </button>
          <button
            onClick={() => skip(10)}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            title="Skip forward 10s"
          >
            <SkipForward size={16} />
          </button>
        </div>

        {/* Right: volume */}
        <div className="flex items-center gap-2 flex-1 justify-end">
          <button
            onClick={() => setMuted((m) => !m)}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            {muted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <div className="w-20">
            <Slider
              value={[muted ? 0 : volume * 100]}
              max={100}
              step={1}
              className="cursor-pointer"
              onValueChange={([val]) => {
                setVolume(val / 100);
                setMuted(val === 0);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

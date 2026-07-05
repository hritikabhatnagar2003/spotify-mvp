"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { DISCOVERY_SNAP_POINTS } from "@/data/djSteer";

interface DJSteerProps {
  onSteerCommit: (level: number, refine: string) => void;
  isSteering?: boolean;
}

export default function DJSteer({ onSteerCommit, isSteering }: DJSteerProps) {
  const [snapIndex, setSnapIndex] = useState(0);
  const [refineVibe, setRefineVibe] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const committedSnapRef = useRef(0);
  const dragSnapRef = useRef(0);

  const activeSnap = DISCOVERY_SNAP_POINTS[snapIndex];

  const fillPercent = useMemo(() => {
    const maxIndex = DISCOVERY_SNAP_POINTS.length - 1;
    return (snapIndex / maxIndex) * 100;
  }, [snapIndex]);

  const commitSteer = useCallback(
    (index: number, refine: string) => {
      committedSnapRef.current = index;
      onSteerCommit(DISCOVERY_SNAP_POINTS[index].value, refine);
    },
    [onSteerCommit]
  );

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const index = Number(e.target.value);
    dragSnapRef.current = index;
    setSnapIndex(index);
  };

  const handleSliderCommit = () => {
    setIsDragging(false);
    if (dragSnapRef.current !== committedSnapRef.current) {
      commitSteer(dragSnapRef.current, refineVibe.trim());
    }
  };

  const handleSnapClick = (index: number) => {
    setSnapIndex(index);
    dragSnapRef.current = index;
    commitSteer(index, refineVibe.trim());
  };

  const handleRefineKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      commitSteer(snapIndex, refineVibe.trim());
    }
  };

  return (
    <div className={`transition-opacity duration-300 ${isSteering ? "opacity-60" : "opacity-100"}`}>
      {/* Header row */}
      <div className="mb-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-spotify-green">
            <SparkleIcon className="h-3.5 w-3.5 text-white" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-white">
              DJ Steer
              {isSteering && (
                <span className="ml-2 animate-ai-pulse text-spotify-green">Steering…</span>
              )}
            </p>
            <p className="text-[11px] text-spotify-subdued">
              {activeSnap.short} · {activeSnap.label}
            </p>
          </div>
        </div>
        <div className="hidden rounded-full bg-white/5 px-3 py-1 text-[10px] font-medium text-spotify-subdued sm:block">
          Release slider or press Enter to apply
        </div>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
        {/* Slider */}
        <div className="min-w-0 flex-1">
          <div className="relative px-1">
            <div className="pointer-events-none absolute inset-x-1 top-1/2 flex -translate-y-1/2 justify-between">
              {DISCOVERY_SNAP_POINTS.map((point, i) => (
                <button
                  key={point.value}
                  type="button"
                  tabIndex={-1}
                  onClick={() => handleSnapClick(i)}
                  disabled={isSteering}
                  className={`pointer-events-auto flex flex-col items-center gap-1.5 transition-all ${
                    i === snapIndex ? "scale-110" : "opacity-50 hover:opacity-90"
                  }`}
                >
                  <span
                    className={`block h-2.5 w-0.5 rounded-full transition-colors ${
                      i <= snapIndex
                        ? "bg-gradient-to-b from-violet-400 to-spotify-green"
                        : "bg-white/20"
                    }`}
                  />
                  <span
                    className={`hidden text-[9px] font-semibold sm:block ${
                      i === snapIndex ? "text-spotify-green" : "text-spotify-muted"
                    }`}
                  >
                    {point.short}
                  </span>
                </button>
              ))}
            </div>

            <div className="pointer-events-none absolute inset-x-1 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 via-indigo-400 to-spotify-green transition-all duration-300"
                style={{ width: `${fillPercent}%` }}
              />
            </div>

            <input
              type="range"
              min={0}
              max={DISCOVERY_SNAP_POINTS.length - 1}
              step={1}
              value={snapIndex}
              onChange={handleSliderChange}
              onPointerDown={() => setIsDragging(true)}
              onPointerUp={handleSliderCommit}
              onPointerLeave={isDragging ? handleSliderCommit : undefined}
              disabled={isSteering}
              className="dj-steer-slider relative z-10 h-7 w-full cursor-pointer appearance-none bg-transparent disabled:cursor-wait"
              aria-label="DJ Steer discovery level"
              aria-valuetext={`${activeSnap.short} ${activeSnap.label}`}
            />
          </div>
          <p className="mt-2 text-center text-[10px] text-spotify-muted sm:hidden">
            {isDragging ? "Release to apply" : activeSnap.label}
          </p>
        </div>

        {/* Refine input */}
        <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 transition focus-within:border-violet-500/40 focus-within:ring-1 focus-within:ring-violet-500/20">
          <button
            type="button"
            className="shrink-0 rounded-full p-1 text-spotify-subdued transition hover:bg-white/10 hover:text-spotify-green"
            aria-label="Voice refine"
          >
            <MicIcon className="h-4 w-4" />
          </button>
          <input
            type="text"
            value={refineVibe}
            onChange={(e) => setRefineVibe(e.target.value)}
            onKeyDown={handleRefineKeyDown}
            disabled={isSteering}
            placeholder="Refine vibe... (e.g., keep it instrumental, find indie artists)"
            className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-spotify-muted outline-none disabled:opacity-50"
          />
        </div>
      </div>
    </div>
  );
}

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M8 1l1.2 4.2L13.5 6.5 9.2 7.8 8 12l-1.2-4.2L2.5 6.5l4.3-1.3L8 1zM3 11l.6 2.1L5.7 14l-2.1.6L3 17l-.6-2.4L0 14l2.4-.9L3 11zm10 0l.6 2.1L15.7 14l-2.1.6L13 17l-.6-2.4L10 14l2.4-.9L13 11z" />
    </svg>
  );
}

function MicIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M8 1a2.5 2.5 0 0 0-2.5 2.5V8a2.5 2.5 0 0 0 5 0V3.5A2.5 2.5 0 0 0 8 1z" />
      <path d="M4.5 8a3.5 3.5 0 0 0 7 0h1.5a5 5 0 0 1-4.5 4.9V15H7v-2.1A5 5 0 0 1 2.5 8H4.5z" />
    </svg>
  );
}

"use client";

import { useState } from "react";
import ProgressSlider from "@/components/ProgressSlider";
import { Song } from "@/types";

interface NowPlayingBarProps {
  song: Song;
  isPlaying: boolean;
  currentTime: number;
  onTogglePlay: () => void;
  onSeek: (time: number) => void;
  onPrevious: () => void;
  onNext: () => void;
  onSteerCommit: (level: number, refine: string) => void;
  discoveryLevel: number;
  isSteering?: boolean;
  isDiscoveryTrack?: boolean;
}

export default function NowPlayingBar({
  song,
  isPlaying,
  currentTime,
  onTogglePlay,
  onSeek,
  onPrevious,
  onNext,
  onSteerCommit,
  discoveryLevel,
  isSteering,
  isDiscoveryTrack,
}: NowPlayingBarProps) {
  const [refineVibe, setRefineVibe] = useState("");

  const handleLevelCycle = () => {
    const levels = [0, 25, 50]; // 0 = Safe, 25 = Mood, 50 = Daredevil
    const currentIndex = levels.indexOf(discoveryLevel);
    const nextIndex = (currentIndex + 1) % levels.length;
    const nextLevel = levels[nextIndex];
    onSteerCommit(nextLevel, refineVibe);
  };

  const handleRefineKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSteerCommit(discoveryLevel, refineVibe.trim());
    }
  };

  const getPillLabel = () => {
    switch (discoveryLevel) {
      case 25: return "MOOD-BASED";
      case 50: return "DAREDEVIL";
      default: return "SAFE LISTENING";
    }
  };

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50">
      {/* Player row — Stitch frame 2 top half */}
      <div className="glass-panel border-b border-white/[0.06] px-4">
        <div className="mx-auto flex h-[76px] max-w-[1920px] items-center justify-between gap-4">
          {/* Left section: Song metadata */}
          <div className="flex min-w-0 flex-1 items-center gap-3">
            {song.albumArt.startsWith("from-") ? (
              <div
                className={`relative h-12 w-12 shrink-0 rounded bg-gradient-to-br ${song.albumArt} ${
                  isDiscoveryTrack ? "ai-discovery-glow" : ""
                }`}
              />
            ) : (
              <img
                src={song.albumArt}
                alt={song.title}
                className={`h-12 w-12 shrink-0 rounded object-cover ${
                  isDiscoveryTrack ? "ai-discovery-glow" : ""
                }`}
              />
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="truncate text-sm font-medium text-white">{song.title}</p>
                {isDiscoveryTrack && <AiAlteredBadge compact />}
              </div>
              <p className="truncate text-xs text-spotify-subdued">{song.artist}</p>
            </div>
            <button
              type="button"
              className="ml-1 shrink-0 text-spotify-subdued transition hover:text-spotify-green"
              aria-label="Save to Liked Songs"
            >
              <HeartIcon className="h-4 w-4" />
            </button>
          </div>

          {/* Center section: Player controls */}
          <div className="flex flex-col items-center gap-1.5 flex-1 max-w-xl">
            <div className="flex items-center gap-5">
              <IconBtn label="Shuffle"><ShuffleIcon className="h-4 w-4" /></IconBtn>
              <IconBtn label="Previous" onClick={onPrevious}>
                <SkipBackIcon className="h-4 w-4" />
              </IconBtn>
              <button
                type="button"
                onClick={onTogglePlay}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition hover:scale-105"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="ml-0.5 h-4 w-4" />}
              </button>
              <IconBtn label="Next" onClick={onNext}>
                <SkipForwardIcon className="h-4 w-4" />
              </IconBtn>
              <IconBtn label="Repeat"><RepeatIcon className="h-4 w-4" /></IconBtn>
            </div>
            <ProgressSlider currentTime={currentTime} duration={song.duration} onSeek={onSeek} />
          </div>

          {/* Right section: AI steer + standard player icons */}
          <div className="flex items-center justify-end gap-3 flex-1">
            {/* SAFEEXPLORE Button */}
            <button
              type="button"
              onClick={handleLevelCycle}
              disabled={isSteering}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider transition-all hover:scale-102 border ${
                discoveryLevel === 0
                  ? "border-spotify-green text-spotify-green bg-spotify-green/5 hover:bg-spotify-green/10"
                  : discoveryLevel === 25
                  ? "border-violet-500 text-violet-400 bg-violet-500/5 hover:bg-violet-500/10"
                  : "border-rose-500 text-rose-400 bg-rose-500/5 hover:bg-rose-500/10 animate-pulse"
              }`}
            >
              <span className="flex h-1.5 w-1.5 rounded-full bg-current" />
              {getPillLabel()}
            </button>

            {/* Refine Vibe input */}
            <div className="relative flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 focus-within:border-spotify-green/40 w-44">
              <input
                type="text"
                value={refineVibe}
                onChange={(e) => setRefineVibe(e.target.value)}
                onKeyDown={handleRefineKeyDown}
                placeholder="Refine vibe..."
                disabled={isSteering}
                className="w-full bg-transparent text-xs text-white placeholder:text-spotify-muted outline-none"
              />
              <MicIcon className="h-3 w-3 text-spotify-subdued" />
            </div>

            <IconBtn label="Queue"><QueueIcon className="h-4 w-4" /></IconBtn>
            <div className="hidden items-center gap-2 sm:flex">
              <VolumeIcon className="h-4 w-4 text-spotify-subdued" />
              <input
                type="range"
                min={0}
                max={100}
                defaultValue={80}
                className="volume-slider h-1 w-16 cursor-pointer appearance-none rounded-full bg-white/20"
                aria-label="Volume"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function IconBtn({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-spotify-subdued transition hover:text-white"
      aria-label={label}
    >
      {children}
    </button>
  );
}

function AiAlteredBadge({ compact }: { compact?: boolean }) {
  return (
    <span
      className={`shrink-0 rounded-full bg-gradient-to-r from-violet-500/20 to-spotify-green/20 font-bold uppercase tracking-wider text-spotify-green ring-1 ring-spotify-green/25 ${
        compact ? "px-1.5 py-0.5 text-[8px]" : "px-2 py-0.5 text-[10px]"
      }`}
    >
      AI Altered
    </span>
  );
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.286V1.713z" />
    </svg>
  );
}

function PauseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M2.7 1a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7H2.7zm8 0a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-2.6z" />
    </svg>
  );
}

function SkipBackIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M3.3 1a.7.7 0 0 1 .7.7v5.15l9.95-5.744a.7.7 0 0 1 1.05.606v12.575a.7.7 0 0 1-1.05.607L4 9.149V14.3a.7.7 0 0 1-.7.7H1.7a.7.7 0 0 1-.7-.7V1.7a.7.7 0 0 1 .7-.7h1.6z" />
    </svg>
  );
}

function SkipForwardIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M12.7 1a.7.7 0 0 1 .7.7v5.15l-9.95-5.744a.7.7 0 0 0-1.05.606v12.575a.7.7 0 0 0 1.05.607L12 9.149V14.3a.7.7 0 0 0 .7.7h1.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-1.6z" />
    </svg>
  );
}

function ShuffleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M13.151.922a.75.75 0 1 0-1.06 1.06L13.109 3H11.16a3.75 3.75 0 0 0-2.873 1.34l-6.129 7.17A2.75 2.75 0 0 1 .879 9.25H0v1.5h.879a4.25 4.25 0 0 0 3.257-1.523l6.128-7.17a2.25 2.25 0 0 1 1.724-.804h1.949l-1.017 1.018a.75.75 0 0 0 1.06 1.06L15.98 3.75 13.15.922zM.113 11.47a.75.75 0 0 0 1.06 0l2.122-2.122a.75.75 0 0 0-1.06-1.06L1.113 10.47l-1-1a.75.75 0 0 0-1.06 1.06l1 1zm11.378-2.122a.75.75 0 0 0-1.06 1.06l2.122 2.122a.75.75 0 1 0 1.06-1.06l-2.122-2.122z" />
    </svg>
  );
}

function RepeatIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M0 4.75A3.75 3.75 0 0 1 3.75 1h8.5A3.75 3.75 0 0 1 16 4.75v5a3.75 3.75 0 0 1-3.75 3.75H9.81l1.018 1.018a.75.75 0 0 1-1.06 1.06L6.939 12.28l2.829-2.828a.75.75 0 1 1 1.06 1.06L9.811 12h2.439a2.25 2.25 0 0 0 2.25-2.25v-5a2.25 2.25 0 0 0-2.25-2.25h-8.5A2.25 2.25 0 0 0 1.5 4.75v5A2.25 2.25 0 0 0 3.75 12H5v1.5H3.75A3.75 3.75 0 0 1 0 9.75v-5z" />
    </svg>
  );
}

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M8 1.702C6.458 0 4.34.911 3.166 2.814S2.85 6.992 4.096 8.645l3.092 4.013a.75.75 0 0 0 1.2 0l3.092-4.013C12.65 6.992 13.5 4.414 12.834 2.814 11.66.911 9.542 0 8 1.702z" />
    </svg>
  );
}

function QueueIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M15 15H1v-1.5h14V15zm0-4.5H1V9h14v1.5zm-14-7A2.5 2.5 0 0 1 3.5 1h9a2.5 2.5 0 0 1 0 5h-9A2.5 2.5 0 0 1 1 3.5zm2.5-1a1 1 0 0 0 0 2h9a1 1 0 1 0 0-2h-9z" />
    </svg>
  );
}

function VolumeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a3.642 3.642 0 0 1-1.33-4.967 3.639 3.639 0 0 1 1.33-1.332l6.925-4a.75.75 0 0 1 .75 0zm-6.924 5.3a2.139 2.139 0 0 0 0 3.7l5.8 3.35V2.8l-5.8 3.35zm8.683 4.29V5.56a2.75 2.75 0 0 1 0 4.88z" />
      <path d="M11.5 13.614a5.752 5.752 0 0 0 0-11.228v1.55a4.252 4.252 0 0 1 0 8.127v1.55z" />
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

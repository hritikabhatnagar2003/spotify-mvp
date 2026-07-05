"use client";

import { formatTime } from "@/data/playlist";
import { Song } from "@/types";

interface PlaylistViewProps {
  songs: Song[];
  currentSongId: string;
  isPlaying: boolean;
  onSelectSong: (index: number) => void;
  queueLabel?: string;
  discoveryTrackIds?: Set<string>;
}

export default function PlaylistView({
  songs,
  currentSongId,
  isPlaying,
  onSelectSong,
  queueLabel,
  discoveryTrackIds = new Set(),
}: PlaylistViewProps) {
  const totalDuration = songs.reduce((acc, s) => acc + s.duration, 0);
  const discoveryCount = discoveryTrackIds.size;

  return (
    <div className="flex h-full flex-col overflow-hidden">
      {/* Hero — Stitch frame 1 */}
      <div className="playlist-hero-mesh relative shrink-0 px-6 py-4 md:px-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-end">
          <div className="relative shrink-0">
            <img
              src="/images/focus.png"
              alt="Coding Focus"
              className="h-28 w-28 md:h-36 md:w-36 rounded-lg object-cover shadow-[0_16px_32px_rgba(0,0,0,0.4)]"
            />
            <div className="absolute -inset-1 -z-10 rounded-xl bg-gradient-to-br from-violet-500/30 to-spotify-green/10 blur-lg" />
          </div>

          <div className="min-w-0 text-center sm:text-left">
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.15em] text-white/80">
              Playlist
            </p>
            <h1 className="mb-2 text-2xl font-black tracking-tight text-white md:text-4xl lg:text-5xl">
              Coding Focus
            </h1>
            <p className="text-sm text-white/70">
              <span className="font-semibold text-white">You</span>
              {" · "}
              {songs.length} songs · {formatTime(totalDuration)}
              {discoveryCount > 0 && (
                <span className="ml-2 text-spotify-green">
                  · {discoveryCount} AI discovery
                </span>
              )}
            </p>
            {queueLabel && (
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-spotify-subdued">
                {queueLabel}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex shrink-0 items-center gap-5 px-6 py-5 md:px-10">
        <button
          type="button"
          onClick={() => onSelectSong(0)}
          className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-spotify-green shadow-[0_8px_24px_rgba(30,215,96,0.35)] transition hover:scale-105 hover:bg-spotify-green-hover"
          aria-label="Play playlist"
        >
          <PlayIcon className="ml-1 h-6 w-6 text-black" />
        </button>
        <button type="button" className="text-spotify-subdued transition hover:text-white" aria-label="Add to liked songs">
          <HeartIcon className="h-7 w-7" />
        </button>
        <button type="button" className="text-spotify-subdued transition hover:text-white" aria-label="More options">
          <MoreIcon className="h-7 w-7" />
        </button>
      </div>

      {/* Track list */}
      <div className="flex-1 overflow-y-auto px-4 pb-48 md:px-8">
        <div className="sticky top-0 z-10 mb-1 grid grid-cols-[32px_4fr_2fr_1fr_40px] gap-4 border-b border-white/[0.08] bg-spotify-base/95 px-2 py-2 text-[11px] font-medium uppercase tracking-widest text-spotify-muted backdrop-blur-sm">
          <span className="text-center">#</span>
          <span>Title</span>
          <span className="hidden md:block">Album</span>
          <span className="text-right">
            <ClockIcon className="ml-auto h-3.5 w-3.5" />
          </span>
          <span />
        </div>

        <ul className="mt-1">
          {songs.map((song, index) => {
            const isCurrent = song.id === currentSongId;
            const isDiscovery = discoveryTrackIds.has(song.id);
            return (
              <li key={song.id}>
                <button
                  type="button"
                  onClick={() => onSelectSong(index)}
                  className={`group grid w-full grid-cols-[32px_4fr_2fr_1fr_40px] items-center gap-4 rounded-md px-2 py-2.5 text-left text-sm transition-all duration-200 hover:bg-white/[0.08] ${
                    isDiscovery ? "ai-discovery-row" : ""
                  } ${isCurrent ? "bg-white/[0.06]" : ""}`}
                >
                  <span className="text-center text-sm tabular-nums text-spotify-subdued">
                    {isCurrent && isPlaying ? (
                      <PlayingBars />
                    ) : (
                      <>
                        <span className="group-hover:hidden">{index + 1}</span>
                        <span className="hidden group-hover:inline">
                          <PlaySmallIcon className="mx-auto h-3.5 w-3.5 fill-white" />
                        </span>
                      </>
                    )}
                  </span>

                  <div className="flex min-w-0 items-center gap-3">
                    {song.albumArt.startsWith("from-") ? (
                      <div
                        className={`hidden h-10 w-10 shrink-0 rounded bg-gradient-to-br sm:block ${song.albumArt} ${
                          isDiscovery ? "ai-discovery-glow" : ""
                        }`}
                      />
                    ) : (
                      <img
                        src={song.albumArt}
                        alt={song.title}
                        className={`hidden h-10 w-10 shrink-0 rounded object-cover sm:block ${
                          isDiscovery ? "ai-discovery-glow" : ""
                        }`}
                      />
                    )}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className={`truncate font-normal ${isCurrent ? "text-spotify-green" : "text-white"}`}>
                          {song.title}
                        </p>
                        {isDiscovery && (
                          <span className="shrink-0 rounded-full bg-gradient-to-r from-violet-500/20 to-spotify-green/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-spotify-green ring-1 ring-spotify-green/25">
                            AI Altered
                          </span>
                        )}
                      </div>
                      <p className="truncate text-[13px] text-spotify-subdued">{song.artist}</p>
                    </div>
                  </div>

                  <span className="hidden truncate text-spotify-subdued md:block">{song.album}</span>
                  <span className="text-right tabular-nums text-spotify-subdued">
                    {formatTime(song.duration)}
                  </span>
                  <span className="flex justify-end opacity-0 transition group-hover:opacity-100">
                    <MoreIcon className="h-4 w-4 text-spotify-subdued" />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function PlayingBars() {
  return (
    <span className="inline-flex h-3 items-end gap-[2px]">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-[3px] animate-playing-bar rounded-sm bg-spotify-green"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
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

function PlaySmallIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden>
      <path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.286V1.713z" />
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

function MoreIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M3 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm8 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zM11.5 6.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zm0 14.5a6.5 6.5 0 1 1 0-13 6.5 6.5 0 0 1 0 13z" />
      <path d="M8.75 4.75a.75.75 0 0 0-1.5 0v3.5c0 .199.079.39.22.53l2.25 2.25a.75.75 0 1 0 1.06-1.06L8.75 8.06V4.75z" />
    </svg>
  );
}

function CodeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M8.5 7.5 4 12l4.5 4.5 1.06-1.06L6.12 12l3.44-3.44L8.5 7.5zm7 0L12 12l3.5 4.5 1.06-1.06L17.88 12l-3.44-3.44L15.5 7.5z" />
    </svg>
  );
}

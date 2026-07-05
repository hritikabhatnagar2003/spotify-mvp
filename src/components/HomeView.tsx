"use client";

import { useMemo, useState } from "react";
import { Song } from "@/types";
import { musicCatalog } from "@/data/musicCatalog";
import { CatalogTrack, catalogTrackToSong } from "@/utils/catalogMapper";

interface HomeViewProps {
  onPlayVibe: (vibeName: string) => void;
  onPlaySongDirectly: (song: Song) => void;
  discoveryLevel: number;
  onDiscoveryLevelChange: (level: number) => void;
  onPlayQueue: (tracks: CatalogTrack[], level: number) => void;
}

export default function HomeView({
  onPlayVibe,
  onPlaySongDirectly,
  discoveryLevel,
  onDiscoveryLevelChange,
  onPlayQueue,
}: HomeViewProps) {
  const [vibePrompt, setVibePrompt] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [selectedArtist, setSelectedArtist] = useState<string | null>(null);

  // Define modes matching user request
  const modes = [
    {
      level: 0,
      title: "Safe Listening",
      description: "Stick to your familiar safe pool and high-ranking favorites.",
      icon: "🛡️",
    },
    {
      level: 25,
      title: "Mood-Based Listening",
      description: "Blend familiar tracks with moderate mood-matching suggestions.",
      icon: "🎭",
    },
    {
      level: 50,
      title: "Daredevil Listening",
      description: "Daring exploration. Discover obscure tracks and brand new vibes.",
      icon: "🌶️",
    },
  ];

  // Dynamic recommendations computed on the fly!
  const recommendations = useMemo(() => {
    let pool = [...musicCatalog];

    // Filter by genre
    if (selectedGenre) {
      const g = selectedGenre.toLowerCase();
      pool = pool.filter(
        (t) =>
          t.genre.toLowerCase() === g ||
          (g === "pop" && t.genre.toLowerCase() === "mainstream pop")
      );
    }

    // Filter by artist
    if (selectedArtist) {
      const a = selectedArtist.toLowerCase();
      pool = pool.filter((t) => t.artist.toLowerCase().includes(a));
    }

    // Filter by thought/prompt
    if (vibePrompt.trim()) {
      const q = vibePrompt.toLowerCase();
      pool = pool.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.artist.toLowerCase().includes(q) ||
          t.genre.toLowerCase().includes(q) ||
          (t.album && t.album.toLowerCase().includes(q))
      );

      // Mood contextual fallback if no direct textual match
      if (pool.length === 0) {
        if (q.includes("sad") || q.includes("cry") || q.includes("rain") || q.includes("alone")) {
          pool = musicCatalog.filter((t) => t.genre === "Low Energy" || t.genre === "Indie");
        } else if (q.includes("happy") || q.includes("upbeat") || q.includes("energy") || q.includes("hype")) {
          pool = musicCatalog.filter((t) => t.genre === "High Energy" || t.genre === "Mainstream Pop");
        } else if (q.includes("focus") || q.includes("code") || q.includes("work") || q.includes("study")) {
          pool = musicCatalog.filter((t) => t.genre === "Focus");
        }
      }
    }

    // Sort by discovery mode
    if (discoveryLevel === 0) {
      // Safe: Popular index first
      pool.sort((a, b) => b.popular_index - a.popular_index);
    } else if (discoveryLevel === 25) {
      // Mood-based: Random mix
      pool.sort(() => Math.random() - 0.5);
    } else {
      // Daredevil: niche/less-popular first
      pool.sort((a, b) => a.popular_index - b.popular_index);
    }

    return pool.slice(0, 5); // Pick top 5 matches
  }, [selectedGenre, selectedArtist, vibePrompt, discoveryLevel]);

  const handleGenerateVibe = (e: React.FormEvent) => {
    e.preventDefault();
    if (recommendations.length > 0) {
      onPlayQueue(recommendations, discoveryLevel);
    }
  };

  const handleSongPlay = (track: CatalogTrack) => {
    onPlaySongDirectly(catalogTrackToSong(track));
  };

  return (
    <div
      className="h-full overflow-y-auto scrollbar-thin px-6 py-8 pb-32 md:px-10 animate-fade-in"
      style={{
        background: "radial-gradient(circle at 50% 0%, #152918 0%, #090e0a 65%, #000000 100%)",
      }}
    >
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Title Section */}
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-black md:text-4xl tracking-tight bg-gradient-to-r from-spotify-green via-emerald-400 to-violet-400 bg-clip-text text-transparent">
            AI Vibe Studio
          </h1>
          <p className="text-sm text-spotify-subdued mt-1">
            Configure your AI DJ, select your favorite filters, and describe your thoughts to generate tailored vibe cues.
          </p>
        </div>

        {/* 1. Select Discovery Mode */}
        <div className="space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-spotify-muted">
            1. Select Discovery Mode
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {modes.map((m) => {
              const active = discoveryLevel === m.level;
              return (
                <button
                  key={m.level}
                  type="button"
                  onClick={() => onDiscoveryLevelChange(m.level)}
                  className={`flex flex-col text-left p-4 rounded-xl border transition-all ${
                    active
                      ? "border-spotify-green bg-spotify-green/5 shadow-[0_8px_20px_rgba(30,215,96,0.1)]"
                      : "border-white/5 bg-white/[0.02] hover:bg-white/5 hover:border-white/10"
                  }`}
                >
                  <span className="text-2xl mb-2">{m.icon}</span>
                  <h4 className={`text-sm font-bold ${active ? "text-spotify-green" : "text-white"}`}>
                    {m.title}
                  </h4>
                  <p className="text-xs text-spotify-subdued mt-1 leading-relaxed">
                    {m.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Refine Preferences */}
        <div className="space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-spotify-muted">
            2. Refine Preferences
          </h3>
          
          {/* Genre Filters */}
          <div className="space-y-2">
            <p className="text-[11px] font-semibold text-spotify-subdued">Favorite Genre:</p>
            <div className="flex flex-wrap gap-2">
              {["Focus 🎯", "Pop 🎤", "Indie 🎸", "High Energy ⚡", "Low Energy 🌊"].map((genreStr) => {
                const label = genreStr.split(" ")[0];
                const active = selectedGenre === label;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setSelectedGenre(active ? null : label)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold border transition ${
                      active
                        ? "bg-spotify-green text-black border-spotify-green"
                        : "bg-white/5 text-white/80 border-white/5 hover:bg-white/10 hover:border-white/10"
                    }`}
                  >
                    {genreStr}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Artist Filters */}
          <div className="space-y-2">
            <p className="text-[11px] font-semibold text-spotify-subdued">Favorite Artist:</p>
            <div className="flex flex-wrap gap-2">
              {["Taylor Swift", "Olivia Rodrigo", "Sabrina Carpenter", "Bruno Mars"].map((artist) => {
                const active = selectedArtist === artist;
                return (
                  <button
                    key={artist}
                    type="button"
                    onClick={() => setSelectedArtist(active ? null : artist)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold border transition ${
                      active
                        ? "bg-spotify-green text-black border-spotify-green"
                        : "bg-white/5 text-white/80 border-white/5 hover:bg-white/10 hover:border-white/10"
                    }`}
                  >
                    {artist}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. Thought Search Bar prompter */}
        <div className="space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-spotify-muted">
            3. Describe What You Are Feeling
          </h3>
          <form onSubmit={handleGenerateVibe} className="space-y-3">
            <div className="flex items-center gap-3 rounded-2xl bg-white/[0.03] border border-white/10 px-4 py-3 focus-within:border-spotify-green/40 transition">
              <textarea
                value={vibePrompt}
                onChange={(e) => setVibePrompt(e.target.value)}
                placeholder="Describe your thought at the moment, or how you're feeling... (e.g., chill synthpop, late night coding, feeling heartbroken)"
                className="w-full bg-transparent text-sm text-white placeholder:text-spotify-muted outline-none resize-none h-14"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleGenerateVibe(e);
                  }
                }}
              />
              <span title="Voice prompt" className="text-spotify-subdued hover:text-white cursor-pointer transition shrink-0 p-1">
                <MicIcon className="h-5 w-5" />
              </span>
            </div>
            <button
              type="submit"
              disabled={recommendations.length === 0}
              className="w-full md:w-auto flex items-center justify-center gap-2 rounded-full bg-spotify-green hover:bg-spotify-green-hover text-black px-6 py-3 font-bold text-sm shadow-md transition transform hover:scale-102 active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>⚡</span> Generate & Play AI Vibe
            </button>
          </form>
        </div>

        {/* 4. Recommendations List */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-spotify-muted">
              AI Recommendations For You
            </h3>
            <span className="text-[10px] text-spotify-subdued uppercase">
              {recommendations.length} Match{recommendations.length === 1 ? "" : "es"}
            </span>
          </div>

          <div className="space-y-2">
            {recommendations.map((track, i) => {
              const isGradient = track.albumArt?.startsWith("from-");
              return (
                <div
                  key={track.id}
                  onClick={() => handleSongPlay(track)}
                  className="group flex cursor-pointer items-center justify-between rounded-xl border border-white/[0.04] bg-white/[0.01] p-3 transition-all hover:bg-white/[0.06] hover:border-spotify-green/20"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs font-bold text-spotify-muted w-4 text-center">
                      {i + 1}
                    </span>
                    
                    {/* Album Art thumbnail */}
                    {isGradient || !track.albumArt ? (
                      <div className={`h-10 w-10 shrink-0 rounded bg-gradient-to-br ${track.albumArt ?? "from-violet-600 to-indigo-900"}`} />
                    ) : (
                      <img
                        src={track.albumArt}
                        alt={track.title}
                        className="h-10 w-10 shrink-0 rounded object-cover"
                      />
                    )}
                    
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white group-hover:text-spotify-green transition">
                        {track.title}
                      </p>
                      <p className="truncate text-xs text-spotify-subdued">
                        {track.artist}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden md:inline text-xs text-spotify-subdued">
                      {track.album ?? "Single"}
                    </span>
                    <button
                      type="button"
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white/5 text-white group-hover:bg-spotify-green group-hover:text-black transition"
                      title="Play Song"
                    >
                      <PlayIcon className="h-3 w-3 fill-current ml-0.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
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

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden>
      <path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.286V1.713z" />
    </svg>
  );
}

"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import PlaylistView from "@/components/PlaylistView";
import NowPlayingBar from "@/components/NowPlayingBar";
import HomeView from "@/components/HomeView";
import { buildQueue } from "@/utils/queueBuilder";
import { catalogQueueToSongs, CatalogTrack } from "@/utils/catalogMapper";
import { fetchSteerQueue } from "@/utils/steerQueueClient";
import { applySteerInstructions } from "@/lib/steerEngine";
import { BASELINE_FOCUS_IDS, musicCatalog } from "@/data/musicCatalog";
import { Song } from "@/types";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("home");
  const [discoveryLevel, setDiscoveryLevel] = useState(0);
  const [currentQueue, setCurrentQueue] = useState<CatalogTrack[]>(() =>
    buildQueue(0)
  );
  const [discoveryTrackIds, setDiscoveryTrackIds] = useState<Set<string>>(
    () => new Set()
  );
  const [steerSource, setSteerSource] = useState<"llm" | "rules">("rules");
  const [isSteering, setIsSteering] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const handlePlayVibe = useCallback((vibeName: string) => {
    const query = vibeName.toLowerCase();
    
    // Check if it matches an artist, title, or genre
    let filtered = musicCatalog.filter(track => 
      track.title.toLowerCase().includes(query) || 
      track.artist.toLowerCase().includes(query) || 
      track.genre.toLowerCase().includes(query)
    );
    
    // Fallback logic
    if (filtered.length === 0) {
      if (query.includes("lofi") || query.includes("chill")) {
        filtered = musicCatalog.filter(track => track.genre === "Low Energy" || track.genre === "Indie");
      } else if (query.includes("energy") || query.includes("focus")) {
        filtered = musicCatalog.filter(track => track.genre === "High Energy" || track.genre === "Focus");
      } else {
        filtered = musicCatalog.filter(track => track.genre === "Mainstream Pop");
      }
    }

    if (filtered.length > 0) {
      setCurrentQueue(filtered);
      setCurrentIndex(0);
      setCurrentTime(0);
      setIsPlaying(true);
    }
  }, []);

  const handlePlaySongDirectly = useCallback((song: Song) => {
    const track = musicCatalog.find(t => t.id === song.id);
    if (track) {
      setCurrentQueue([track]);
      setCurrentIndex(0);
      setCurrentTime(0);
      setIsPlaying(true);
    }
  }, []);

  const playlistSongs = useMemo(
    () => catalogQueueToSongs(currentQueue),
    [currentQueue]
  );

  const currentSong = playlistSongs[currentIndex] ?? playlistSongs[0];
  const currentCatalogTrack = currentQueue[currentIndex] ?? currentQueue[0];

  const handleSteerCommit = useCallback(
    async (level: number, refine: string) => {
      setDiscoveryLevel(level);
      setIsSteering(true);

      const trackBpm = currentCatalogTrack?.bpm;

      try {
        const data = await fetchSteerQueue({
          sliderPercent: level,
          userPrompt: refine || undefined,
          currentTrackBpm: trackBpm,
        });

        const { queue, discoveryIds } = applySteerInstructions(
          data.instructions,
          trackBpm
        );

        setCurrentQueue(queue);
        setDiscoveryTrackIds(new Set(discoveryIds));
        setSteerSource(data.source);
      } catch {
        const fallback = buildQueue(level, refine);
        setCurrentQueue(fallback);
        setDiscoveryTrackIds(
          new Set(
            fallback
              .filter((t) => !BASELINE_FOCUS_IDS.includes(t.id))
              .map((t) => t.id)
          )
        );
        setSteerSource("rules");
      }

      setCurrentIndex(0);
      setCurrentTime(0);
      setIsPlaying(true);
      setIsSteering(false);
    },
    [currentCatalogTrack?.bpm]
  );

  const handleSelectSong = useCallback((index: number) => {
    setCurrentIndex(index);
    setCurrentTime(0);
    setIsPlaying(true);
  }, []);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const handleSeek = useCallback((time: number) => {
    setCurrentTime(time);
  }, []);

  const handlePrevious = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? playlistSongs.length - 1 : prev - 1
    );
    setCurrentTime(0);
  }, [playlistSongs.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === playlistSongs.length - 1 ? 0 : prev + 1
    );
    setCurrentTime(0);
  }, [playlistSongs.length]);

  useEffect(() => {
    if (!isPlaying || !currentSong) return;

    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev >= currentSong.duration - 1) {
          setCurrentIndex((i) =>
            i === playlistSongs.length - 1 ? 0 : i + 1
          );
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, currentSong, playlistSongs.length]);

  if (!currentSong) return null;

  const discoveryCount = discoveryTrackIds.size;
  const queueLabel =
    discoveryLevel === 0
      ? `Baseline focus — safe pool only · ${steerSource === "llm" ? "AI" : "rules"} engine`
      : `Discovery ${discoveryLevel}% — ${discoveryCount} AI injection${discoveryCount === 1 ? "" : "s"} · ${steerSource === "llm" ? "AI" : "rules"} engine`;

  return (
    <div className="flex h-screen gap-2 bg-black p-2">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg bg-spotify-base">
        {activeTab !== "home" && <TopBar />}
        <main className="relative flex-1 min-h-0 overflow-hidden">
          {activeTab === "home" ? (
            <HomeView
              onPlayVibe={handlePlayVibe}
              onPlaySongDirectly={handlePlaySongDirectly}
              discoveryLevel={discoveryLevel}
              onDiscoveryLevelChange={setDiscoveryLevel}
              onPlayQueue={(tracks, level) => {
                setCurrentQueue(tracks);
                setDiscoveryLevel(level);
                setCurrentIndex(0);
                setCurrentTime(0);
                setIsPlaying(true);
              }}
            />
          ) : (
            <PlaylistView
              songs={playlistSongs}
              currentSongId={currentSong.id}
              isPlaying={isPlaying}
              onSelectSong={handleSelectSong}
              queueLabel={queueLabel}
              discoveryTrackIds={discoveryTrackIds}
            />
          )}
        </main>
      </div>

      <NowPlayingBar
        song={currentSong}
        isPlaying={isPlaying}
        currentTime={currentTime}
        onTogglePlay={handleTogglePlay}
        onSeek={handleSeek}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onSteerCommit={handleSteerCommit}
        isSteering={isSteering}
        isDiscoveryTrack={discoveryTrackIds.has(currentSong.id)}
        discoveryLevel={discoveryLevel}
      />
    </div>
  );
}

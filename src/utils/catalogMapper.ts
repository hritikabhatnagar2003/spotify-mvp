import { Song } from "@/types";

export interface CatalogTrack {
  id: string;
  title: string;
  artist: string;
  popular_index: number;
  bpm: number;
  valence: number;
  energy: number;
  genre: string;
  isBaseline?: boolean;
  album?: string;
  albumArt?: string;
}

const GENRE_COVERS: Record<string, string> = {
  Focus: "/images/focus.png",
  Indie: "/images/indie.png",
  "Mainstream Pop": "/images/cruel_summer.png",
  "High Energy": "/images/energy.png",
  "Low Energy": "/images/chill.png",
};

const GENRE_ALBUMS: Record<string, string> = {
  Focus: "Deep Work Sessions",
  Indie: "Indie Discoveries",
  "Mainstream Pop": "Top Hits",
  "High Energy": "Peak Energy",
  "Low Energy": "Quiet Hours",
};

/** Derive a stable mock duration from track metadata. */
function estimateDuration(track: CatalogTrack): number {
  const base = 180 + (track.bpm % 90);
  return track.genre === "Low Energy" ? base + 60 : base;
}

export function catalogTrackToSong(track: CatalogTrack): Song {
  return {
    id: track.id,
    title: track.title,
    artist: track.artist,
    album: track.album ?? (GENRE_ALBUMS[track.genre] ?? track.genre),
    duration: estimateDuration(track),
    albumArt: track.albumArt ?? (GENRE_COVERS[track.genre] ?? "/images/focus.png"),
  };
}

export function catalogQueueToSongs(tracks: CatalogTrack[]): Song[] {
  return tracks.map(catalogTrackToSong);
}

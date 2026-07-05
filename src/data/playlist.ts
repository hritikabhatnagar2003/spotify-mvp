import { Song, VibeOption } from "@/types";

export const codingFocusPlaylist: Song[] = [
  {
    id: "1",
    title: "Deep Work",
    artist: "Tycho",
    album: "Awake",
    duration: 245,
    albumArt: "/images/focus.png",
  },
  {
    id: "2",
    title: "Kiara",
    artist: "Bonobo",
    album: "Black Sands",
    duration: 218,
    albumArt: "/images/focus.png",
  },
  {
    id: "3",
    title: "A Walk",
    artist: "Tycho",
    album: "Dive",
    duration: 262,
    albumArt: "/images/focus.png",
  },
  {
    id: "4",
    title: "Emerald Rush",
    artist: "Jon Hopkins",
    album: "Singularity",
    duration: 301,
    albumArt: "/images/focus.png",
  },
  {
    id: "5",
    title: "Weightless",
    artist: "Marconi Union",
    album: "Weightless",
    duration: 485,
    albumArt: "/images/focus.png",
  },
  {
    id: "6",
    title: "Night Owl",
    artist: "Galimatias",
    album: "Renaissance Boy",
    duration: 198,
    albumArt: "/images/focus.png",
  },
  {
    id: "7",
    title: "Intro",
    artist: "The xx",
    album: "xx",
    duration: 127,
    albumArt: "/images/focus.png",
  },
  {
    id: "8",
    title: "Open Eye Signal",
    artist: "Jon Hopkins",
    album: "Immunity",
    duration: 421,
    albumArt: "/images/focus.png",
  },
  {
    id: "9",
    title: "Teardrop",
    artist: "Massive Attack",
    album: "Mezzanine",
    duration: 329,
    albumArt: "/images/focus.png",
  },
  {
    id: "10",
    title: "Midnight City",
    artist: "M83",
    album: "Hurry Up, We're Dreaming",
    duration: 244,
    albumArt: "/images/focus.png",
  },
];

export const djVibes: VibeOption[] = [
  { id: "focus", label: "Deep Focus", emoji: "🎯" },
  { id: "lofi", label: "Lo-fi Beats", emoji: "☕" },
  { id: "ambient", label: "Ambient", emoji: "🌙" },
  { id: "energy", label: "Energy Boost", emoji: "⚡" },
  { id: "chill", label: "Chill Vibes", emoji: "🌊" },
  { id: "discover", label: "Discover New", emoji: "✨" },
];

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

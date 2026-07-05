export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  albumArt: string;
}

export type VibeOption = {
  id: string;
  label: string;
  emoji: string;
};

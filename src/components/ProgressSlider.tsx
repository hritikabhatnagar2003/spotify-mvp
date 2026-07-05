"use client";

import { formatTime } from "@/data/playlist";

interface ProgressSliderProps {
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
}

export default function ProgressSlider({
  currentTime,
  duration,
  onSeek,
}: ProgressSliderProps) {
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="flex w-full max-w-2xl items-center gap-2">
      <span className="w-10 text-right text-xs tabular-nums text-spotify-subdued">
        {formatTime(currentTime)}
      </span>
      <div className="group relative flex-1">
        <input
          type="range"
          min={0}
          max={duration}
          step={1}
          value={currentTime}
          onChange={(e) => onSeek(Number(e.target.value))}
          className="progress-slider h-1 w-full cursor-pointer appearance-none rounded-full bg-spotify-subdued/30"
          style={
            {
              "--progress": `${progress}%`,
            } as React.CSSProperties
          }
          aria-label="Seek"
        />
      </div>
      <span className="w-10 text-xs tabular-nums text-spotify-subdued">
        {formatTime(duration)}
      </span>
    </div>
  );
}

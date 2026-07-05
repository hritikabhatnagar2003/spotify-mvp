import { CatalogTrack } from "@/utils/catalogMapper";

export interface SteerFilters {
  popular_index_max: number | null;
  popular_index_min: number | null;
  bpm_match_current: boolean;
  bpm_tolerance: number;
  speechiness_max: number | null;
  genre: string | null;
  energy_max: number | null;
  energy_min: number | null;
}

export interface SteerInstructions {
  discovery_count: number;
  keep_baseline_count: number;
  filters: SteerFilters;
}

export interface SteerQueueRequest {
  sliderPercent: number;
  userPrompt?: string;
  currentTrackBpm?: number;
}

export interface SteerQueueResponse {
  instructions: SteerInstructions;
  queue: CatalogTrack[];
  discoveryIds: string[];
  source: "llm" | "rules";
}

import {
  getBaselineTracks,
  getDiscoveryTracks,
} from "@/data/musicCatalog";
import {
  SteerFilters,
  SteerInstructions,
  SteerQueueRequest,
} from "@/types/steerInstructions";
import { CatalogTrack } from "@/utils/catalogMapper";

const DEFAULT_FILTERS: SteerFilters = {
  popular_index_max: null,
  popular_index_min: null,
  bpm_match_current: false,
  bpm_tolerance: 8,
  speechiness_max: null,
  genre: null,
  energy_max: null,
  energy_min: null,
};

/** Mock speechiness derived from genre (catalog has no speechiness field). */
export function deriveSpeechiness(track: CatalogTrack): number {
  const map: Record<string, number> = {
    Focus: 0.04,
    "Low Energy": 0.1,
    Indie: 0.82,
    "Mainstream Pop": 0.94,
    "High Energy": 0.68,
  };
  return map[track.genre] ?? 0.5;
}

function sortByPopularIndex(tracks: CatalogTrack[]): CatalogTrack[] {
  return [...tracks].sort((a, b) => b.popular_index - a.popular_index);
}

function normalizeSlider(sliderPercent: number): 0 | 10 | 25 | 50 {
  if (sliderPercent <= 0) return 0;
  if (sliderPercent <= 10) return 10;
  if (sliderPercent <= 25) return 25;
  return 50;
}

/** Deterministic fallback when LLM is unavailable or returns invalid JSON. */
export function buildRulesInstructions(
  request: SteerQueueRequest
): SteerInstructions {
  const slider = normalizeSlider(request.sliderPercent);
  const prompt = (request.userPrompt ?? "").toLowerCase();

  const filters: SteerFilters = { ...DEFAULT_FILTERS };

  if (prompt.includes("strictly instrumental")) {
    filters.speechiness_max = 0.1;
  }
  if (prompt.includes("indie")) {
    filters.genre = "Indie";
  }
  if (prompt.includes("energy") || prompt.includes("upbeat")) {
    filters.energy_min = 0.7;
  }
  if (prompt.includes("chill") || prompt.includes("calm")) {
    filters.energy_max = 0.35;
  }

  switch (slider) {
    case 0:
      return {
        discovery_count: 0,
        keep_baseline_count: 10,
        filters,
      };
    case 10:
      return {
        discovery_count: 1,
        keep_baseline_count: 9,
        filters: {
          ...filters,
          popular_index_max: 39,
          bpm_match_current: true,
          bpm_tolerance: 8,
        },
      };
    case 25:
      return {
        discovery_count: 5,
        keep_baseline_count: 10,
        filters: {
          ...filters,
          popular_index_max: 60,
        },
      };
    case 50:
      return {
        discovery_count: 10,
        keep_baseline_count: 10,
        filters: {
          ...filters,
          popular_index_max: 100,
        },
      };
  }
}

function applyFilters(
  pool: CatalogTrack[],
  filters: SteerFilters,
  currentTrackBpm?: number
): CatalogTrack[] {
  return pool.filter((track) => {
    if (
      filters.popular_index_max !== null &&
      track.popular_index > filters.popular_index_max
    ) {
      return false;
    }
    if (
      filters.popular_index_min !== null &&
      track.popular_index < filters.popular_index_min
    ) {
      return false;
    }
    if (filters.genre && track.genre !== filters.genre) {
      return false;
    }
    if (filters.energy_max !== null && track.energy > filters.energy_max) {
      return false;
    }
    if (filters.energy_min !== null && track.energy < filters.energy_min) {
      return false;
    }
    if (
      filters.speechiness_max !== null &&
      deriveSpeechiness(track) > filters.speechiness_max
    ) {
      return false;
    }
    if (filters.bpm_match_current && currentTrackBpm !== undefined) {
      const delta = Math.abs(track.bpm - currentTrackBpm);
      if (delta > filters.bpm_tolerance) return false;
    }
    return true;
  });
}

function interleaveBaselineWithDiscovery(
  baseline: CatalogTrack[],
  discovery: CatalogTrack[]
): CatalogTrack[] {
  const queue: CatalogTrack[] = [];
  let b = 0;
  let d = 0;

  while (b < baseline.length || d < discovery.length) {
    if (b < baseline.length) {
      queue.push(baseline[b]);
      b += 1;
    }
    if (d < discovery.length) {
      queue.push(discovery[d]);
      d += 1;
    }
  }

  return queue;
}

function pickDiscoveryTracks(
  pool: CatalogTrack[],
  count: number
): CatalogTrack[] {
  if (count <= 0) return [];
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

/** Apply LLM/rules instructions against the local music catalog. */
export function applySteerInstructions(
  instructions: SteerInstructions,
  currentTrackBpm?: number
): { queue: CatalogTrack[]; discoveryIds: string[] } {
  const baseline = sortByPopularIndex(getBaselineTracks());
  const safeTracks = baseline.slice(0, instructions.keep_baseline_count);

  if (instructions.discovery_count === 0) {
    return { queue: baseline, discoveryIds: [] };
  }

  let discoveryPool = getDiscoveryTracks();
  discoveryPool = applyFilters(
    discoveryPool,
    instructions.filters,
    currentTrackBpm
  );

  if (discoveryPool.length === 0) {
    discoveryPool = getDiscoveryTracks();
  }

  const discovery = pickDiscoveryTracks(
    discoveryPool,
    instructions.discovery_count
  );

  return {
    queue: interleaveBaselineWithDiscovery(safeTracks, discovery),
    discoveryIds: discovery.map((t) => t.id),
  };
}

export function parseSteerInstructions(raw: unknown): SteerInstructions | null {
  if (!raw || typeof raw !== "object") return null;

  const obj = raw as Record<string, unknown>;
  const filtersRaw = obj.filters as Record<string, unknown> | undefined;

  if (
    typeof obj.discovery_count !== "number" ||
    typeof obj.keep_baseline_count !== "number" ||
    !filtersRaw
  ) {
    return null;
  }

  return {
    discovery_count: obj.discovery_count,
    keep_baseline_count: obj.keep_baseline_count,
    filters: {
      popular_index_max:
        typeof filtersRaw.popular_index_max === "number"
          ? filtersRaw.popular_index_max
          : null,
      popular_index_min:
        typeof filtersRaw.popular_index_min === "number"
          ? filtersRaw.popular_index_min
          : null,
      bpm_match_current: Boolean(filtersRaw.bpm_match_current),
      bpm_tolerance:
        typeof filtersRaw.bpm_tolerance === "number"
          ? filtersRaw.bpm_tolerance
          : 8,
      speechiness_max:
        typeof filtersRaw.speechiness_max === "number"
          ? filtersRaw.speechiness_max
          : null,
      genre:
        typeof filtersRaw.genre === "string" ? filtersRaw.genre : null,
      energy_max:
        typeof filtersRaw.energy_max === "number"
          ? filtersRaw.energy_max
          : null,
      energy_min:
        typeof filtersRaw.energy_min === "number"
          ? filtersRaw.energy_min
          : null,
    },
  };
}

export function extractJsonFromLlmText(text: string): unknown {
  const trimmed = text.trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const match = trimmed.match(/\{[\s\S]*\}/);
    if (match) {
      return JSON.parse(match[0]);
    }
    throw new Error("LLM response did not contain valid JSON");
  }
}

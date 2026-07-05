import {
  BASELINE_FOCUS_IDS,
  getBaselineTracks,
  getDiscoveryTracks,
  musicCatalog,
} from "@/data/musicCatalog";
import { CatalogTrack } from "@/utils/catalogMapper";

const DISCOVERY_INJECT_COUNT: Record<number, number> = {
  0: 0,
  10: 2,
  25: 5,
  50: 10,
};

function sortByPopularIndex(tracks: CatalogTrack[]): CatalogTrack[] {
  return [...tracks].sort((a, b) => b.popular_index - a.popular_index);
}

function pickDiscoveryTracks(
  pool: CatalogTrack[],
  count: number,
  refineVibe?: string
): CatalogTrack[] {
  if (count <= 0 || pool.length === 0) return [];

  let filtered = [...pool];

  if (refineVibe) {
    const query = refineVibe.toLowerCase();
    if (query.includes("indie")) {
      filtered = filtered.filter((t) => t.genre === "Indie");
    } else if (query.includes("instrumental") || query.includes("focus")) {
      filtered = filtered.filter((t) => t.energy < 0.5);
    } else if (query.includes("energy") || query.includes("upbeat")) {
      filtered = filtered.filter((t) => t.energy >= 0.7);
    } else if (query.includes("chill") || query.includes("calm")) {
      filtered = filtered.filter((t) => t.energy < 0.35);
    }
  }

  if (filtered.length === 0) filtered = [...pool];

  const shuffled = filtered.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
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

/**
 * Build the current queue from the DJ Steer discovery level.
 * At 0% only baseline focus tracks are included.
 */
export function buildQueue(
  discoveryLevel: number,
  refineVibe?: string
): CatalogTrack[] {
  const baseline = sortByPopularIndex(getBaselineTracks());

  if (discoveryLevel === 0) {
    return baseline;
  }

  const injectCount = DISCOVERY_INJECT_COUNT[discoveryLevel] ?? 0;
  const discoveryPool = getDiscoveryTracks();
  const injected = pickDiscoveryTracks(discoveryPool, injectCount, refineVibe);

  return interleaveBaselineWithDiscovery(baseline, injected);
}

export { BASELINE_FOCUS_IDS, musicCatalog };

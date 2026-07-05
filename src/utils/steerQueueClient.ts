import { CatalogTrack } from "@/utils/catalogMapper";
import { SteerInstructions } from "@/types/steerInstructions";

export interface SteerQueueApiResponse {
  instructions: SteerInstructions;
  queue: CatalogTrack[];
  discoveryIds: string[];
  source: "llm" | "rules";
  warning?: string;
}

export async function fetchSteerQueue(params: {
  sliderPercent: number;
  userPrompt?: string;
  currentTrackBpm?: number;
}): Promise<SteerQueueApiResponse> {
  const res = await fetch("/api/steer-queue", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? "Steer queue request failed");
  }

  return res.json();
}

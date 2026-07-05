import type { CatalogTrack } from "@/utils/catalogMapper";

export declare const BASELINE_FOCUS_IDS: string[];
export declare const musicCatalog: CatalogTrack[];
export declare function getBaselineTracks(): CatalogTrack[];
export declare function getDiscoveryTracks(): CatalogTrack[];
export declare function getTrackById(id: string): CatalogTrack | undefined;

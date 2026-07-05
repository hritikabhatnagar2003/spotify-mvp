export const DISCOVERY_SNAP_POINTS = [
  { value: 0, label: "Safe / No Discovery", short: "0%" },
  { value: 10, label: "Micro-Dose", short: "10%" },
  { value: 25, label: "Mild Blend", short: "25%" },
  { value: 50, label: "Deep Exploration", short: "50%" },
] as const;

export type DiscoveryLevel = (typeof DISCOVERY_SNAP_POINTS)[number]["value"];

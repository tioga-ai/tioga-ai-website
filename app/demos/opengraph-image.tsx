import { ogCard, OG_SIZE } from "@/lib/og-card";

export const runtime = "nodejs";
export const alt = "Four demos of what a write-capable agent can reach, each labeled for what it is";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    kicker: "Tioga AI · Demos",
    headline: "Four demos. Each one says what its data really is.",
    facts: ["Synthetic data", "Recorded data", "Nothing executes"],
    label: "No signup. Each demo page says whether its data is synthetic or recorded from Tioga's own estate.",
  });
}

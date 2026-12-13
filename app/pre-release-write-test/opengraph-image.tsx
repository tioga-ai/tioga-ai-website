import { ogCard, OG_SIZE } from "@/lib/og-card";
import { OFFER } from "@/lib/offer-config";

export const runtime = "nodejs";
export const alt = "Pre-Release Write Test: a fixed-fee test of one AI agent's write path before go-live";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    kicker: `Tioga AI · ${OFFER.name}`,
    headline: "Try to make the agent post what it should not, before it goes live",
    facts: [`${OFFER.price} fixed`, OFFER.termNote],
    label: "A test of one configuration in a test environment on stated dates.",
  });
}

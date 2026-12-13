// Single source of truth for the Fit Check -> Discovery Sprint path. The diagram on
// /ai-fit-check and the FAQ/"what happens at the end" copy on the same page read these,
// so a price change cannot leave the picture and the text disagreeing
// (tests/fit-check-path.spec.ts fails if they drift).
// Relaunch 2026-12-12: the Fit Check is the Scoping Session and the Sprint is the Pre-Release Write Test, so the
// figures now come from lib/offer-config.ts. The retired /ai-fit-check and /discovery-sprint pages still read this.
import { OFFER, SCOPING } from "@/lib/offer-config";

export const OFFER_PATH = {
  fitCheckPrice: SCOPING.price,
  sprintPrice: OFFER.price,
  sprintBalanceAfterCredit: "$3,500",
  creditDays: SCOPING.creditDays,
  readoutBusinessDays: 2,
  // What turns the credit on (decision 2026-10-18, Option A): the signed next-stage SOW inside the window.
  creditTrigger: "you sign the Sprint SOW within that window",
} as const;

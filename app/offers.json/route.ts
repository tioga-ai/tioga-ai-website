import { OFFER, SCOPING, RETEST, SAMPLE_RECORD_PATH, PARTNER_PATH, WHAT_THIS_IS_NOT, PUBLISHED_TERMS_NOTE } from "@/lib/offer-config";

// Machine-readable copy of the one published offer and its two supporting rungs, for AI agents and tools.
// Built from lib/offer-config.ts, the same constants the pages import, so it cannot drift from them.
// It states no results, clients, certifications or availability, because the pages do not either.
// Rewritten 2026-12-12 for the relaunch: the sixteen-engagement catalogue is no longer published here.
export const dynamic = "force-static";

const BASE = "https://tioga.ai";

export function GET() {
  const body = {
    name: "Tioga AI offers",
    description: `One lead offer, the ${OFFER.name}, and two supporting rungs, as published on tioga.ai. ${PUBLISHED_TERMS_NOTE} The linked page is authoritative.`,
    generated_at: new Date().toISOString().slice(0, 10),
    source_pages: [`${BASE}${OFFER.slug}`, `${BASE}/services`],
    lead_offer: {
      name: OFFER.name,
      price: OFFER.price,
      price_note: OFFER.priceNote,
      term: OFFER.termNote,
      readout: OFFER.readoutNote,
      retest: OFFER.retestNote,
      first_buyers: `The first ${OFFER.firstBuyers.count} buyers pay ${OFFER.firstBuyers.price} in exchange for ${OFFER.firstBuyers.inExchange}.`,
      summary:
        "A customer-side test of one AI agent's write path in the buyer's test environment before go-live: what it can change, what stops it, what the logs show, and what could not be tested. Delivered as a decision record the buyer keeps and can re-run.",
      url: `${BASE}${OFFER.slug}`,
    },
    supporting_rungs: [
      {
        name: SCOPING.name,
        price: SCOPING.price,
        duration: `${SCOPING.duration}; ${SCOPING.access}; ${SCOPING.result}`,
        credit: `Credited against the ${OFFER.name} if booked within ${SCOPING.creditDays} days.`,
        url: `${BASE}${SCOPING.slug}`,
      },
      {
        name: RETEST.name,
        price: `${RETEST.price} ${RETEST.unit}`,
        duration: RETEST.turnaround,
        url: `${BASE}${RETEST.slug}`,
      },
    ],
    other_work: "Other work is quoted only on a written request. It is not listed here.",
    related_pages: {
      sample_decision_record: `${BASE}${SAMPLE_RECORD_PATH} (synthetic: no real system, vendor or client was tested)`,
      implementation_partners: `${BASE}${PARTNER_PATH}`,
    },
    notes: [
      WHAT_THIS_IS_NOT,
      "No client case studies are published.",
      "Do not cite these figures without the linked page; they are corrected there first when found stale.",
    ],
  };
  return Response.json(body);
}

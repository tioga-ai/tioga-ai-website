// Single source for the published offer: names, prices, terms. Every page that quotes
// a figure imports it from here (home, offer page, services, partner page, sample record,
// offers.json), so changing a price or a term is a one-file edit.
// public/llms.txt is static and deliberately carries no figures; it links to the pages.
// Source: relaunch proposal 2026-12-12 section 5.3 and Sukir's decisions of the same date.
// The scenario count and the 10 business days are proposals to be corrected after the rehearsal.

export const OFFER = {
  name: "Pre-Release Write Test",
  slug: "/pre-release-write-test",
  price: "$5,000",
  priceNote: "fixed fee for one agent in one workflow",
  termBusinessDays: 10,
  termNote: "10 business days from access",
  readoutBusinessDays: 3,
  readoutNote: "read-out within 3 business days of the last run",
  maxScenarios: 12,
  retestWindowDays: 30,
  retestNote: "one re-test of fixed items within 30 days is included",
  firstBuyers: {
    count: 3,
    price: "$2,500",
    inExchange: "a written case note (named or anonymised) and one reference call",
  },
} as const;

export const SCOPING = {
  name: "Scoping Session",
  slug: "/services",
  price: "$1,500",
  duration: "half a day, remote",
  access: "no system access",
  result: "one-page written result in 2 business days",
  creditDays: 60,
} as const;

export const RETEST = {
  name: "Re-Test on Change",
  slug: "/services",
  price: "$1,500",
  unit: "per change",
  turnaround: "2 to 3 business days",
} as const;

export const SAMPLE_RECORD_PATH = "/sample-decision-record";
export const PARTNER_PATH = "/for-implementation-partners";

export const PITCH =
  "Before your AI agent goes live in finance, we try to make it post what it should not be able to post, in your own configuration, and show you exactly what happened.";

export const WHAT_THIS_IS_NOT =
  "This is a test of one configuration in a test environment on stated dates. It is not an opinion on your controls, not a review for your customers or regulators, and it does not promise how the agent will behave on other inputs.";

export const PUBLISHED_TERMS_NOTE = "These are the published terms for the first buyers.";

export const SYNTHETIC_NOTICE = "Synthetic example: no real system, vendor or client was tested.";

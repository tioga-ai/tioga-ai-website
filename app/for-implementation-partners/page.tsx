import type { Metadata } from "next";
import TrackedCTA from "@/components/TrackedCTA";
import WhatThisIsNot from "@/components/WhatThisIsNot";
import Link from "next/link";
import { CAL_LINK } from "@/lib/site-config";
import { OFFER, SAMPLE_RECORD_PATH } from "@/lib/offer-config";

const DESC = `We add one step to your go-live: a write test of the agent against the client's approval rules, with findings delivered to you and the client together. We do not sell the build and we do not ask for the account.`;

export const metadata: Metadata = {
  title: "For implementation partners",
  description: DESC,
  alternates: { canonical: "/for-implementation-partners" },
  openGraph: { images: ["/opengraph-image"], title: "For implementation partners — Tioga AI", description: DESC },
  twitter: { card: "summary_large_image", title: "For implementation partners — Tioga AI", description: DESC, images: ["/opengraph-image"] },
};

const POINTS = [
  { t: "What the test adds to a go-live", d: "One write test of the agent against the client's approval rules, in the client's test environment, before the release date. It sits beside your acceptance testing and uses the platform's own tools where they exist." },
  { t: "Findings go to both of you", d: "The decision record is delivered to the partner and the client together, so nobody hears the result second-hand." },
  { t: "No build, no account grab", d: "Tioga does not sell the build and does not ask for the account." },
];

export default function ForImplementationPartnersPage() {
  return (
    <main id="main-content" className="min-h-screen" style={{ background: "var(--bg-dark)", color: "var(--text)" }}>
      <section className="pt-36 pb-20 px-6 max-w-3xl mx-auto">
        <h1 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight text-balance" style={{ color: "var(--text)" }}>
          For implementation partners
        </h1>
        <p className="text-xl text-[var(--text-muted)] leading-relaxed mb-10">{DESC}</p>

        <div className="space-y-3 mb-10">
          {POINTS.map((x) => (
            <div key={x.t} className="p-5 rounded-2xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
              <h2 className="font-semibold text-base mb-1" style={{ color: "var(--text)" }}>{x.t}</h2>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-10">
          The test is the {OFFER.name}: {OFFER.price} fixed for one agent in one workflow, {OFFER.termNote}. Terms and scope are on the{" "}
          <Link href={OFFER.slug} className="underline underline-offset-2 hover:text-[var(--text)] transition-colors" style={{ color: "var(--accent)" }}>offer page</Link>; the shape of the deliverable is in the{" "}
          <Link href={SAMPLE_RECORD_PATH} className="underline underline-offset-2 hover:text-[var(--text)] transition-colors" style={{ color: "var(--accent)" }}>synthetic sample decision record</Link>.
        </p>

        <WhatThisIsNot className="mb-10" />

        <div className="text-center">
          <TrackedCTA
            href={CAL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            event="cta_book_call"
            data={{ location: "partner_page" }}
            className="inline-block px-8 py-3.5 rounded-xl text-white font-semibold transition-all hover:opacity-90"
            style={{ background: "var(--accent-dark)" }}
          >
            Book a 20-minute call
          </TrackedCTA>
        </div>
      </section>
    </main>
  );
}

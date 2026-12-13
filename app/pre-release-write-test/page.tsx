import type { Metadata } from "next";
import Link from "next/link";
import TrackedCTA from "@/components/TrackedCTA";
import WhatThisIsNot from "@/components/WhatThisIsNot";
import { CAL_LINK } from "@/lib/site-config";
import { OFFER, SCOPING, RETEST, SAMPLE_RECORD_PATH, PARTNER_PATH, PITCH, PUBLISHED_TERMS_NOTE } from "@/lib/offer-config";

const DESC = `A customer-side test of one AI agent's write path before it goes live in finance. ${OFFER.price} fixed, ${OFFER.termBusinessDays} business days from access, one decision record you keep and can re-run.`;

export const metadata: Metadata = {
  title: `${OFFER.name}: test an AI agent's write path before go-live`,
  description: DESC,
  alternates: { canonical: OFFER.slug },
  openGraph: { images: ["/opengraph-image"], title: `${OFFER.name} — Tioga AI`, description: DESC },
  twitter: { card: "summary_large_image", title: `${OFFER.name} — Tioga AI`, description: DESC, images: ["/opengraph-image"] },
};

const link = "underline underline-offset-2 hover:text-[var(--text)] transition-colors";
const card = { background: "var(--bg-card)", border: "1px solid var(--border)" } as const;

const STEPS = [
  { t: "Day 1: read and agree", d: "We read what the platform's own controls and test tools show, and agree the pass criteria with the release owner." },
  { t: `Run up to ${OFFER.maxScenarios} scenarios`, d: "Over-authority, split, duplicate, wrong-period and approval-bypass attempts against the one workflow, in your test environment." },
  { t: "Decision record", d: "What was tested, what posted, what was blocked, what the logs show, what could not be tested, and how to re-run it." },
];

export default function PreReleaseWriteTestPage() {
  return (
    <main id="main-content" className="min-h-screen" style={{ background: "var(--bg-dark)", color: "var(--text)" }}>
      <section className="pt-36 pb-20 px-6 max-w-3xl mx-auto">
        <h1 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight text-balance" style={{ color: "var(--text)" }}>
          {OFFER.name}
        </h1>
        <p className="text-xl text-[var(--text-muted)] leading-relaxed mb-8">{PITCH}</p>

        <div className="p-6 rounded-2xl mb-10" style={card}>
          <p className="text-3xl font-bold mb-1" style={{ color: "var(--accent)" }}>{OFFER.price}</p>
          <p className="text-sm text-[var(--text-muted)] mb-4">{OFFER.priceNote}</p>
          <ul className="list-disc pl-5 space-y-1 text-sm text-[var(--text-muted)]">
            <li>{OFFER.termNote}</li>
            <li>{OFFER.readoutNote}</li>
            <li>{OFFER.retestNote}</li>
          </ul>
          <p className="text-sm text-[var(--text-muted)] mt-4">
            The first {OFFER.firstBuyers.count} buyers pay {OFFER.firstBuyers.price} in exchange for {OFFER.firstBuyers.inExchange}. {PUBLISHED_TERMS_NOTE}
          </p>
        </div>

        <div className="space-y-4 text-[var(--text-muted)] leading-relaxed mb-12">
          <p>
            Your system&apos;s supplier says its agent asks for approval and keeps a record. We test that in your set-up, on your approval limits, before the release date. Fixed fee, one workflow, a short decision record you keep and can re-run after any change.
          </p>
          <p>
            It is a customer-side test of one agent&apos;s write path in your test environment: what it can change, what stops it, what your logs show afterwards, and what we could not test. It sits beside your implementer&apos;s acceptance testing and uses the platform&apos;s own tools where they exist. Implementation partners: see{" "}
            <Link href={PARTNER_PATH} className={link} style={{ color: "var(--accent)" }}>how the test fits a go-live</Link>.
          </p>
        </div>

        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>How it runs</h2>
        <ol className="space-y-3 mb-12 list-none p-0">
          {STEPS.map((s, i) => (
            <li key={s.t} className="flex gap-4 p-5 rounded-2xl" style={card}>
              <span className="text-lg font-bold font-mono shrink-0 w-6 text-center" style={{ color: "var(--accent)" }}>{i + 1}</span>
              <div>
                <p className="font-semibold text-sm mb-1" style={{ color: "var(--text)" }}>{s.t}</p>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>Around the test</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          <div className="p-5 rounded-2xl" style={card}>
            <h3 className="font-semibold mb-1" style={{ color: "var(--text)" }}>{SCOPING.name}: {SCOPING.price}</h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              For a buyer with several write-capable agents and no agreed first workflow: rank the workflows by write exposure, name the release owner, confirm a test environment exists. {SCOPING.duration}, {SCOPING.access}, {SCOPING.result}. Credited against the test if booked within {SCOPING.creditDays} days.
            </p>
          </div>
          <div className="p-5 rounded-2xl" style={card}>
            <h3 className="font-semibold mb-1" style={{ color: "var(--text)" }}>{RETEST.name}: {RETEST.price} {RETEST.unit}</h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Re-run the agreed scenarios after a configuration, release or model change, and receive an updated decision record in {RETEST.turnaround}.
            </p>
          </div>
        </div>

        <WhatThisIsNot className="mb-12" />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <TrackedCTA
            href={SAMPLE_RECORD_PATH}
            event="cta_see_sample_record"
            data={{ location: "offer_page" }}
            className="px-8 py-3.5 rounded-xl text-white font-semibold transition-all hover:opacity-90"
            style={{ background: "var(--accent-dark)" }}
          >
            See the sample decision record
          </TrackedCTA>
          <TrackedCTA
            href={CAL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            event="cta_book_call"
            data={{ location: "offer_page" }}
            className="px-8 py-3.5 rounded-xl font-semibold transition-all hover:border-slate-500"
            style={{ border: "1px solid var(--border)", color: "var(--text-muted)" }}
          >
            Book a 20-minute call
          </TrackedCTA>
        </div>
      </section>
    </main>
  );
}

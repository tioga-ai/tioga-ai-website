import type { Metadata } from "next";
import Link from "next/link";
import TrackedCTA from "@/components/TrackedCTA";
import { OFFER, SCOPING, RETEST, PUBLISHED_TERMS_NOTE } from "@/lib/offer-config";

const DESC = `Three rungs: a ${SCOPING.name} (${SCOPING.price}), the ${OFFER.name} (${OFFER.price} fixed) and a ${RETEST.name} (${RETEST.price} ${RETEST.unit}). Customer-side testing of an AI agent's write path before go-live.`;

export const metadata: Metadata = {
  title: "Services",
  description: DESC,
  alternates: { canonical: "/services" },
  openGraph: { images: ["/opengraph-image"], title: "Services — Tioga AI", description: DESC },
  twitter: { card: "summary_large_image", title: "Services — Tioga AI", description: DESC, images: ["/opengraph-image"] },
};

const link = "underline underline-offset-2 hover:text-[var(--text)] transition-colors";

const RUNGS = [
  {
    name: SCOPING.name,
    price: SCOPING.price,
    line: `${SCOPING.duration}, ${SCOPING.access}, ${SCOPING.result}. For a buyer with several write-capable agents and no agreed first workflow. Credited against the test if booked within ${SCOPING.creditDays} days.`,
    href: null as string | null,
  },
  {
    name: OFFER.name,
    price: OFFER.price,
    line: `One agent, one workflow, your test environment. ${OFFER.termNote}; ${OFFER.readoutNote}; ${OFFER.retestNote}.`,
    href: OFFER.slug,
  },
  {
    name: RETEST.name,
    price: `${RETEST.price} ${RETEST.unit}`,
    line: `Re-run the agreed scenarios after a configuration, release or model change. ${RETEST.turnaround}.`,
    href: null,
  },
];

export default function ServicesPage() {
  return (
    <main id="main-content" className="min-h-screen" style={{ background: "var(--bg-dark)", color: "var(--text)" }}>
      <section className="pt-36 pb-20 px-6 max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-4" style={{ color: "var(--text)" }}>Services</h1>
        <p className="text-[var(--text-muted)] text-lg max-w-2xl leading-relaxed mb-10">
          Three rungs, one question: can this agent write something it should not, in your configuration? {PUBLISHED_TERMS_NOTE}
        </p>
        <ol className="grid md:grid-cols-3 gap-6 list-none p-0 mb-10">
          {RUNGS.map((r, i) => (
            <li key={r.name} className="flex flex-col p-6 rounded-2xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
              <span className="text-xs font-mono mb-2" style={{ color: "var(--text-muted)" }}>Rung {i + 1}</span>
              <h2 className="text-lg font-bold mb-1" style={{ color: "var(--text)" }}>{r.name}</h2>
              <p className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>{r.price}</p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed flex-1">{r.line}</p>
              {r.href && (
                <Link href={r.href} className={`mt-4 text-sm ${link}`} style={{ color: "var(--accent)" }}>Read the offer →</Link>
              )}
            </li>
          ))}
        </ol>
        <p className="text-sm text-[var(--text-muted)] mb-10">
          Other work by request:{" "}
          <Link href="/services/other-engagements" className={link} style={{ color: "var(--accent)" }}>other engagements</Link>.
        </p>
        <TrackedCTA
          href="/contact"
          event="cta_contact"
          data={{ location: "services_page" }}
          className="inline-block px-8 py-3.5 rounded-xl text-white font-semibold transition-all hover:opacity-90"
          style={{ background: "var(--accent-dark)" }}
        >
          Start a conversation
        </TrackedCTA>
      </section>
    </main>
  );
}

import Link from "next/link";
import TrackedCTA from "@/components/TrackedCTA";
import WhatThisIsNot from "@/components/WhatThisIsNot";
import { CAL_LINK } from "@/lib/site-config";
import { FEATURED_DEMOS } from "@/lib/featured-demos";
import { OFFER, SAMPLE_RECORD_PATH, PARTNER_PATH } from "@/lib/offer-config";

// Relaunch home page (2026-12-12): one headline, one paragraph, the fixed fee, three "what you get"
// lines, one "what this is not" block, two buttons. Everything else sits below the fold.
// Copy source: relaunch proposal 2026-12-12 section 5.1. Prices and terms come from lib/offer-config.ts.
const GET = [
  "A test of what the agent can post, run in your own configuration and test environment.",
  "A decision record: what was tested, what posted, what was blocked, what the logs show and what could not be tested.",
  `A re-test of the fixed items within ${OFFER.retestWindowDays} days, included in the fee.`,
];

export default function HomePage() {
  return (
    <main id="main-content" className="min-h-screen" style={{ background: "var(--bg-dark)", color: "var(--text)" }}>
      <section className="pt-36 pb-16 px-6 max-w-4xl mx-auto">
        <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-balance mb-6" style={{ color: "var(--text)" }}>
          Before your AI agent goes live in finance, we try to make it post what it should not be able to post.
        </h1>
        <p className="text-xl text-[var(--text-muted)] leading-relaxed mb-8 max-w-3xl">
          We do it in your own configuration and show you exactly what happened. Your system&apos;s supplier says its agent asks for approval and keeps a record; we test that on your approval limits, before the release date. One agent, one workflow, a short decision record you keep and can re-run after any change.
        </p>

        <div className="p-6 rounded-2xl mb-8" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
          <p className="text-3xl font-bold mb-1" style={{ color: "var(--accent)" }}>
            {OFFER.price} <span className="text-base font-medium text-[var(--text-muted)]">fixed fee · {OFFER.termNote}</span>
          </p>
          <p className="text-sm text-[var(--text-muted)]">
            The {OFFER.name}: {OFFER.priceNote}. The first {OFFER.firstBuyers.count} buyers pay {OFFER.firstBuyers.price} in exchange for {OFFER.firstBuyers.inExchange}.{" "}
            <Link href={OFFER.slug} className="underline underline-offset-2 hover:text-[var(--text)] transition-colors" style={{ color: "var(--accent)" }}>Terms and scope</Link>
          </p>
        </div>

        <h2 className="text-xs font-mono uppercase tracking-wide mb-3" style={{ color: "var(--accent)" }}>What you get</h2>
        <ul className="space-y-3 mb-8 list-none p-0">
          {GET.map((g) => (
            <li key={g} className="p-4 rounded-2xl text-sm text-[var(--text-muted)] leading-relaxed" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
              {g}
            </li>
          ))}
        </ul>

        <WhatThisIsNot className="mb-8" />

        <div className="flex flex-col sm:flex-row gap-4" data-testid="hero-cta-group">
          <TrackedCTA
            href={SAMPLE_RECORD_PATH}
            event="cta_see_sample_record"
            data={{ location: "home_hero" }}
            className="px-8 py-3.5 rounded-xl text-white font-semibold text-center transition-all hover:opacity-90"
            style={{ background: "var(--accent-dark)" }}
          >
            See the sample decision record
          </TrackedCTA>
          <TrackedCTA
            href={CAL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            event="cta_book_call"
            data={{ location: "home_hero" }}
            className="px-8 py-3.5 rounded-xl font-semibold text-center transition-all hover:border-slate-500"
            style={{ border: "1px solid var(--border)", color: "var(--text-muted)" }}
          >
            Book a 20-minute call
          </TrackedCTA>
        </div>
      </section>

      <section className="px-6 pb-20 max-w-5xl mx-auto" aria-labelledby="home-demos">
        <h2 id="home-demos" className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>Demos</h2>
        <p className="text-sm text-[var(--text-muted)] mb-6 max-w-2xl">
          Four interactive demos. Each page says whether its data is synthetic or recorded from Tioga&apos;s own estate.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {FEATURED_DEMOS.map((d) => (
            <Link
              key={d.href}
              href={d.href}
              className="block p-5 rounded-2xl transition-all hover:border-slate-500"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
            >
              <p className="text-xs font-mono mb-2" style={{ color: "var(--text-muted)" }}>{d.tier}</p>
              <p className="font-semibold mb-1" style={{ color: "var(--text)" }}>{d.title}</p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{d.desc}</p>
            </Link>
          ))}
        </div>
        <p className="text-sm text-[var(--text-muted)]">
          Implementation partner?{" "}
          <Link href={PARTNER_PATH} className="underline underline-offset-2 hover:text-[var(--text)] transition-colors" style={{ color: "var(--accent)" }}>
            See how the test fits a go-live
          </Link>
          .
        </p>
      </section>
    </main>
  );
}

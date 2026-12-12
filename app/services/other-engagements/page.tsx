import type { Metadata } from "next";
import Link from "next/link";
import { PRACTICES, isCore } from "@/lib/practices";
import ServiceCard from "@/components/ServiceCard";

// Secondary catalog page (website review fix 6, decided 2026-12-12). Hidden preview: noindex, not in the
// sitemap (app/sitemap.ts NOINDEX_ROUTES), not in the primary nav. Lift those until it is deliberately published.
export const metadata: Metadata = {
  title: "Other engagements",
  description: "The remaining Tioga AI engagements, priced or scoped on request, across automation, ERP agent layers, and AI governance.",
  alternates: { canonical: "/services/other-engagements" },
  robots: { index: false, follow: false },
};

export default function OtherEngagementsPage() {
  const groups = PRACTICES.map((practice) => ({ practice, offers: practice.offers.filter((o) => !isCore(o)) })).filter(
    (g) => g.offers.length > 0
  );
  return (
    <main id="main-content" className="min-h-screen" style={{ background: "var(--bg-dark)", color: "var(--text)" }}>
      <section className="pt-36 pb-20 px-6 max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-6" style={{ color: "var(--text)" }}>Other engagements</h1>
        <p className="text-[var(--text-muted)] text-lg max-w-2xl leading-relaxed mb-4">
          The rest of Tioga AI&apos;s sixteen engagements. Some show a price range and timeline; build and write-path engagements are scoped on request. The core engagements are on the{" "}
          <Link href="/services" style={{ color: "var(--accent)" }} className="underline hover:text-[var(--text)] transition-colors">
            Services
          </Link>{" "}
          page.
        </p>
        <p className="text-[var(--text-muted)] text-sm max-w-2xl leading-relaxed mb-16">
          Every engagement starts with a 5-day{" "}
          <Link href="/discovery-sprint" style={{ color: "var(--accent)" }} className="underline hover:text-[var(--text)] transition-colors">
            Discovery Sprint
          </Link>{" "}
          ($5,000 flat, prototype included) that scopes the work before any larger commitment, credited toward the engagement if you move forward.
        </p>

        <div className="space-y-16">
          {groups.map(({ practice, offers }) => (
            <div key={practice.key}>
              <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{practice.name}</h2>
              <p className="text-sm text-[var(--text-muted)] max-w-2xl leading-relaxed mb-6">{practice.blurb}</p>
              <div className="space-y-4">
                {offers.map((offer) => (
                  <ServiceCard key={offer.name} offer={offer} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/contact"
            className="inline-block px-8 py-3.5 rounded-xl text-white font-semibold transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-dark))" }}
          >
            Start a conversation
          </Link>
        </div>
      </section>
    </main>
  );
}

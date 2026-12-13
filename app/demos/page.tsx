import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { FEATURED_DEMOS } from "@/lib/featured-demos";
import { OFFER, SAMPLE_RECORD_PATH } from "@/lib/offer-config";

export const metadata: Metadata = {
  title: "Live AI Demos",
  description:
    "Four interactive demos of what a write-capable agent can reach and what stops it. Each states whether it uses synthetic data or recorded data from Tioga's own estate. For the lead deliverable, see the synthetic sample decision record.",
  alternates: { canonical: "/demos" },
  openGraph: {
    title: "Live AI Demos — Tioga AI",
    description: "Four interactive demos of what a write-capable agent can reach and what stops it.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Live AI Demos — Tioga AI",
    description: "Four interactive demos of what a write-capable agent can reach and what stops it.",
  },
};

// Older deep links such as /demos?tab=invoice go to the full index, which moved to /demos/all.
export default async function DemosPage({ searchParams }: { searchParams: Promise<{ tab?: string | string[] }> }) {
  const { tab } = await searchParams;
  if (typeof tab === "string" && /^[a-z0-9-]{1,40}$/.test(tab)) redirect(`/demos/all?tab=${tab}`);

  return (
    <main id="main-content" className="min-h-screen" style={{ background: "var(--bg-dark)", color: "var(--text)" }}>
      <section className="pt-36 pb-20 px-6 max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-4" style={{ color: "var(--text)" }}>Demos</h1>
        <p className="text-lg text-[var(--text-muted)] leading-relaxed max-w-2xl mb-10">
          Four interactive demos of what a write-capable agent can reach and what stops it. Each page says what its data is.
          The lead deliverable is a decision record: see the{" "}
          <Link href={SAMPLE_RECORD_PATH} className="underline underline-offset-2 hover:text-[var(--text)] transition-colors" style={{ color: "var(--accent)" }}>
            synthetic sample
          </Link>{" "}
          or read about the{" "}
          <Link href={OFFER.slug} className="underline underline-offset-2 hover:text-[var(--text)] transition-colors" style={{ color: "var(--accent)" }}>
            {OFFER.name}
          </Link>
          .
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {FEATURED_DEMOS.map((d) => (
            <div key={d.href} className="relative flex flex-col p-6 rounded-2xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
              <span
                className="self-start mb-3 text-xs font-mono px-2 py-0.5 rounded-full"
                style={{ color: "var(--text-muted)", background: "var(--bg-dark)", border: "1px solid var(--border)" }}
              >
                {d.tier}
              </span>
              <h2 className="text-lg font-bold mb-2" style={{ color: "var(--text)" }}>
                <Link href={d.href} className="hover:underline">{d.title}</Link>
              </h2>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{d.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

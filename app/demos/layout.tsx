import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live AI Demos",
  description:
    "Four interactive demos of what a write-capable agent can reach and what stops it. Each states whether it uses synthetic data or recorded data from Tioga's own estate.",
  alternates: { canonical: "/demos" },
  openGraph: {
    images: ["/opengraph-image"],
    title: "Live AI Demos — Tioga AI",
    description:
      "Four interactive demos of what a write-capable agent can reach and what stops it.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Live AI Demos — Tioga AI",
    description: "Four interactive demos of what a write-capable agent can reach and what stops it.",
    images: ["/opengraph-image"],
  },
};

export default function DemosLayout({ children }: { children: React.ReactNode }) {
  return children;
}

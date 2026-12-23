import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SAP Joule Capability Gate Map — Tioga AI",
  description:
    "SAP says 200+ agents automate your business. See what's actually documented to write versus view-and-hand-off, and two real worked examples of the gates a capability sits behind — straight from SAP's own Joule Capabilities Guide.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/demos/joule-capability-gate-map" },
  openGraph: {
    images: ["/opengraph-image"],
    title: "SAP Joule Capability Gate Map — Tioga AI",
    description:
      "The gap between SAP's 200+ agent count and what's documented to write, plus two real worked examples of how a Joule capability is gated.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SAP Joule Capability Gate Map — Tioga AI",
    description: "The gap between SAP's 200+ agent count and what's documented to write, plus two real worked examples of how a Joule capability is gated.",
    images: ["/opengraph-image"],
  },
};

export default function JouleCapabilityGateMapLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

import { WHAT_THIS_IS_NOT } from "@/lib/offer-config";

// The scope disclaimer from the relaunch proposal (5.1). Text lives in lib/offer-config.ts.
export default function WhatThisIsNot({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-labelledby="what-this-is-not"
      className={`p-6 rounded-2xl ${className}`}
      style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
    >
      <h2 id="what-this-is-not" className="text-xs font-mono uppercase tracking-wide mb-2" style={{ color: "var(--accent)" }}>
        What this is not
      </h2>
      <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{WHAT_THIS_IS_NOT}</p>
    </aside>
  );
}

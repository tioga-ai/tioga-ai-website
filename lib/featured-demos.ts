// The four demos featured on the home page, in navigation and on /demos.
// Chosen 2026-12-12: none runs against, or is framed around, a vendor's system. The featured copy
// here names no vendor; the context-window page mentions one HR system once, to say it is not connected.
// Only one of the four (context-window minimisation) runs on synthetic data; the other
// three show recorded data from Tioga's own automation estate, and say so on their pages.
// The remaining demo pages stay reachable by direct URL and at /demos/all (unlinked).
export const FEATURED_DEMOS = [
  {
    href: "/demos/agent-checkpoint-walk",
    title: "The Checkpoint Walk",
    desc: "Pick one write an automated job can make and watch what happens at its approval gate. Recorded data from Tioga's own estate; nothing executes.",
    tier: "Recorded data, nothing executes",
  },
  {
    href: "/demos/agent-reach-map",
    title: "The Reach Map",
    desc: "What is each automated job authorised to touch, and at which approval tier. A dated excerpt of Tioga's own estate.",
    tier: "Recorded data, dated excerpt",
  },
  {
    href: "/demos/context-window-data-minimization",
    title: "Context-Window Data Minimization",
    desc: "The same question answered by an agent that pulls whole records and by one held to a field allowlist, with a log of the fields each one saw.",
    tier: "100% synthetic data",
  },
  {
    href: "/demos/automation-oversight",
    title: "Automation Oversight",
    desc: "The propose-and-approve record across Tioga's own automations: what a review found and what a person approved before anything changed.",
    tier: "Recorded data, Tioga's own estate",
  },
] as const;

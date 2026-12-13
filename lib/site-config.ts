export const CAL_LINK = "https://cal.com/tioga-ai/introduction-chat";

// Shared by any 3D/WebGL surface that reads brand colors at runtime instead
// of hardcoding hex literals (repo convention — see CLAUDE.md). Was defined
// locally inside ShowcaseScene.tsx; pulled out here once a second real
// call site (the homepage hero field) needed the same helper.
export function readCssToken(name: string): string {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || "white";
}

// Founder details for /about and article bylines. Every field is empty on purpose.
// Do NOT fill these in from memory, from git history or from any other file: the
// prior-employer check is still pending (relaunch proposal 2026-12-12, fix 6), and
// a wrong name or history on a public page is worse than none. Pages render the
// name, history and link blocks ONLY when the matching field is filled, so with
// the current values the site shows its existing principal-led wording and nothing
// that looks like a placeholder. To publish: set name, add operatingHistory lines
// (plain sentences, each one the founder has confirmed), set linkedinUrl.
export interface FounderConfig {
  name: string | null;
  operatingHistory: string[];
  linkedinUrl: string | null;
}

export const FOUNDER: FounderConfig = {
  name: null,
  operatingHistory: [],
  linkedinUrl: null,
};

import { test, expect } from "@playwright/test";
import { OFFER, SCOPING, RETEST, SYNTHETIC_NOTICE, WHAT_THIS_IS_NOT } from "../lib/offer-config";
import { FEATURED_DEMOS } from "../lib/featured-demos";
import { LEGACY_NOINDEX_ROUTES } from "../lib/legacy-noindex";
import { FOUNDER } from "../lib/site-config";
import { PRACTICES } from "../lib/practices";

// Structural checks only — no AI calls, no cost, runs on every push/PR.
// Catches broken pages, broken nav, and the "every page has the same
// <title>" SEO regression found during the 2026-07-27 audit.

const PAGES = [
  { path: "/", title: "Tioga AI — Test Your AI Agent's Write Path Before Go-Live" },
  { path: "/pre-release-write-test", title: `${OFFER.name}: test an AI agent's write path before go-live — Tioga AI` },
  { path: "/sample-decision-record", title: "Sample decision record (synthetic example) — Tioga AI" },
  { path: "/for-implementation-partners", title: "For implementation partners — Tioga AI" },
  { path: "/demos/agent-checkpoint-walk", title: "The Checkpoint Walk — Tioga AI" },
  { path: "/demos/agent-reach-map", title: "The Reach Map — Tioga AI" },
  { path: "/demos/automation-oversight", title: "Automation Oversight — Tioga AI" },
  { path: "/services", title: "Services — Tioga AI" },
  { path: "/mcp", title: "MCP Integrations — Tioga AI" },
  { path: "/mcp/vs-custom-integration", title: "MCP vs. Custom Integration — Tioga AI" },
  { path: "/mcp/vs-rpa", title: "MCP vs. RPA — Tioga AI" },
  { path: "/demos", title: "Demos — Tioga AI" },
  { path: "/demos/governance-ledger", title: "Governance Ledger Demo — Tioga AI" },
  { path: "/demos/ap-exception-workflow", title: "Governed AP Exception Workflow Demo — Tioga AI" },
  { path: "/demos/quickbooks-bill-approval", title: "Governed QuickBooks Bill Approval Demo — Tioga AI" },
  { path: "/demos/capital-equipment-order", title: "Governed Capital Equipment Order Booking Demo — Tioga AI" },
  { path: "/demos/field-service-classification", title: "Governed Field Service Billable Classification Demo — Tioga AI" },
  { path: "/demos/erp-reporting-copilot", title: "ERP Reporting Copilot Demo — Tioga AI" },
  { path: "/demos/composed-evidence", title: "Composed Evidence Demo — Tioga AI" },
  { path: "/demos/fusion-ai-readiness-assessment", title: "Oracle Fusion Cloud AI-Readiness Assessment — Tioga AI" },
  { path: "/demos/agent-autonomy-mapper", title: "Agent Autonomy Tier Mapper — Tioga AI" },
  { path: "/demos/agent-write-path-exposure-check", title: "Agent Write-Path Exposure Check — Tioga AI" },
  { path: "/trust/evidence-map", title: "Agent Action Evidence Map — Tioga AI" },
  { path: "/articles/vendor-governance-is-vendor-evidence", title: "A Vendor's Governance Module Is the Vendor's Evidence About Itself — Tioga AI" },
  { path: "/demos/context-window-data-minimization", title: "Context-Window Data Minimization Demo — Tioga AI" },
  { path: "/demos/timecard-exception-shadow-mode", title: "Timecard Exception Agent, Shadow-Mode Demo — Tioga AI" },
  { path: "/demos/headcount-forecast-draft-provenance", title: "Headcount Forecast Draft, Per-Cell Provenance Demo — Tioga AI" },
  { path: "/proof", title: "Proof — Tioga AI" },
  { path: "/about", title: "About — Tioga AI" },
  { path: "/contact", title: "Contact — Tioga AI" },
  { path: "/trust", title: "Trust & Governance — Tioga AI" },
  { path: "/trust/eu-ai-act", title: "EU AI Act Exposure — Tioga AI" },
  { path: "/trust/eu-ai-act/calculator", title: "EU AI Act Readiness Calculator — Tioga AI" },
  { path: "/trust/framework-mapping", title: "NIST AI RMF ↔ ISO 42001 ↔ EU AI Act Mapping — Tioga AI" },
  { path: "/engineering", title: "How I Built It — Tioga AI" },
  { path: "/engineering/invoice-processing", title: "How I Built the Invoice Processing Demo — Tioga AI" },
  { path: "/engineering/email-triage", title: "How I Built the Email Triage Demo — Tioga AI" },
  { path: "/engineering/fusion-ai-readiness-assessment", title: "How I Built the Fusion Cloud AI-Readiness Assessment Demo — Tioga AI" },
  { path: "/showcase", title: "The Gateway Corridor — Tioga AI" },
  { path: "/changelog", title: "Build Log — Tioga AI" },
  { path: "/samples/discovery-sprint-scope.html", title: "Sample: 5-Day Discovery Sprint Scope — Tioga AI" },
  { path: "/samples/governance-evidence-excerpt.html", title: "Sample: Governance Evidence Excerpt — Tioga AI" },
  { path: "/samples/ai-governance-executive-summary.html", title: "Sample: AI Governance Readiness — Executive Summary — Tioga AI" },
  { path: "/samples/weekly-value-report.html", title: "Sample: Weekly Value Report — Tioga AI" },
  { path: "/articles", title: "Articles — Tioga AI" },
  { path: "/articles/governed-write-path-pattern", title: "How a Governed AI Write-Path Actually Works — Tioga AI" },
  { path: "/articles/framework-mapping-not-three-checklists", title: "NIST AI RMF vs. ISO 42001 vs. EU AI Act: One Mapping, Not Three Checklists — Tioga AI" },
  { path: "/articles/mcp-scoped-permissions", title: "MCP Integration Still Needs Approval Gates — Tioga AI" },
  { path: "/articles/migration-complexity-scoring", title: "What Actually Drives Oracle Fusion Cloud AI-Agent Readiness — Tioga AI" },
  { path: "/articles/ai-cost-governance-ledger", title: "What a Real AI Cost-Governance Ledger Looks Like — Tioga AI" },
  { path: "/articles/ap-exception-auto-approve-antipattern", title: "Why 'Auto-Approve Everything Under $X' Is an AP Governance Anti-Pattern — Tioga AI" },
];

for (const { path, title } of PAGES) {
  test(`${path} loads, has correct title, no console errors`, async ({ page }) => {
    // @vercel/analytics's and @vercel/speed-insights's scripts only resolve
    // on real Vercel infra (they're served by the platform, not this app) —
    // every non-Vercel environment (this CI runner, local `next start`)
    // 404s on them, which the X-Content-Type-Options: nosniff header then
    // turns into a second "refused to execute" console error. Stub both so
    // the assertion below still catches real regressions instead of this
    // permanent false positive (confirmed 2026-08-09: broke the suite the
    // moment Analytics was added, then again the moment Speed Insights was
    // added — same root cause, different package).
    await page.route("**/_vercel/insights/**", (route) =>
      route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
    );
    await page.route("**/_vercel/speed-insights/**", (route) =>
      route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
    );

    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => consoleErrors.push(err.message));

    const response = await page.goto(path);
    expect(response?.status(), `${path} should return 200`).toBe(200);
    await expect(page).toHaveTitle(title);

    // Filter out noise that isn't a real regression (e.g. third-party
    // extension warnings) — tighten this list if it gets too permissive.
    const realErrors = consoleErrors.filter(
      (e) => !e.includes("Extension context invalidated")
    );
    expect(realErrors, `console errors on ${path}`).toEqual([]);
  });
}

test("nav links resolve to real destinations", async ({ page }) => {
  await page.goto("/");
  const navLinks = page.locator("nav a[href]");
  const hrefs = await navLinks.evaluateAll((els) =>
    els.map((el) => el.getAttribute("href")).filter(Boolean)
  );
  expect(hrefs.length).toBeGreaterThan(0);

  for (const href of hrefs as string[]) {
    if (href.startsWith("mailto:") || href.startsWith("http")) continue;
    const target = href.startsWith("/#") ? "/" : href.split("#")[0] || "/";
    const response = await page.request.get(target);
    expect(response.status(), `nav link ${href} -> ${target}`).toBe(200);
  }
});

test("footer links resolve to real destinations", async ({ page }) => {
  await page.goto("/");
  const footerLinks = page.locator("footer a[href]");
  const hrefs = await footerLinks.evaluateAll((els) =>
    els.map((el) => el.getAttribute("href")).filter(Boolean)
  );

  for (const href of hrefs as string[]) {
    if (href.startsWith("mailto:") || href.startsWith("http")) continue;
    const target = href.startsWith("/#") ? "/" : href.split("#")[0] || "/";
    const response = await page.request.get(target);
    expect(response.status(), `footer link ${href} -> ${target}`).toBe(200);
  }
});

test("SEO files are present and well-formed", async ({ page }) => {
  const robots = await page.request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Sitemap:");

  const sitemap = await page.request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const sitemapBody = await sitemap.text();
  expect(sitemapBody).toContain("<urlset");
  expect(sitemapBody).toContain("<loc>https://tioga.ai/</loc>");

  const og = await page.request.get("/opengraph-image");
  expect(og.status()).toBe(200);
  expect(og.headers()["content-type"]).toBe("image/png");
});

test("homepage has unique per-page OG/Twitter metadata", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /.+/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /.+/);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image"
  );
});

// ---------------------------------------------------------------------------
// Site-integrity checks added after the 2026-10-01 all-pages QA (two models
// read every page's text against measured headers/scripts). Each one pins a
// class of defect that review found, so the copy cannot drift from reality
// again without a test failing:
//   - claims about security/privacy that contradict what the site really does
//   - pages sharing a generic title/description or leaking the homepage's
//     Twitter copy
//   - "live" badges on pages that are browser simulations or dated excerpts
//   - offer counts quoted in copy that no longer match /services
// All plain HTTP fetches (no AI calls, no cost).
// ---------------------------------------------------------------------------

type Req = import("@playwright/test").APIRequestContext;

const ENTITIES: Record<string, string> = {
  "&amp;": "&", "&quot;": '"', "&apos;": "'", "&lt;": "<", "&gt;": ">", "&rarr;": "→", "&nbsp;": " ",
};

function decode(s: string): string {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&[a-z]+;/gi, (e) => ENTITIES[e.toLowerCase()] ?? e);
}

async function html(request: Req, path: string): Promise<string> {
  const res = await request.get(path);
  expect(res.status(), `GET ${path}`).toBe(200);
  return res.text();
}

async function bodyText(request: Req, path: string): Promise<string> {
  const raw = await html(request, path);
  return decode(
    raw
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  ).replace(/\s+/g, " ");
}

async function sitemapPaths(request: Req): Promise<string[]> {
  const body = await (await request.get("/sitemap.xml")).text();
  return Array.from(body.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => new URL(m[1]).pathname);
}

// Content-integrity checks also cover the legacy pages that are noindex and out of the sitemap.
async function checkedPaths(request: Req): Promise<string[]> {
  return [...(await sitemapPaths(request)), ...LEGACY_NOINDEX_ROUTES];
}

function meta(raw: string, attr: "name" | "property", key: string): string {
  const m = raw.match(new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`));
  return m ? decode(m[1]) : "";
}

test("every page has a unique title, a unique description, and its own social metadata", async ({ request }) => {
  test.setTimeout(120_000);
  const paths = (await checkedPaths(request)).filter((p) => !p.endsWith(".html"));
  expect(paths.length).toBeGreaterThan(40);
  const seenTitle = new Map<string, string>();
  const seenDesc = new Map<string, string>();
  const problems: string[] = [];
  for (const path of paths) {
    const raw = await html(request, path);
    const title = decode(raw.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
    const desc = meta(raw, "name", "description");
    const ogTitle = meta(raw, "property", "og:title");
    const twTitle = meta(raw, "name", "twitter:title");
    if (!title) problems.push(`${path}: no <title>`);
    else if (path !== "/" && !title.endsWith("— Tioga AI")) problems.push(`${path}: title lacks the "— Tioga AI" suffix: ${title}`);
    if (seenTitle.has(title)) problems.push(`${path}: title duplicates ${seenTitle.get(title)}: ${title}`);
    seenTitle.set(title, path);
    if (!desc) problems.push(`${path}: no meta description`);
    else if (seenDesc.has(desc)) problems.push(`${path}: description duplicates ${seenDesc.get(desc)}`);
    seenDesc.set(desc, path);
    if (!meta(raw, "property", "og:image")) problems.push(`${path}: no og:image`);
    if (!meta(raw, "name", "twitter:image")) problems.push(`${path}: no twitter:image`);
    if (twTitle !== ogTitle) problems.push(`${path}: twitter:title "${twTitle}" differs from og:title "${ogTitle}"`);
  }
  expect(problems, problems.join("\n")).toEqual([]);
});

test("unknown URLs return a 404 with their own title and no canonical link", async ({ page }) => {
  const res = await page.goto("/this-page-does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page).toHaveTitle("Page not found — Tioga AI");
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});

test("privacy page discloses the analytics scripts the site actually loads", async ({ page, request }) => {
  const loaded = new Set<string>();
  page.on("request", (r) => {
    if (r.url().includes("/_vercel/insights/")) loaded.add("Vercel Web Analytics");
    if (r.url().includes("/_vercel/speed-insights/")) loaded.add("Speed Insights");
  });
  await page.goto("/");
  await page.waitForTimeout(1500);
  const privacy = await bodyText(request, "/privacy");
  expect(privacy).not.toMatch(/do not run[^.]*third-party analytics/i);
  for (const product of Array.from(loaded)) {
    expect(privacy, `/privacy must disclose ${product}, which the site loads`).toContain(product);
  }
  const trust = await bodyText(request, "/trust");
  if (loaded.size > 0) {
    expect(trust, "/trust sub-processor list must mention Vercel analytics").toMatch(/Vercel[^.]*analytics/i);
  }
});

test("trust page security claims match the real response headers", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  const csp = h["content-security-policy"] ?? "";
  expect(csp).toContain("frame-ancestors 'none'");
  expect(csp).not.toContain("'unsafe-eval'");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["x-content-type-options"]).toBe("nosniff");
  const trust = await bodyText(request, "/trust");
  if (/script-src[^;]*'unsafe-inline'/.test(csp)) {
    // The policy allows inline scripts, so the page may not claim otherwise.
    expect(trust).not.toMatch(/no inline script execution/i);
    expect(trust).toMatch(/Inline scripts are currently allowed/i);
  }
});

test("quoted offer counts match the engagements listed on /services/other-engagements", async ({ request }) => {
  // bodyText strips <script>, so the Next.js payload that repeats the page
  // content is not double-counted.
  // Relaunch 2026-12-12: /services shows three rungs, not engagement cards; the noindex /services/other-engagements
  // lists all sixteen engagements in lib/practices.ts, so none is unlisted.
  const all = PRACTICES.flatMap((p) => p.offers);
  expect(all.length, "engagements in lib/practices.ts").toBe(16);
  const count = (t: string) =>
    (t.match(/Start a conversation about this engagement/g) ?? []).length +
    (t.match(/See the full Standing Watch ladder/g) ?? []).length;
  expect(count(await bodyText(request, "/services/other-engagements")), "engagements listed on /services/other-engagements").toBe(16);
  expect(count(await bodyText(request, "/services")), "engagement cards on /services").toBe(0);
  expect(await bodyText(request, "/trust")).toMatch(/Tioga AI's current service is the Pre-Release Write Test/);
  expect(await bodyText(request, "/trust")).not.toMatch(/\$\d+[–-]\d+K/);
});

test("browser-simulation demos are never badged as live", async ({ request }) => {
  test.setTimeout(120_000);
  const demos = (await checkedPaths(request)).filter((p) => p.startsWith("/demos/"));
  expect(demos.length).toBeGreaterThan(10);
  const problems: string[] = [];
  for (const path of demos) {
    const text = await bodyText(request, path);
    if (/browser simulation/i.test(text) && /live interactive demo/i.test(text)) {
      problems.push(`${path} is a browser simulation but is badged "Live Interactive Demo"`);
    }
  }
  expect(problems, problems.join("\n")).toEqual([]);
});

test("the governance ledger is described as a dated excerpt, never as live", async ({ request }) => {
  test.setTimeout(120_000);
  const paths = (await checkedPaths(request)).filter((p) => p !== "/changelog" && !p.endsWith(".html"));
  const problems: string[] = [];
  for (const path of paths) {
    const text = await bodyText(request, path);
    if (/\blive (governance )?ledger\b/i.test(text)) problems.push(`${path} calls the ledger "live"`);
  }
  expect(problems, problems.join("\n")).toEqual([]);
});

test("NIST MEASURE 2.7 (security and resilience) is not used to describe behavior monitoring", async ({ request }) => {
  // Production behavior monitoring is MEASURE 2.4 in the NIST AI RMF; 2.7 is
  // AI system security and resilience. The wrong tag was on several pages.
  test.setTimeout(120_000);
  const paths = (await checkedPaths(request)).filter((p) => !p.endsWith(".html"));
  const problems: string[] = [];
  for (const path of paths) {
    const text = await bodyText(request, path);
    if (/MEASURE[- ]2\.7[^.]{0,60}(behavio|monitor|reconcil)/i.test(text)) {
      problems.push(`${path} tags behavior monitoring as MEASURE 2.7`);
    }
  }
  expect(problems, problems.join("\n")).toEqual([]);
});

test("legal pages name demos that exist", async ({ request }) => {
  for (const path of ["/privacy", "/terms"]) {
    expect(await bodyText(request, path), path).not.toMatch(/migration assessment/i);
  }
});

// Wording fixed in the 2026-10-01 follow-up QA pass. Each assertion pins one
// statement that was checked against the code or a primary source, so it
// cannot drift back.
test("follow-up QA wording fixes stay in place", async ({ request }) => {
  test.setTimeout(120_000);

  // The free call is the "20-minute intro call"; "Discovery" is the paid Sprint.
  for (const path of ["/showcase", "/demos/agent-reach-map", "/demos/agent-checkpoint-walk", "/demos/field-service-classification"]) {
    const text = await bodyText(request, path);
    expect(text, path).not.toMatch(/discovery call gets you a scoped assessment/i);
    expect(text, path).not.toMatch(/book a discovery call/i);
  }

  // The MCP demo runs on mock data and covers SAP, Workday and Salesforce; its
  // rate limit is 20 requests per 24 hours, held in memory (lib/rate-limit.ts).
  const mcpHtml = await html(request, "/mcp");
  expect(meta(mcpHtml, "name", "description")).not.toMatch(/ServiceNow/);
  expect(meta(mcpHtml, "name", "description")).toMatch(/mock data/i);
  const mcp = await bodyText(request, "/mcp");
  expect(mcp).toMatch(/mock SAP, Workday, and Salesforce/);
  expect(mcp).not.toMatch(/MCP handles auth and routing/);
  const scoped = await bodyText(request, "/articles/mcp-scoped-permissions");
  expect(scoped).toMatch(/20 requests per 24 hours/);
  expect(scoped).not.toMatch(/hard per-IP/i);

  // NIST AI RMF: GOVERN 1.5 is ongoing monitoring/review, not scope enforcement.
  const mapping = await bodyText(request, "/articles/framework-mapping-not-three-checklists");
  expect(mapping).not.toMatch(/GOVERN[- ]1\.5[^.]{0,60}(scope|authorit)/i);

  // Internal roadmap jargon stays out of public demo copy (the changelog is history).
  for (const path of ["/demos/fusion-ai-readiness-assessment", "/demos/ap-exception-workflow", "/engineering/fusion-ai-readiness-assessment"]) {
    expect(await bodyText(request, path), path).not.toMatch(/Phase B/);
  }

  // Articles that cite data newer than their publish date say so.
  for (const path of ["/articles/ai-cost-governance-ledger", "/articles/who-runs-your-ai"]) {
    expect(await bodyText(request, path), path).toMatch(/Updated September 2026/);
  }

  // About: the heading must match the three items under it, and the practice is one person.
  const about = await bodyText(request, "/about");
  expect(about).not.toMatch(/Dual fluency/);
  expect(about).not.toMatch(/held by the same team/);

  // The MCP-vs-custom CTA links where its text says it does.
  const vs = await html(request, "/mcp/vs-custom-integration");
  expect(vs).not.toMatch(/href="\/engineering\/fusion-ai-readiness-assessment"[^>]*>\s*MCP demo/);
});

// Final QA batch (2026-10-01): items whose right answer is fixed by code or by a
// consistency rule, pinned so they cannot drift back.
test("final QA wording and consistency fixes stay in place", async ({ request }) => {
  test.setTimeout(120_000);

  // Legal: do not assert a fictitious-business-name filing the site cannot back up.
  const terms = await bodyText(request, "/terms");
  expect(terms).not.toMatch(/doing business as/i);
  expect(terms).toMatch(/operates the Tioga AI brand/);

  // Privacy: no chat assistant is shown, so the page must not describe a live one.
  const privacy = await bodyText(request, "/privacy");
  expect(privacy).toMatch(/does not currently show a chat assistant/);
  expect(privacy).not.toMatch(/lives only in your open browser tab/);
  expect(privacy).not.toMatch(/not stored after your browser session ends/);

  // Ledger: the one free-pool call carried a small cost, so none settle at exactly $0 —
  // every page that quotes that must say why instead of printing a bare "0 of 16 (0%)".
  for (const path of ["/showcase", "/engineering/governance-ledger", "/articles/ai-cost-governance-ledger"]) {
    const text = await bodyText(request, path);
    expect(text, path).toMatch(/carried (a small cost|\$\s*0\.\d+)/);
    expect(text, path).not.toMatch(/\(\s*0\s*%\s*\)/);
  }

  // One vocabulary for the Fit Check outcome, positioning that matches the three practices,
  // and a catalog sentence that does not claim to be complete.
  expect(await bodyText(request, "/")).not.toMatch(/proceed \/ revise \/ stop/);
  expect(await bodyText(request, "/solutions/ai-governance")).not.toMatch(/actual center of Tioga/);
  expect(await bodyText(request, "/demos")).not.toMatch(/full, current catalog/);

  // The spend meter on the simulated governed-write demos is labeled as simulated.
  for (const path of ["/demos/ap-exception-workflow", "/demos/quickbooks-bill-approval", "/demos/capital-equipment-order", "/demos/field-service-classification"]) {
    const text = await bodyText(request, path);
    expect(text, path).toMatch(/Simulated model spend/);
    expect(text, path).toMatch(/illustrative cap/);
  }

  // Standing Watch: the deferred item is about a remote session, not the automation's reach.
  const watch = await bodyText(request, "/demos/standing-watch");
  expect(watch).not.toMatch(/the automation has no path to enable this itself/);
});

// Owner decisions closed on 2026-10-01 (DBA, first call, Gemini billing, FileVault row,
// MCP security card) plus facts verified at their source. Pinned so they stay true.
test("decision-batch fixes and source-verified facts stay in place", async ({ request }) => {
  test.setTimeout(120_000);

  // The public Standing Watch pages do not disclose a specific security control of an internal host.
  for (const path of ["/demos/standing-watch", "/engineering/standing-watch", "/articles/standing-watch", "/changelog"]) {
    expect(await bodyText(request, path), path).not.toMatch(/FileVault/i);
  }

  // First call: a 20-minute intro, then a longer triage only when there is a fit.
  const deliver = await bodyText(request, "/engineering/how-we-deliver");
  expect(deliver).toMatch(/20-minute intro call, followed by a 30-45 minute triage call/);
  expect(deliver).not.toMatch(/A single 30-45 minute triage call/);

  // Gemini is Google-billed with a free tier first, everywhere.
  for (const path of ["/solutions/standing-watch", "/lp/standing-watch"]) {
    expect(await bodyText(request, path), path).not.toMatch(/direct-billed Gemini/);
  }

  // The MCP security page points at the offer /services actually describes for governing agents.
  const mcpSec = await bodyText(request, "/solutions/mcp-security");
  expect(mcpSec).toMatch(/Agentic AI Governance Framework/);
  expect(mcpSec).not.toMatch(/right starting point to scope an MCP security review/);

  // SAP's "not yet fully addressed" is about the MCP protocol specification (checked against
  // SAP's reference architecture page), not about "that access".
  const composed = await bodyText(request, "/demos/composed-evidence");
  expect(composed).toMatch(/MCP protocol specification is still maturing/);
  expect(composed).not.toMatch(/identity and audit requirements for that access are/);

  // The router counts five backends (local, Claude Max, OpenAI Plus/Codex, Google, OpenRouter).
  expect(await bodyText(request, "/engineering/standing-watch")).toMatch(/five backends, three genuinely different kinds of money/);

  // Timecard demo: an explicit "no punch" must render as missing, not as the default 16:00
  // (the code used `??`, which treats null as unset).
  const timecard = await bodyText(request, "/demos/timecard-exception-shadow-mode");
  expect(timecard).toMatch(/Tom Reyes \(\s*E-102\s*\)\s+TX\s+2026-08-19\s+08:00\s+—\s+unknown\s+Missed punch/);

  // Mixed as-of dates are labeled instead of left implicit.
  expect(await bodyText(request, "/demos/automation-oversight")).toMatch(/as of Aug 30, 2026/);

  // The hub's Service card lists every capability its description names (email/document
  // triage is a live row, so the card and the total move together: 3 live + 1 not built, 13 live).
  const solutions = await bodyText(request, "/solutions");
  expect(solutions).toMatch(/Email & document triage/);
  expect(solutions).toMatch(/13 live workflows/);
  expect(solutions).toMatch(/3 live · 1 not built/);

  // One script, one description (the Automation Oversight data used two different phrasings).
  const oversight = await bodyText(request, "/demos/automation-oversight");
  expect(oversight).not.toMatch(/script in the estate that writes files/);
});

test("home uses principal-led wording: no headcount and no first-person singular", async ({ request }) => {
  const home = await bodyText(request, "/");
  expect(home).not.toMatch(/\bone founder\b|\bsingle founder\b|\bsolo\b/i);
  // First-person singular as the practice's voice ("I build", "My Process"). Visitor-voice CTAs such as "Check my readiness" are allowed.
  expect(home).not.toMatch(/\bI (build|specialize|define|map|stay|present|govern)\b/);
  expect(home).not.toMatch(/\bMy (Process|5-day)\b/);
});

test("held engagement prices are not published and the catalog agrees", async ({ request }) => {
  const held = /\$25[–-]50K|\$60[–-]120K|\$50[–-]100K|\$60[–-]150K/;
  for (const path of ["/", "/services", "/services/other-engagements", "/offers.json", "/solutions/ap-automation", "/solutions/oracle", "/solutions/sap", "/solutions/governed-write-path", "/demos/governance-ledger", "/solutions/standing-watch", "/solutions/ai-governance", "/demos/standing-watch", "/samples/standing-watch-one-pager.html"]) {
    expect(await bodyText(request, path), path).not.toMatch(held);
  }
  expect(await bodyText(request, "/services/other-engagements")).toMatch(/Scoped on request/);
});

// ---------------------------------------------------------------------------
// 2026-12-12 relaunch: one offer, new pages, redirects, chatbot out of the layout.
// Prices and terms are read from lib/offer-config.ts, never retyped here.
// ---------------------------------------------------------------------------

const RESTRICTED = /\b(independent\w*|audit\w*|assurance|certif\w*|guarantee\w*|\w+-ready)\b/i;
const NEW_PAGES = ["/", "/pre-release-write-test", "/sample-decision-record", "/for-implementation-partners", "/services", "/demos"];

for (const path of NEW_PAGES) {
  test(`${path}: 200, exactly one h1, no restricted words, no chat widget`, async ({ page, request }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    const text = await bodyText(request, path);
    const hit = text.match(RESTRICTED);
    expect(hit, `restricted word on ${path}: ${hit?.[0]}`).toBeNull();
    await expect(page.getByRole("button", { name: /open chat/i })).toHaveCount(0);
    await expect(page.locator('[aria-label="Tioga AI Assistant chat"]')).toHaveCount(0);
  });
}

test("the two old entry routes redirect with 308 to the offer page", async ({ request }) => {
  for (const from of ["/ai-fit-check", "/discovery-sprint"]) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(308);
    expect(res.headers()["location"], from).toBe(OFFER.slug);
  }
});

test("/demos?tab=... keeps working through a redirect to the full index", async ({ request }) => {
  const res = await request.get("/demos?tab=invoice", { maxRedirects: 0 });
  expect([307, 308]).toContain(res.status());
  expect(res.headers()["location"]).toBe("/demos/all?tab=invoice");
});

test("home page: fixed fee, what-this-is-not block, two buttons, four demos, no vendor names", async ({ page, request }) => {
  await page.goto("/");
  const text = await bodyText(request, "/");
  expect(text).toContain(OFFER.price);
  expect(text).toContain(WHAT_THIS_IS_NOT);
  await expect(page.getByRole("link", { name: "See the sample decision record" })).toHaveAttribute("href", "/sample-decision-record");
  await expect(page.getByRole("link", { name: "Book a 20-minute call" })).toBeVisible();
  for (const d of FEATURED_DEMOS) await expect(page.locator(`main a[href="${d.href}"]`)).toHaveCount(1);
  await expect(page.locator("main img")).toHaveCount(0);
  expect(text).not.toMatch(/\b(SAP|Oracle|Salesforce|Workday|Snowflake|QuickBooks)\b/);
});

test("offer page quotes price, term, first-buyer terms and the what-this-is-not block from the config", async ({ request }) => {
  const text = await bodyText(request, OFFER.slug);
  for (const must of [OFFER.price, OFFER.termNote, OFFER.readoutNote, OFFER.retestNote, OFFER.firstBuyers.price, OFFER.firstBuyers.inExchange, SCOPING.price, RETEST.price, "published terms for the first buyers", WHAT_THIS_IS_NOT]) {
    expect(text, must).toContain(must);
  }
});

test("sample decision record: synthetic notice at the top and in the metadata, 7 numbered sections plus what-this-is-not", async ({ page, request }) => {
  await page.goto("/sample-decision-record");
  await expect(page.getByRole("note")).toContainText(SYNTHETIC_NOTICE);
  const raw = await html(request, "/sample-decision-record");
  expect(meta(raw, "name", "description")).toContain(SYNTHETIC_NOTICE);
  const headings = await page.locator("main h2").allTextContents();
  expect(headings.filter((h) => /^\d\./.test(h))).toHaveLength(7);
  expect(headings).toContain("What this is not");
});

test("partner page says findings go to both, no build sale, no account ask", async ({ request }) => {
  const text = await bodyText(request, "/for-implementation-partners");
  expect(text).toContain("findings delivered to you and the client together");
  expect(text).toContain("We do not sell the build and we do not ask for the account");
});

test("services shows three rungs and one link to other engagements", async ({ page }) => {
  await page.goto("/services");
  await expect(page.locator("main ol > li")).toHaveCount(3);
  await expect(page.locator('main a[href="/services/other-engagements"]')).toHaveCount(1);
});

test("nav links the offer and /demos; /demos features the four; the full index is unlinked and noindex", async ({ page, request }) => {
  await page.goto("/");
  const navHrefs = await page.locator("nav a[href]").evaluateAll((els) => els.map((e) => e.getAttribute("href")));
  expect(navHrefs).toContain(OFFER.slug);
  expect(navHrefs).toContain("/demos");
  expect(navHrefs).not.toContain("/ai-fit-check");
  expect(navHrefs).not.toContain("/discovery-sprint");
  await page.goto("/demos");
  for (const d of FEATURED_DEMOS) await expect(page.locator(`main a[href="${d.href}"]`)).toHaveCount(1);
  await expect(page.locator('main a[href="/demos/all"]')).toHaveCount(0);
  const all = await html(request, "/demos/all");
  expect(all).toMatch(/<meta name="robots" content="noindex/);
});

test("sitemap lists the new pages and omits the redirected and unlinked ones", async ({ request }) => {
  const paths = await sitemapPaths(request);
  for (const p of [OFFER.slug, "/sample-decision-record", "/for-implementation-partners"]) expect(paths).toContain(p);
  for (const p of ["/ai-fit-check", "/discovery-sprint", "/demos/all"]) expect(paths).not.toContain(p);
});

test("legacy pages are noindex, stay reachable and are left out of the sitemap", async ({ request }) => {
  test.setTimeout(120_000);
  const paths = await sitemapPaths(request);
  for (const p of LEGACY_NOINDEX_ROUTES) {
    expect(paths, p).not.toContain(p);
    expect(await html(request, p), p).toMatch(/<meta name="robots" content="noindex, follow"/);
  }
});

test("offers.json and llms.txt describe the one offer", async ({ request }) => {
  const j = await (await request.get("/offers.json")).json();
  expect(j.lead_offer.name).toBe(OFFER.name);
  expect(j.lead_offer.price).toBe(OFFER.price);
  expect(JSON.stringify(j)).not.toMatch(RESTRICTED);
  const llms = await (await request.get("/llms.txt")).text();
  for (const p of [OFFER.slug, "/sample-decision-record", "/for-implementation-partners"]) expect(llms).toContain(`https://tioga.ai${p}`);
  expect(llms).not.toMatch(/sixteen|Discovery Sprint/i);
});

test("founder fields are empty, so /about shows no name, history or LinkedIn link", async ({ page }) => {
  expect(FOUNDER.name).toBeNull();
  expect(FOUNDER.operatingHistory).toEqual([]);
  expect(FOUNDER.linkedinUrl).toBeNull();
  await page.goto("/about");
  await expect(page.locator('main a[href*="linkedin"]')).toHaveCount(0);
  await expect(page.locator("main")).toContainText("Principal-led");
  // Founder history is on hold: a neutral placeholder shows, and no first-person history remains.
  await expect(page.getByTestId("founder-bio-placeholder")).toContainText("The founder is not named on this site");
  const aboutText = await page.locator("main").innerText();
  expect(aboutText).not.toMatch(/I'm the founder|I spent decades|Before founding Tioga AI|UKG Pro|Workday Adaptive/);
});

test("primary nav does not overflow the viewport at 768, 800, 1024 and 1280 px", async ({ page }) => {
  for (const width of [768, 800, 1024, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const { docW, vw, navScroll, navClient } = await page.evaluate(() => {
      const nav = document.querySelector("nav[aria-label='Primary']") as HTMLElement;
      return { docW: document.documentElement.scrollWidth, vw: window.innerWidth, navScroll: nav.scrollWidth, navClient: nav.clientWidth };
    });
    expect(docW, `document width at ${width}px`).toBeLessThanOrEqual(vw);
    expect(navScroll, `nav content width at ${width}px`).toBeLessThanOrEqual(navClient);
  }
});

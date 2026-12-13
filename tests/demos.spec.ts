import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

// Every test in this file drives a live LLM through the site's own API
// routes, so it can only pass where the server under test has an Anthropic
// key. Against a remote BASE_URL (production, a Vercel preview) the key lives
// on that server, so always run. Against a LOCAL server (no BASE_URL, or
// localhost) the server is started from this checkout and reads ANTHROPIC_API_KEY
// from the process env or Next's .env files; with neither, these tests can
// only fail with "Could not resolve authentication method", which says
// nothing about the site. Skip them there instead of failing. The
// prod-health-check workflow sets BASE_URL=https://tioga.ai, so scheduled
// production runs are unaffected.
const BASE_URL = process.env.BASE_URL;
const targetsLocalServer = !BASE_URL || /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(BASE_URL);

function localServerHasLlmKey(): boolean {
  if (process.env.ANTHROPIC_API_KEY) return true;
  return [".env.local", ".env.production.local", ".env"].some((name) => {
    try {
      return /^\s*ANTHROPIC_API_KEY\s*=\s*\S+/m.test(fs.readFileSync(path.join(process.cwd(), name), "utf8"));
    } catch {
      return false;
    }
  });
}

test.skip(
  targetsLocalServer && !localServerHasLlmKey(),
  "no ANTHROPIC_API_KEY for the local server (set it in the env or .env.local, or point BASE_URL at a deployment)"
);

// @vercel/analytics and @vercel/speed-insights only resolve their script
// paths on real Vercel infra — every other environment (local, CI) 404s,
// which strict MIME-type checking turns into a console error. Same stub as
// tests/pages.spec.ts; this file never had it (pre-existing gap, found
// 2026-08-15 while verifying an unrelated /showcase change).
test.beforeEach(async ({ page }) => {
  await page.route("**/_vercel/insights/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
  );
  await page.route("**/_vercel/speed-insights/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
  );
});

// Functional tests — these actually invoke Claude and cost real (small)
// money. Run on a schedule against production, not on every push. This
// suite exists because of two real bugs found in production on 2026-07-27:
//   1. migration-assessment (retired 2026-09-10; replaced by
//      fusion-ai-readiness-assessment, same underlying scaffolding) called
//      a retired model ID and 502'd on every submission, with the UI
//      silently reverting with no visible error.
//   2. The chat widget rendered raw "**markdown**" syntax instead of
//      formatting it, because it had no markdown renderer.
// Both would have been caught immediately by the tests below.

test("fusion AI-readiness assessment demo returns a real assessment", async ({ page }) => {
  // The demo's own copy tells users to expect "about 60 seconds" — the
  // previous 30s assertion timeout (and Playwright's 30s default overall
  // test timeout) was tighter than that from the day this test was
  // written, so any run where the live model genuinely took 30-60s (normal,
  // expected latency, not a bug) failed here. Confirmed live 2026-08-09:
  // manually exercised the demo, got a real result in ~20-25s, then this
  // exact test failed once and passed once on immediate re-runs with zero
  // code changes -- a timing flake, not a regression. Give both the overall
  // test and the assertion real headroom above the documented 60s.
  test.setTimeout(90_000);

  await page.goto("/demos/fusion-ai-readiness-assessment");
  await page.getByRole("button", { name: /generate readiness assessment/i }).click();

  // Give the model time to respond — this is a live API call, not a mock.
  const readinessHeading = page.getByText("AI-Agent Readiness");
  await expect(readinessHeading).toBeVisible({ timeout: 75_000 });

  // The score circle, gaps, and next steps should all render — if the
  // API call fails, the button just reverts with no result section at all.
  await expect(page.getByText("KEY GAPS TO CLOSE")).toBeVisible();
  await expect(page.getByText("RECOMMENDED APPROACH")).toBeVisible();
  await expect(page.getByText("NEXT STEPS")).toBeVisible();
});

// The "chat widget renders markdown" test was removed 2026-12-12: the widget is no longer mounted in the layout
// (relaunch). tests/pages.spec.ts and tests/a11y.spec.ts assert it is absent. Restore the test if the widget returns.

test("invoice processing demo returns structured data", async ({ request }) => {
  const res = await request.post("/api/invoice-parse", {
    data: {
      text: "INVOICE #4521\nVendor: Acme Supplies Inc.\nTotal: $5,616\nDue: 2026-02-15",
    },
  });
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.result?.vendor).toBeTruthy();
  expect(body.result?.total).toBeTruthy();
});

test("email triage demo classifies correctly", async ({ request }) => {
  const res = await request.post("/api/demo-email", {
    data: {
      email:
        "Subject: Urgent - system down\n\nOur production ERP has been down for 2 hours. Please call ASAP.",
    },
  });
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.result?.category).toBeTruthy();
  expect(body.result?.urgency).toBeTruthy();
});

test("MCP demo answers from mock enterprise data", async ({ request }) => {
  const res = await request.post("/api/mcp-demo", {
    data: { query: "What is the total sales pipeline value?" },
  });
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.answer).toBeTruthy();
  expect(body.mcpCalls?.tools?.length).toBeGreaterThan(0);
});

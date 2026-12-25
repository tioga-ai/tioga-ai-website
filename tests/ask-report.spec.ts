import { test, expect } from "@playwright/test";
import { createHmac } from "node:crypto";
import { askReport, QUESTIONS, IP_LIMIT_PER_DAY, SITE_LIMIT_PER_DAY, type Hit } from "../lib/ask-report";

// No model is called anywhere here: the feature serves prepared answers. The limiter store is faked.
const req = (body: string) =>
  new Request("http://localhost/api/ask-report", { method: "POST", headers: { "x-forwarded-for": "203.0.113.7" }, body });
const ok = JSON.stringify({ question: "blocked" });
const one: Hit = async () => 1;

test.describe.serial("ask-report handler", () => {
  test.beforeEach(() => {
    process.env.ASK_REPORT_ENABLED = "1";
    process.env.ASK_REPORT_IP_HMAC_KEY = "test-only-key";
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
  });
  test.afterAll(() => {
    delete process.env.ASK_REPORT_ENABLED;
    delete process.env.ASK_REPORT_IP_HMAC_KEY;
  });

  test("off unless the flag is exactly 1", async () => {
    delete process.env.ASK_REPORT_ENABLED;
    expect((await askReport(req(ok), one)).status).toBe(404);
  });

  test("fails closed without the HMAC secret or the store", async () => {
    expect((await askReport(req(ok))).status).toBe(503);
    expect((await askReport(req(ok), async () => { throw new Error("down"); })).status).toBe(503);
    delete process.env.ASK_REPORT_IP_HMAC_KEY;
    expect((await askReport(req(ok), one)).status).toBe(503);
  });

  test("answers the six questions with citations and stores only an HMAC of the IP", async () => {
    const keys: string[] = [];
    expect(QUESTIONS).toHaveLength(6);
    for (const q of QUESTIONS) {
      const res = await askReport(req(JSON.stringify({ question: q.id })), async (k) => keys.push(k) && 1);
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.answer).toBe(q.answer);
      expect(body.citations[0].page).toBe("/sample-decision-record");
    }
    const hmac = createHmac("sha256", "test-only-key").update("203.0.113.7").digest("hex");
    expect(keys[0]).toContain(hmac);
    expect(keys.join()).not.toContain("203.0.113.7");
  });

  test("refuses free text, extra fields and oversized bodies", async () => {
    for (const body of ["", "what was blocked?", "null", '{"question":"other"}', '{"question":"blocked","x":1}']) {
      expect((await askReport(req(body), one)).status, body).toBe(400);
    }
    expect((await askReport(req(JSON.stringify({ question: "x".repeat(500) })), one)).status).toBe(413);
  });

  test("enforces the per-IP and site-wide daily caps", async () => {
    expect((await askReport(req(ok), async (k) => (k.includes(":ip:") ? IP_LIMIT_PER_DAY + 1 : 1))).status).toBe(429);
    expect((await askReport(req(ok), async (k) => (k.includes(":site:") ? SITE_LIMIT_PER_DAY + 1 : 1))).status).toBe(429);
  });
});

test("POST /api/ask-report is off on a default server", async ({ request }) => {
  const res = await request.post("/api/ask-report", { data: { question: "blocked" } });
  expect(res.status()).toBe(404);
});

test("every cited passage and quote is on the sample record page", async ({ page }) => {
  await page.goto("/sample-decision-record");
  const text = (await page.locator("main").textContent())!.replace(/\s+/g, " ");
  for (const c of QUESTIONS.flatMap((q) => q.citations)) {
    await expect(page.getByRole("heading", { name: c.passage })).toBeVisible();
    expect(text).toContain(c.quote);
  }
});

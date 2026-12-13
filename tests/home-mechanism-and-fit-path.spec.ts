import { test, expect } from "@playwright/test";
import { OFFER, SCOPING } from "../lib/offer-config";
import { OFFER_PATH } from "../lib/offer-path";

test.beforeEach(async ({ page }) => {
  await page.route("**/_vercel/insights/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
  );
  await page.route("**/_vercel/speed-insights/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
  );
});

// Relaunch 2026-12-12 rewrite of the 2026-10-19 motion-review tests. The mechanism strip left the home page and the Fit Check
// path diagram lives only on the retired /ai-fit-check and /discovery-sprint pages, which now 308 to the offer page.
test.describe("home, JavaScript disabled", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });

  test("headline, fee and what-this-is-not block render without JS, in the first 1.5 screens", async ({ page }) => {
    await page.goto("/");
    const h1 = page.locator("h1").first();
    await expect(h1).toBeVisible();
    await expect(h1).toContainText("Before your AI agent goes live in finance");
    await expect(page.locator("main")).toContainText(OFFER.price);
    const block = page.locator("#what-this-is-not");
    const top = await block.evaluate((e) => e.getBoundingClientRect().top + window.scrollY);
    expect(top).toBeLessThan(800 * 1.5);
  });
});

test("home fits a 390px phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const { doc, vw } = await page.evaluate(() => ({ doc: document.documentElement.scrollWidth, vw: window.innerWidth }));
  expect(doc).toBeLessThanOrEqual(vw);
});

test("lib/offer-path.ts takes its figures from lib/offer-config.ts", () => {
  expect(OFFER_PATH.fitCheckPrice).toBe(SCOPING.price);
  expect(OFFER_PATH.sprintPrice).toBe(OFFER.price);
  expect(OFFER_PATH.creditDays).toBe(SCOPING.creditDays);
});

test("the Scoping Session credit window is stated on the offer page and /services; About says principal-led", async ({ page }) => {
  await page.goto(OFFER.slug);
  expect(await page.locator("main").innerText()).toContain(`Credited against the test if booked within ${SCOPING.creditDays} days`);
  await page.goto("/services");
  expect(await page.locator("main").innerText()).toContain(`Credited against the test if booked within ${SCOPING.creditDays} days`);
  await page.goto("/about");
  const about = await page.locator("main").innerText();
  expect(about).toContain("Principal-led.");
  expect(about).not.toMatch(/Built by one person|held by one person/);
});

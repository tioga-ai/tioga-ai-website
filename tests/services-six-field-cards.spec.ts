import { test, expect } from "@playwright/test";

// Guard for the 2026-10-04 enterprise-lane decision: every engagement on /services is a decision-ready card
// with the same six labeled fields. Fails on the pre-change page (no labels), passes on this branch.

test.beforeEach(async ({ page }) => {
  await page.route("**/_vercel/insights/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
  );
  await page.route("**/_vercel/speed-insights/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
  );
});

// Fix 6 (2026-12-12): core engagements on /services (3), the rest on /services/other-engagements (13).
for (const [path, expected] of [["/services", 3], ["/services/other-engagements", 13]] as const) {
  test(`every service card on ${path} shows the six fields in order`, async ({ page }) => {
    await page.goto(path);
    const cards = page.getByTestId("service-card-fields");
    const count = await cards.count();
    expect(count).toBe(expected);
    for (let i = 0; i < count; i++) {
      const labels = await cards.nth(i).locator("dt").allTextContents();
      // "Best for" is optional in the data model, but all 16 current offers carry it.
      expect(labels).toEqual(["What you get", "Best for", "Price", "Timeline", "Starts with", "Next step"]);
    }
  });
}

test("Starts with links to the Discovery Sprint and Next step keeps the offer link", async ({ page }) => {
  await page.goto("/services/other-engagements");
  const first = page.getByTestId("service-card-fields").first();
  await expect(first.getByRole("link", { name: "5-day Discovery Sprint" })).toHaveAttribute("href", "/discovery-sprint");
  await expect(first.getByRole("link", { name: /Start a conversation about this engagement/ })).toHaveAttribute(
    "href",
    /^\/contact\?offer=/
  );
  // Standing Watch cards keep their own destination (Assessment is core on /services; Build and Retainer are here).
  const sw = page.getByRole("link", { name: "See the full Standing Watch ladder →" });
  await expect(sw).toHaveCount(2);
  await expect(sw.first()).toHaveAttribute("href", "/solutions/standing-watch");
  await page.goto("/services");
  await expect(page.getByRole("link", { name: "See the full Standing Watch ladder →" })).toHaveCount(1);
});

test("other-engagements page is linked from /services and the footer, not the primary nav, noindex and not in the sitemap", async ({ page, request }) => {
  await page.goto("/services");
  await expect(page.locator("main").getByRole("link", { name: "other engagements" })).toHaveAttribute("href", "/services/other-engagements");
  await expect(page.locator("footer").getByRole("link", { name: "Other engagements" })).toHaveAttribute("href", "/services/other-engagements");
  await expect(page.locator("nav").getByRole("link", { name: /other engagements/i })).toHaveCount(0);
  await page.goto("/services/other-engagements");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("other-engagements");
});

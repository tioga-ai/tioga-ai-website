import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/_vercel/insights/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
  );
  await page.route("**/_vercel/speed-insights/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
  );
});

// Decision D8a (2026-10-02) put a "Start here for finance leaders" layer on the home page. The 2026-12-12 relaunch home page
// has one offer and no such layer (the component stays in the repo, unmounted). This guard now pins that, and that the
// finance-facing entry points that replaced it resolve.
test("home page no longer carries the finance-leader start layer; the two entry buttons resolve", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Start here for finance leaders" })).toHaveCount(0);
  const hrefs = await page.getByTestId("hero-cta-group").getByRole("link").evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).getAttribute("href")));
  expect(hrefs.length).toBe(2);
  const res = await request.get(hrefs[0] as string);
  expect(res.status()).toBeLessThan(400);
});

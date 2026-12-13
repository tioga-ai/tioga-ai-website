import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/_vercel/insights/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
  );
  await page.route("**/_vercel/speed-insights/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
  );
});

// 2026-12-12 relaunch: the sample-run hero widget (HeroDemo) is no longer on the home page. The old tests checked
// its animation, reduced-motion state and CTA; they are replaced by one check that it is gone and nothing links to
// the AP-exception demo from the home page.
test("home page no longer renders the hero demo widget or links to the AP exception demo", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("hero-demo")).toHaveCount(0);
  await expect(page.locator('a[href="/demos/ap-exception-workflow"]')).toHaveCount(0);
});

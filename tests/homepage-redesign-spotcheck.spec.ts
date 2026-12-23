import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/_vercel/insights/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
  );
  await page.route("**/_vercel/speed-insights/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
  );
});

// Relaunch 2026-12-12 rewrite. The 2026-08-08 design-review tests pinned sections that left the home page (hero stats,
// checklist link, offer chooser, #services). What stays true and is checked here: a visible h1, exactly two hero buttons,
// the trimmed nav with MCP and Engineering removed from nav and footer, and a clean mobile render.
test.describe("homepage structure after the 2026-12-12 relaunch", () => {
  test("hero renders a visible heading and exactly 2 CTAs (desktop)", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => { if (msg.type() === "error") errors.push(msg.text()); });
    page.on("pageerror", (err) => errors.push(err.message));
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toBeVisible();
    await expect(heading).not.toBeEmpty();
    await expect(page.getByTestId("hero-cta-group").getByRole("link")).toHaveCount(2);
    expect(errors, `console errors: ${errors.join("; ")}`).toEqual([]);
  });

  test("nav follows the one offer; MCP and Engineering are not linked", async ({ page }) => {
    await page.goto("/");
    const nav = page.locator("nav").first();
    await expect(nav.getByRole("link", { name: "MCP", exact: true })).toHaveCount(0);
    await expect(nav.getByRole("link", { name: "Engineering", exact: true })).toHaveCount(0);
    for (const name of ["Write Test", "Sample record", "Services", "Demos", "For partners", "About", "Contact"]) {
      await expect(nav.getByRole("link", { name, exact: true }).first()).toBeVisible();
    }
    await expect(page.locator("footer").getByRole("link", { name: "MCP" })).toHaveCount(0);
    await expect(page.locator("footer").getByRole("link", { name: "Engineering" })).toHaveCount(0);
  });

  test("mobile hero renders cleanly, no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => { if (msg.type() === "error") errors.push(msg.text()); });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(errors, `console errors: ${errors.join("; ")}`).toEqual([]);
  });
});

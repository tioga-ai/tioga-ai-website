import { test, expect } from "@playwright/test";

// Guards for decisions D1a (independence wording) and D10b (homepage claims), 2026-10-02.
// Each assertion fails on the pre-change production site and passes on this branch.

test.beforeEach(async ({ page }) => {
  await page.route("**/_vercel/insights/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
  );
  await page.route("**/_vercel/speed-insights/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
  );
});

for (const path of ["/solutions/standing-watch", "/lp/standing-watch"]) {
  test(`${path} does not title itself as independent verification`, async ({ page }) => {
    await page.goto(path);
    const title = await page.title();
    expect(title).not.toMatch(/independent/i);
    expect(title).toMatch(/Cross-Platform/);
  });
}

test("Standing Watch page states that reviews and builds are separate", async ({ page }) => {
  await page.goto("/solutions/standing-watch");
  const text = (await page.locator("body").textContent()) ?? "";
  expect(text).toMatch(/Reviews and builds are separate/);
  expect(text).toMatch(/does not call a control it built independently verified/);
});

test("services and offer chooser no longer promise independent verification", async ({ page }) => {
  await page.goto("/services");
  const services = (await page.locator("body").textContent()) ?? "";
  expect(services).not.toMatch(/need independent verification of what those agents do/);
  await page.goto("/");
  const home = (await page.locator("body").textContent()) ?? "";
  expect(home).not.toMatch(/then adds independent behavioral verification/);
});

test("homepage names no vendor systems and has no integrations strip", async ({ page }) => {
  await page.goto("/");
  const text = (await page.locator("main").textContent()) ?? "";
  expect(text).not.toMatch(/I integrate with your existing enterprise stack/);
  expect(text).not.toMatch(/\b(SAP|Oracle|Salesforce|Workday|Snowflake|QuickBooks|SharePoint|Slack|Microsoft 365)\b/);
});

test("MCP page connector-tool count matches the live demo", async ({ page }) => {
  await page.goto("/mcp");
  const text = (await page.locator("body").textContent()) ?? "";
  expect(text).not.toMatch(/10\+/);
  expect(text).toMatch(/example connector tools in the live demo/);
});

test("hero widget is gone from the home page (relaunch 2026-12-12)", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("hero-demo")).toHaveCount(0);
});

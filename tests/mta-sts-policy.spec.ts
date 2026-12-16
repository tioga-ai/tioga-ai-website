import { test, expect } from "@playwright/test";

// MTA-STS policy (RFC 8461). Served from /.well-known/mta-sts.txt; the mta-sts.tioga.ai host is a Vercel
// domain alias on this project, so the same file answers on that host. Mode stays "testing" until TLS reports
// show no failures; raise max_age and switch to "enforce" in a separate change.
test("MTA-STS policy file is served as plain text in testing mode", async ({ request }) => {
  const res = await request.get("/.well-known/mta-sts.txt");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toMatch(/^text\/plain/);
  const lines = (await res.text()).trim().split(/\r?\n/);
  expect(lines).toEqual(["version: STSv1", "mode: testing", "mx: smtp.google.com", "max_age: 86400"]);
});

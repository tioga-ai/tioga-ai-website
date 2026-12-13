import { test, expect } from "@playwright/test";

// The chat widget is unmounted and /api/chat is inert unless CHAT_ENABLED === "1".
// The e2e server runs without that variable, so the route must answer 410 and
// must not reach the model (a valid body would otherwise stream a reply or 500
// on a missing key).
test("POST /api/chat returns 410 by default and makes no model call", async ({ request }) => {
  const res = await request.post("/api/chat", {
    data: { messages: [{ role: "user", content: "hello" }] },
  });
  expect(res.status()).toBe(410);
  const body = await res.json();
  expect(body.error).toMatch(/not available/i);
});

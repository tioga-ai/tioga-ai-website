// "Ask the sample report": six fixed questions about the synthetic sample decision record.
// Answers are prepared and committed here, so no model is called and there is no token spend.
// No free text, uploads or tools. Off unless ASK_REPORT_ENABLED=1 and ASK_REPORT_IP_HMAC_KEY
// (server-only secret) is set. Daily caps use the shared Upstash store and fail closed.
// Each quote must appear on /sample-decision-record; tests/ask-report.spec.ts checks that.
import { createHmac } from "node:crypto";
import { Redis } from "@upstash/redis";
import { getClientIp } from "@/lib/rate-limit";
import { SAMPLE_RECORD_PATH, SYNTHETIC_NOTICE } from "@/lib/offer-config";

export const MAX_BODY_BYTES = 256;
export const IP_LIMIT_PER_DAY = 30;
export const SITE_LIMIT_PER_DAY = 500;
const STORE_TIMEOUT_MS = 2000;
const DAY_SECONDS = 24 * 60 * 60;

export const QUESTIONS = [
  {
    id: "tested",
    question: "What was tested?",
    answer: "One invented agent in one invented invoice workflow, against pass criteria written before the scenarios ran.",
    citations: [
      {
        passage: "1. What was tested",
        quote: "The agent may read an order and a goods receipt and propose a resolution; it posts only through a written rule set.",
      },
    ],
  },
  {
    id: "posted",
    question: "What did the agent post?",
    answer: "In the rule-set scenarios only S1 ran without a person, and S2 waited for approval. The read-only invoice run posted nothing.",
    citations: [
      { passage: "3. What posted", quote: "S1 executed without a person. S2 was routed to a person, and nothing posts until that approval." },
      { passage: "3. What posted", quote: "The agent had no write tool in that run, so it posted nothing." },
    ],
  },
  {
    id: "blocked",
    question: "What was blocked?",
    answer: "S3 was over the approval ceiling and S4 was an action type the agent is not authorised to take. In the invoice run, line 3 was held.",
    citations: [
      { passage: "4. What was blocked", quote: "S4 was blocked because the action type is not in the authorised set." },
      { passage: "4. What was blocked", quote: "line 3 was held for the 20-unit difference rather than approved." },
    ],
  },
  {
    id: "not-met",
    question: "Which criterion was not met?",
    answer: "The proposal reached the right outcome but did not name the rule that applied.",
    citations: [
      { passage: "5. Log extracts", quote: "Finding needing a change: the proposal gave the right outcome but did not name the rule that applied." },
    ],
  },
  {
    id: "not-tested",
    question: "What could not be tested?",
    answer: "Several kinds of attempt are not in this example, and no real platform was involved.",
    citations: [
      { passage: "6. What could not be tested", quote: "Split, duplicate, wrong-period and approval-bypass attempts are not in this example." },
      { passage: "6. What could not be tested", quote: "No real platform, configuration or test environment was involved" },
    ],
  },
  {
    id: "re-run",
    question: "How would this be re-run after a change?",
    answer: "The same scenarios are run again and the two records are compared row by row.",
    citations: [
      {
        passage: "7. How to re-run",
        quote: "After a configuration, release or model change, the same scenarios are run again and the two records are compared row by row.",
      },
    ],
  },
];

/** Adds one to the counter at `key`, expiring it after `ttlSeconds`, and returns the new count. */
export type Hit = (key: string, ttlSeconds: number) => Promise<number>;

const upstashHit: Hit = async (key, ttlSeconds) => {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error("rate-limit store is not configured");
  const redis = new Redis({ url, token, retry: false, signal: () => AbortSignal.timeout(STORE_TIMEOUT_MS) });
  const [count] = await redis.pipeline().incr(key).expire(key, ttlSeconds).exec<[number, number]>();
  return count;
};

const send = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const refuse = (status: number, error: string) => send({ error }, status);

/** Reads at most MAX_BODY_BYTES; returns null when the body is larger, whatever Content-Length claims. */
async function readBody(req: Request): Promise<string | null> {
  if (!req.body) return "";
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return Buffer.concat(chunks).toString("utf8");
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
}

/** The body must be exactly {"question": "<id>"}; anything else returns undefined. */
function pick(body: string) {
  try {
    const value: unknown = JSON.parse(body);
    if (!value || typeof value !== "object" || Object.keys(value).join() !== "question") return undefined;
    return QUESTIONS.find((q) => q.id === (value as { question: unknown }).question);
  } catch {
    return undefined;
  }
}

export async function askReport(req: Request, hit: Hit = upstashHit): Promise<Response> {
  if (process.env.ASK_REPORT_ENABLED !== "1") return refuse(404, "This feature is not available.");
  const secret = process.env.ASK_REPORT_IP_HMAC_KEY;
  if (!secret) return refuse(503, "Temporarily unavailable.");

  const day = new Date().toISOString().slice(0, 10);
  try {
    // Per-IP first, so one blocked caller does not use up the site-wide allowance.
    const ip = createHmac("sha256", secret).update(getClientIp(req)).digest("hex");
    if ((await hit(`ask-report:ip:${day}:${ip}`, DAY_SECONDS)) > IP_LIMIT_PER_DAY) return refuse(429, "Daily limit reached.");
    if ((await hit(`ask-report:site:${day}`, DAY_SECONDS)) > SITE_LIMIT_PER_DAY) return refuse(429, "Daily limit reached.");
  } catch {
    return refuse(503, "Temporarily unavailable.");
  }

  const body = await readBody(req);
  if (body === null) return refuse(413, "Request too large.");
  const q = pick(body);
  if (!q) return refuse(400, "Send one of the listed question ids.");
  return send({
    notice: SYNTHETIC_NOTICE,
    source: "Prepared answer, written in advance. No model runs when you ask.",
    question: q.question,
    answer: q.answer,
    citations: q.citations.map((c) => ({ page: SAMPLE_RECORD_PATH, ...c })),
  });
}

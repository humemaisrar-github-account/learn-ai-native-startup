// Runs the worker once, for real, and writes trace.json and the recorded answers for the tests.
// Usage: npm start

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import type { Interactions } from "@google/genai";
import { runWorker } from "./loop.js";
import { geminiCallModel } from "./gemini.js";
import { MODEL } from "./pricing.js";

const TASK =
  "Shop ID: corner-kiryana-store. Suggest a category for the bank line " +
  "'WHOLESALE RICE TRADERS 12,500.00 DR' and say why.";

// The key comes from the git-ignored .env and is never printed or written to any file.
if (existsSync(".env")) process.loadEnvFile(".env");
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) throw new Error("GEMINI_API_KEY is missing: put it in tiny-worker/.env");

const recorded: Interactions.Interaction[] = [];
const day = new Date().toLocaleDateString("en-CA"); // Today's local date as YYYY-MM-DD, for the price table.
const trace = await runWorker(TASK, geminiCallModel(apiKey, recorded), day);

writeFileSync("trace.json", JSON.stringify({ model: MODEL, day, ...trace }, null, 2) + "\n");
mkdirSync("test/fixtures", { recursive: true });
writeFileSync("test/fixtures/real-run.json", JSON.stringify(recorded, null, 2) + "\n");

for (const c of trace.calls) {
  const asked = c.toolRequests.length ? `asked for ${c.toolRequests.map((r) => r.name).join(", ")}` : "answered";
  console.log(`Turn ${c.turn}: ${c.inputTokens} in, ${c.outputTokens} out, ${c.thoughtTokens} thinking, $${c.costUsd.toFixed(6)}, ${c.ms} ms, ${asked}`);
}
console.log(`Stopped: ${trace.stopReason} (${trace.stopDetail})`);
console.log(`Total cost at paid prices: $${trace.totalCostUsd.toFixed(6)} (I paid $0 on the free tier)`);
console.log(`\nAnswer:\n${trace.answer ?? "(none)"}`);

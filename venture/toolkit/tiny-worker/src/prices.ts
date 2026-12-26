// What one model call would cost on Gemini's PAID tier. I use the free tier, so I pay $0, but the
// trace prices every call as if paid, so the 5-cent cap means something and I learn real costs.
// Source: Google's Gemini API pricing page (https://aistudio.google.com/docs/pricing), Standard
// tier, read 26 December 2026. Check it again before relying on these numbers: prices change.

import type { Interactions } from "@google/genai";

export const PRICES_READ_ON = "2026-12-26";
export const PRICES_SOURCE = "https://aistudio.google.com/docs/pricing";

// gemini-3.8-flash was overloaded (503 and timeouts) on 18 December 2026, so I switched to the
// lite model, which answered at once.
export const MODEL = "gemini-3.5-flash-lite";

// The cheaper model for the step 6 side-by-side comparison. gemini-2.5-flash-lite is cheaper on
// the page, but the API refused new keys for it on 26 December 2026 (no longer available to new
// users), so it cannot be used here.
export const CHEAPER_MODEL = "gemini-3.1-flash-lite";

// US dollars per 1 million tokens. Newest price first; each applies from its date on.
export interface ModelPrice {
  from: string;
  inputPerM: number;
  outputPerM: number;
}

const PRICES: Record<string, ModelPrice[]> = {
  [MODEL]: [{ from: "2000-01-01", inputPerM: 0.3, outputPerM: 2.5 }],
  [CHEAPER_MODEL]: [{ from: "2000-01-01", inputPerM: 0.25, outputPerM: 1.5 }],
};

export interface CallTokens {
  inputTokens: number; // Everything sent to the model, including the tool list and earlier turns.
  outputTokens: number; // What the model wrote back.
  thoughtTokens: number; // The model's hidden thinking: billed at the output price.
}

// Reads the token counts from a response. Missing fields count as zero.
export function tokensOf(usage: Interactions.Usage | undefined): CallTokens {
  return {
    inputTokens: (usage?.total_input_tokens ?? 0) + (usage?.total_tool_use_tokens ?? 0),
    outputTokens: usage?.total_output_tokens ?? 0,
    thoughtTokens: usage?.total_thought_tokens ?? 0,
  };
}

export function priceOf(model: string, day: string): ModelPrice {
  const table = PRICES[model];
  if (!table) throw new Error(`No price is recorded for model '${model}'.`);
  return table.find((p) => day >= p.from) ?? table[table.length - 1]!;
}

// The cost of one call in US dollars, at the price in force on the given day (YYYY-MM-DD).
export function costOf(t: CallTokens, day: string, model: string = MODEL): number {
  const price = priceOf(model, day);
  return (t.inputTokens * price.inputPerM + (t.outputTokens + t.thoughtTokens) * price.outputPerM) / 1_000_000;
}

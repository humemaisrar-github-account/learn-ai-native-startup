// What one model call would cost on Gemini's PAID tier. I use the free tier, so I pay $0, but the
// trace prices every call as if paid, so the 5-cent cap means something and I learn real costs.
// Source: Google's Gemini API pricing page, Standard tier, read 18 December 2026. Check it again
// before relying on these numbers: prices change.

import type { Interactions } from "@google/genai";

// gemini-3.8-flash was overloaded (503 and timeouts) on 18 December 2026, so I switched to the
// lite model, which answered at once. Its paid price had no date change on the pricing page.
export const MODEL = "gemini-3.5-flash-lite";

// US dollars per 1 million tokens. Newest price first; each applies from its date on.
const PRICES = [
  { from: "2000-01-01", inputPerM: 0.3, outputPerM: 2.5 },
];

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

// The cost of one call in US dollars, at the price in force on the given day (YYYY-MM-DD).
export function costOf(t: CallTokens, day: string): number {
  const price = PRICES.find((p) => day >= p.from) ?? PRICES[PRICES.length - 1]!;
  return (t.inputTokens * price.inputPerM + (t.outputTokens + t.thoughtTokens) * price.outputPerM) / 1_000_000;
}

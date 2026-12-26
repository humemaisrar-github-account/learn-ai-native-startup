// The real model call: Gemini's Interactions API, the one Google recommends for new code.
// store: false keeps nothing on Google's server: my loop holds the conversation and resends it.

import { GoogleGenAI, type Interactions } from "@google/genai";
import { lookupCategoriesTool } from "./tool.js";
import { MODEL } from "./prices.js";
import type { CallModel } from "./loop.js";

const SYSTEM_INSTRUCTION =
  "You are a bookkeeping assistant for small shops. To suggest a category for a bank line, first " +
  "call lookupCategories for the shop, then suggest exactly one category code from that list, " +
  "say why in two or three sentences, and say what the owner should confirm. Never invent a code.";

// Builds a CallModel that talks to Gemini, and keeps every raw response so a test can replay them.
export function geminiCallModel(
  apiKey: string,
  recorded: Interactions.Interaction[],
  model: string = MODEL,
): CallModel {
  const ai = new GoogleGenAI({ apiKey });
  return async (input) => {
    const response = await ai.interactions.create(
      { model, system_instruction: SYSTEM_INSTRUCTION, tools: [lookupCategoriesTool], input, store: false },
      // A busy model can hang a call for minutes; give up after 60 seconds and retry at most twice.
      { timeout: 60_000, maxRetries: 2 },
    );
    recorded.push(response);
    return response;
  };
}

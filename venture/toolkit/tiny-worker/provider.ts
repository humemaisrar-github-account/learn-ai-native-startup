// Promptfoo custom provider: runs the tiny worker on one bank line and returns its answer, tokens,
// cost and the trace metadata the code assertion and the report need. The key stays in the
// git-ignored .env and is never printed or returned.

import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Interactions } from "@google/genai";
import type { ApiProvider, CallApiContextParams, ProviderOptions, ProviderResponse } from "promptfoo";
import { extractCategoryCode } from "./src/answer.js";
import { geminiCallModel } from "./src/gemini.js";
import { runWorker } from "./src/loop.js";
import { MODEL } from "./src/prices.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
let envLoaded = false;

function getApiKey(): string | undefined {
  if (!envLoaded) {
    const envPath = path.join(HERE, ".env");
    if (existsSync(envPath)) process.loadEnvFile(envPath);
    envLoaded = true;
  }
  return process.env.GEMINI_API_KEY;
}

function cleanError(error: unknown, apiKey: string | undefined): string {
  const message = error instanceof Error ? error.message : String(error);
  return apiKey ? message.replaceAll(apiKey, "[redacted]") : message;
}

export default class TinyWorkerProvider implements ApiProvider {
  protected providerId: string;
  public config: Record<string, unknown>;

  constructor(options: ProviderOptions) {
    this.providerId = options.id || "tiny-worker";
    this.config = options.config ?? {};
  }

  id(): string {
    return this.providerId;
  }

  async callApi(prompt: string, context?: CallApiContextParams): Promise<ProviderResponse> {
    const model = typeof this.config.model === "string" ? this.config.model : MODEL;
    const apiKey = getApiKey();
    if (!apiKey) return { error: "GEMINI_API_KEY is missing: put it in tiny-worker/.env" };

    const day = new Date().toLocaleDateString("en-CA");
    const recorded: Interactions.Interaction[] = [];

    try {
      const trace = await runWorker(prompt, geminiCallModel(apiKey, recorded, model), day, model);
      const pick = extractCategoryCode(trace.answer);
      const inputTokens = trace.calls.reduce((sum, call) => sum + call.inputTokens, 0);
      const outputTokens = trace.calls.reduce((sum, call) => sum + call.outputTokens, 0);
      const thoughtTokens = trace.calls.reduce((sum, call) => sum + call.thoughtTokens, 0);
      const caseId = typeof context?.vars?.id === "string" ? context.vars.id : null;

      return {
        output: trace.answer ?? `(no answer; stopped: ${trace.stopReason}: ${trace.stopDetail})`,
        tokenUsage: {
          prompt: inputTokens,
          completion: outputTokens + thoughtTokens,
          total: inputTokens + outputTokens + thoughtTokens,
        },
        cost: trace.totalCostUsd,
        metadata: {
          caseId,
          model,
          day,
          categoryCode: pick.categoryCode,
          codesFound: pick.codesFound,
          trace,
        },
      };
    } catch (error) {
      return { error: `Worker call failed for ${model}: ${cleanError(error, apiKey)}` };
    }
  }
}

// Promptfoo grading provider for the reason rubric. gemini-3.6-flash timed out on every attempt
// on 26 December 2026, so the judge is gemini-3.5-flash-lite, the same model as the current
// worker; eval-report.md records that limitation. The key stays in the git-ignored .env and is
// never printed or returned. The judge's sound/weak/wrong label is normalised into the JSON that
// Promptfoo's llm-rubric assertion expects.

import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";
import type { ApiProvider, ProviderResponse } from "promptfoo";
import { tokensOf } from "./src/prices.js";

// gemini-3.6-flash was tried first here, but on 26 December 2026 it timed out on every attempt
// (3 x 60 seconds) during the debug eval, so the fast, free-tier flash-lite model is the judge.
export const JUDGE_MODEL = "gemini-3.5-flash-lite";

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

function promptToText(prompt: string): string {
  try {
    const parsed: unknown = JSON.parse(prompt);
    if (Array.isArray(parsed)) {
      const text = parsed
        .map((message) => {
          if (!message || typeof message !== "object") return String(message);
          const m = message as { role?: unknown; content?: unknown };
          const role = typeof m.role === "string" ? m.role : "message";
          const content =
            typeof m.content === "string" ? m.content : JSON.stringify(m.content ?? "");
          return `${role}: ${content}`;
        })
        .join("\n\n");
      if (text.trim()) return text;
    }
  } catch {
    // A plain-text rubric prompt is the normal case.
  }
  return prompt;
}

function parseJsonObject(text: string): Record<string, unknown> {
  const unfenced = text.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
  const start = unfenced.indexOf("{");
  const end = unfenced.lastIndexOf("}");
  if (start === -1 || end <= start) throw new Error("Judge did not return a JSON object.");
  const parsed: unknown = JSON.parse(unfenced.slice(start, end + 1));
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("Judge returned JSON that is not an object.");
  }
  return parsed as Record<string, unknown>;
}

function normaliseVerdict(raw: Record<string, unknown>): {
  label: "sound" | "weak" | "wrong";
  pass: boolean;
  score: number;
  reason: string;
} {
  const rawLabel = typeof raw.label === "string" ? raw.label.trim().toLowerCase() : "";
  let label: "sound" | "weak" | "wrong";
  if (rawLabel === "sound" || rawLabel === "weak" || rawLabel === "wrong") {
    label = rawLabel;
  } else {
    const score = Number(raw.score);
    if (!Number.isFinite(score)) {
      throw new Error("Judge response had neither a valid label nor a numeric score.");
    }
    label = score >= 0.99 ? "sound" : score >= 0.5 ? "weak" : "wrong";
  }
  const reason =
    typeof raw.reason === "string" && raw.reason.trim()
      ? raw.reason.trim()
      : "No reason was returned by the judge.";
  return { label, pass: label === "sound", score: label === "sound" ? 1 : label === "weak" ? 0.5 : 0, reason };
}

export default class ReasonJudgeProvider implements ApiProvider {
  protected providerId: string;

  constructor(options: { id?: string } = {}) {
    this.providerId = options.id || "reason-judge";
  }

  id(): string {
    return this.providerId;
  }

  async callApi(prompt: string): Promise<ProviderResponse> {
    const apiKey = getApiKey();
    if (!apiKey) return { error: "GEMINI_API_KEY is missing: put it in tiny-worker/.env" };

    try {
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.interactions.create(
        {
          model: JUDGE_MODEL,
          system_instruction:
            "You are a strict evaluator of a bookkeeping assistant's reason. Follow the grading " +
            "instructions in the user message and return only a valid JSON object.",
          input: [
            {
              type: "user_input",
              content: [{ type: "text", text: promptToText(prompt) }],
            },
          ],
          store: false,
        },
        { timeout: 60_000, maxRetries: 1 },
      );

      if (response.status === "failed" || response.status === "cancelled") {
        return { error: `Judge call ended with status '${response.status}'.` };
      }
      const text = response.output_text;
      if (!text) return { error: "Judge returned no text." };

      const verdict = normaliseVerdict(parseJsonObject(text));
      const tokens = tokensOf(response.usage);
      return {
        output: JSON.stringify({
          reason: verdict.reason,
          pass: verdict.pass,
          score: verdict.score,
          label: verdict.label,
        }),
        tokenUsage: {
          prompt: tokens.inputTokens,
          completion: tokens.outputTokens + tokens.thoughtTokens,
          total: tokens.inputTokens + tokens.outputTokens + tokens.thoughtTokens,
        },
        metadata: { judgeModel: JUDGE_MODEL, label: verdict.label },
      };
    } catch (error) {
      return { error: `Judge call failed (${JUDGE_MODEL}): ${cleanError(error, apiKey)}` };
    }
  }
}

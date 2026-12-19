// Tests for the agent loop. They replay recorded model answers, so they need no key, no network
// and no money: the loop's own code is what they check.

import { readFileSync } from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";
import type { Interactions } from "@google/genai";
import { MAX_COST_USD, MAX_TURNS, runWorker, type CallModel } from "../src/loop.js";

const TASK = "Shop ID: corner-kiryana-store. Suggest a category for the bank line 'WHOLESALE RICE TRADERS 12,500.00 DR' and say why.";
const DAY = "2026-12-18";

// The model's real answers from one run on Gemini, saved by `npm start`.
const realRun: Interactions.Interaction[] = JSON.parse(readFileSync("test/fixtures/real-run.json", "utf8"));

// A fake model: it hands back the recorded answers in order, and keeps a copy of what the loop
// sent each time, so a test can check what went to the model. Running out means the loop made
// more calls than it should have.
function replay(answers: Interactions.Interaction[]) {
  const sent: Interactions.Step[][] = [];
  const callModel: CallModel = async (input) => {
    sent.push(structuredClone(input));
    const next = answers[sent.length - 1];
    if (!next) throw new Error(`The loop made call ${sent.length}, but the fixture has only ${answers.length} answers.`);
    return structuredClone(next);
  };
  return { callModel, sent };
}

beforeAll(() => {
  // Prove these tests can't reach the real model: no key is available to them.
  delete process.env.GEMINI_API_KEY;
  delete process.env.GOOGLE_API_KEY;
});

describe("the recorded real run", () => {
  it("asks for the tool once, with the shop's ID", async () => {
    const { callModel } = replay(realRun);
    const trace = await runWorker(TASK, callModel, DAY);
    const requests = trace.calls.flatMap((c) => c.toolRequests);
    expect(requests).toEqual([{ name: "lookupCategories", arguments: { shopId: "corner-kiryana-store" } }]);
  });

  it("sends the tool's result back to the model in the next call", async () => {
    const { callModel, sent } = replay(realRun);
    await runWorker(TASK, callModel, DAY);
    expect(sent).toHaveLength(2);
    const results = sent[1]!.filter((s) => s.type === "function_result");
    expect(results).toHaveLength(1);
    expect(String((results[0] as Interactions.FunctionResultStep).result)).toContain("Stock purchases");
  });

  it("stops because the model answered, with a category code from the shop's list", async () => {
    const { callModel } = replay(realRun);
    const trace = await runWorker(TASK, callModel, DAY);
    expect(trace.stopReason).toBe("answered");
    expect(trace.calls).toHaveLength(2);
    expect(trace.answer).toContain("5000");
  });

  it("records each call's tokens and a cost under the cap", async () => {
    const { callModel } = replay(realRun);
    const trace = await runWorker(TASK, callModel, DAY);
    for (const call of trace.calls) {
      expect(call.inputTokens).toBeGreaterThan(0);
      expect(call.costUsd).toBeGreaterThan(0);
    }
    // Each call resends the conversation so far, so input tokens grow.
    expect(trace.calls[1]!.inputTokens).toBeGreaterThan(trace.calls[0]!.inputTokens);
    expect(trace.totalCostUsd).toBeLessThan(MAX_COST_USD);
  });
});

describe("the caps", () => {
  // The step asks for a five-turn cap. Written as a number here, not read from the code, so a
  // change to the cap in the code makes these tests fail instead of quietly following it.
  const TURN_CAP = 5;

  // A confused model: every answer asks for the tool again. Built from the real first answer,
  // with more answers than the cap allows, so a loop that ignores the cap would use them.
  const keepsAsking = Array.from({ length: 10 }, () => realRun[0]!);

  it("is set to five turns and five cents", () => {
    expect(MAX_TURNS).toBe(TURN_CAP);
    expect(MAX_COST_USD).toBe(0.05);
  });

  it("stops a model that keeps asking for the tool at the turn cap, with a clear reason", async () => {
    const { callModel, sent } = replay(keepsAsking);
    const trace = await runWorker(TASK, callModel, DAY);
    expect(trace.stopReason).toBe("turn_cap");
    expect(trace.stopDetail).toContain(`after ${TURN_CAP} turns`);
    expect(sent).toHaveLength(TURN_CAP);
    expect(trace.answer).toBeNull();
  });

  it("stops at the dollar cap when a call costs more than five cents", async () => {
    // Same answer, but with a token count that costs more than the cap (200,000 input tokens).
    const expensive = structuredClone(realRun[0]!);
    expensive.usage = { ...expensive.usage, total_input_tokens: 200_000 };
    const { callModel, sent } = replay([expensive, ...keepsAsking]);
    const trace = await runWorker(TASK, callModel, DAY);
    expect(trace.stopReason).toBe("cost_cap");
    expect(trace.totalCostUsd).toBeGreaterThan(MAX_COST_USD);
    expect(sent).toHaveLength(1);
  });

  it("stops at the dollar cap when the final-answer call itself crosses it", async () => {
    const expensiveAnswer = structuredClone(realRun[1]!);
    expensiveAnswer.usage = { ...expensiveAnswer.usage, total_input_tokens: 200_000 };
    const { callModel, sent } = replay([expensiveAnswer]);
    const trace = await runWorker(TASK, callModel, DAY);
    expect(trace.stopReason).toBe("cost_cap");
    expect(trace.totalCostUsd).toBeGreaterThan(MAX_COST_USD);
    expect(trace.answer).toBeNull();
    expect(sent).toHaveLength(1);
  });
});

// The agent loop: call the model, run the tool when it asks, send the result back, and stop when
// the model answers or a cap that THIS code enforces is reached. The model never decides the caps.

import type { Interactions } from "@google/genai";
import { lookupCategories, type LookupCategoriesInput } from "./tool.js";
import { costOf, MODEL, tokensOf } from "./prices.js";

// The caps. Written in code, because a prompt that asks the model to stop can be ignored.
export const MAX_TURNS = 5;
export const MAX_COST_USD = 0.05;

// How the loop reaches the model. The real one calls Gemini; tests pass recorded answers instead,
// so they need no key, no network and no money.
export type CallModel = (input: Interactions.Step[]) => Promise<Interactions.Interaction>;

export type StopReason = "answered" | "turn_cap" | "cost_cap" | "model_error";

export interface TraceCall {
  turn: number;
  inputTokens: number;
  outputTokens: number;
  thoughtTokens: number;
  costUsd: number;
  ms: number;
  status: string; // The model's status for this call, e.g. "completed" or "requires_action".
  toolRequests: { name: string; arguments: unknown }[]; // Empty when the model answered.
}

export interface Trace {
  task: string;
  calls: TraceCall[];
  totalCostUsd: number;
  stopReason: StopReason;
  stopDetail: string;
  answer: string | null;
}

export async function runWorker(task: string, callModel: CallModel, day: string, model: string = MODEL): Promise<Trace> {
  // The whole conversation lives here, in my code, and is resent on every call.
  const history: Interactions.Step[] = [{ type: "user_input", content: [{ type: "text", text: task }] }];
  const trace: Trace = { task, calls: [], totalCostUsd: 0, stopReason: "turn_cap", stopDetail: "", answer: null };

  for (let turn = 1; turn <= MAX_TURNS; turn++) {
    // 1. One model call, timed.
    const started = Date.now();
    const response = await callModel(history);
    const ms = Date.now() - started;

    // 2. Record what it cost, before deciding anything else.
    const tokens = tokensOf(response.usage);
    const costUsd = costOf(tokens, day, model);
    trace.totalCostUsd += costUsd;
    const steps = response.steps ?? [];
    const toolCalls = steps.filter((s): s is Interactions.FunctionCallStep => s.type === "function_call");
    trace.calls.push({ turn, ...tokens, costUsd, ms, status: response.status,
      toolRequests: toolCalls.map((c) => ({ name: c.name, arguments: c.arguments })) });

    // 3. The dollar cap applies to every call, including a call that returns a final answer.
    if (trace.totalCostUsd > MAX_COST_USD) {
      return stop(trace, "cost_cap", `Cost $${trace.totalCostUsd.toFixed(6)} passed the $${MAX_COST_USD} cap on turn ${turn}.`);
    }

    // 4. A failed call ends the run; it is not an answer.
    if (response.status === "failed" || response.status === "cancelled") {
      return stop(trace, "model_error", `The model call ended with status '${response.status}'.`);
    }

    // 5. No tool requested: the model has answered, so the job is done.
    if (toolCalls.length === 0) {
      trace.answer = response.output_text ?? null;
      return stop(trace, "answered", `The model answered on turn ${turn}.`);
    }

    // 6. Last allowed turn and the model still wants a tool: don't run a tool whose result no call
    //    will ever read. Leave the loop; the turn cap below says why it stopped.
    if (turn === MAX_TURNS) break;

    // 7. The model asked for a tool: keep its steps unchanged (Gemini needs them back), run each
    //    requested tool, and add the results to the conversation for the next call.
    history.push(...steps);
    for (const call of toolCalls) {
      const result = call.name === "lookupCategories"
        ? lookupCategories(call.arguments as LookupCategoriesInput)
        : { error: `Unknown tool '${call.name}'.` };
      history.push({ type: "function_result", name: call.name, call_id: call.id, result: JSON.stringify(result) });
    }
  }

  // 8. Five calls and the model still wants a tool: the turn cap stops the loop.
  return stop(trace, "turn_cap", `The model was still asking for a tool after ${MAX_TURNS} turns.`);
}

function stop(trace: Trace, reason: StopReason, detail: string): Trace {
  trace.stopReason = reason;
  trace.stopDetail = detail;
  return trace;
}

// Turns the Promptfoo JSON results for the dev and held-out runs into eval-report.md:
// summary scores, each failure with the worker's answer and the right one, per-case tokens and
// cost on both models, and the cheaper-model comparison. Usage: npm run report

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CHEAPER_MODEL, MODEL, PRICES_READ_ON, PRICES_SOURCE, priceOf } from "../src/prices.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");

const [devArg = "eval-results/dev.json", heldoutArg = "eval-results/heldout.json", outArg = "eval-report.md"] =
  process.argv.slice(2);
const resolveFromRoot = (p: string) => (path.isAbsolute(p) ? p : path.resolve(ROOT, p));

interface Expected {
  category_code: string;
  category_name: string;
  reason_basis: string;
  owner_confirm: string;
}

interface GoldenCase {
  id: string;
  kind: string;
  held_out: boolean;
  bank_line: string;
  expected: Expected;
}

interface TraceCall {
  turn?: number;
  inputTokens?: number;
  outputTokens?: number;
  thoughtTokens?: number;
  costUsd?: number;
  status?: string;
}

interface WorkerMetadata {
  model?: string;
  categoryCode?: string | null;
  codesFound?: string[];
  trace?: {
    totalCostUsd?: number;
    stopReason?: string;
    stopDetail?: string;
    calls?: TraceCall[];
  };
}

interface AssertionComponent {
  pass?: boolean;
  score?: number;
  reason?: string;
  assertion?: { type?: string };
  metadata?: {
    label?: string;
    judgeModel?: string;
    graderError?: boolean;
  };
}

interface ResultRow {
  provider?: { label?: string; id?: string };
  response?: {
    output?: string;
    error?: string;
    cost?: number;
    metadata?: WorkerMetadata;
    tokenUsage?: { prompt?: number; completion?: number; total?: number };
  };
  error?: string;
  success?: boolean;
  score?: number;
  cost?: number;
  vars?: Record<string, unknown>;
  testCase?: { vars?: Record<string, unknown>; description?: string };
  gradingResult?: {
    componentResults?: AssertionComponent[];
  };
}

interface ResultFile {
  evalId?: string;
  results?: { results?: ResultRow[] };
}

type ReasonLabel = "sound" | "weak" | "wrong" | "judge error" | "missing";

interface RowView {
  case: GoldenCase;
  model: string;
  providerLabel: string;
  workerAnswer: string;
  workerError: string | null;
  categoryOk: boolean;
  categoryGot: string | null;
  categoryReason: string;
  reasonLabel: ReasonLabel;
  reasonReason: string;
  passed: boolean;
  inputTokens: number;
  outputTokens: number;
  thoughtTokens: number;
  totalTokens: number;
  costUsd: number;
}

function readCases(): Map<string, GoldenCase> {
  const file = path.join(ROOT, "golden", "cases.jsonl");
  const rows = readFileSync(file, "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => JSON.parse(line) as GoldenCase);
  return new Map(rows.map((row) => [row.id, row]));
}

function readResultFile(file: string): ResultRow[] {
  if (!existsSync(file)) throw new Error(`Result file not found: ${file}. Run the Promptfoo eval first.`);
  const parsed = JSON.parse(readFileSync(file, "utf8")) as ResultFile;
  const rows = parsed.results?.results;
  if (!Array.isArray(rows)) throw new Error(`No results.results array in ${file}.`);
  return rows;
}

function caseIdOf(row: ResultRow): string {
  const id = row.testCase?.vars?.id ?? row.vars?.id;
  if (typeof id === "string") return id;
  throw new Error(`A Promptfoo result row has no vars.id: ${row.testCase?.description ?? "(no description)"}`);
}

function modelOf(row: ResultRow): string {
  const metaModel = row.response?.metadata?.model;
  if (typeof metaModel === "string" && metaModel) return metaModel;
  const label = row.provider?.label ?? "";
  if (label.includes(MODEL)) return MODEL;
  if (label.includes(CHEAPER_MODEL)) return CHEAPER_MODEL;
  return label || row.provider?.id || "unknown";
}

function toRowView(row: ResultRow, cases: Map<string, GoldenCase>): RowView {
  const id = caseIdOf(row);
  const golden = cases.get(id);
  if (!golden) throw new Error(`Result row id '${id}' is not in golden/cases.jsonl.`);

  const meta = row.response?.metadata ?? {};
  const components = row.gradingResult?.componentResults ?? [];
  const categoryComp = components.find((c) => c.assertion?.type === "javascript");
  const reasonComp = components.find((c) => c.assertion?.type === "llm-rubric");
  // Promptfoo also puts a failed rubric's reason in row.error, so only treat the provider
  // response as a worker error when the provider itself failed.
  const workerError = row.response?.error ?? (row.response ? null : row.error) ?? null;
  const answer = row.response?.output ?? "";

  let reasonLabel: ReasonLabel = "missing";
  let reasonReason = "";
  if (reasonComp) {
    reasonReason = reasonComp.reason ?? "";
    if (reasonComp.metadata?.graderError) {
      reasonLabel = "judge error";
    } else if (
      reasonComp.metadata?.label === "sound" ||
      reasonComp.metadata?.label === "weak" ||
      reasonComp.metadata?.label === "wrong"
    ) {
      reasonLabel = reasonComp.metadata.label;
    } else {
      const score = Number(reasonComp.score ?? 0);
      reasonLabel = score >= 0.99 ? "sound" : score >= 0.5 ? "weak" : "wrong";
    }
  }

  const calls = meta.trace?.calls ?? [];
  const sum = (key: "inputTokens" | "outputTokens" | "thoughtTokens") =>
    calls.reduce((total, call) => total + Number(call[key] ?? 0), 0);
  const inputTokens = calls.length ? sum("inputTokens") : Number(row.response?.tokenUsage?.prompt ?? 0);
  const outputTokens = calls.length ? sum("outputTokens") : Number(row.response?.tokenUsage?.completion ?? 0);
  const thoughtTokens = calls.length ? sum("thoughtTokens") : 0;
  const costUsd = Number(meta.trace?.totalCostUsd ?? row.response?.cost ?? row.cost ?? 0);

  return {
    case: golden,
    model: modelOf(row),
    providerLabel: row.provider?.label ?? "",
    workerAnswer:
      workerError && !answer
        ? `(worker error: ${workerError})`
        : answer || "(no answer)",
    workerError,
    categoryOk: categoryComp?.pass === true,
    categoryGot: meta.categoryCode ?? null,
    categoryReason: categoryComp?.reason ?? "No category check result.",
    reasonLabel,
    reasonReason,
    passed: row.success === true,
    inputTokens,
    outputTokens,
    thoughtTokens,
    totalTokens: inputTokens + outputTokens + thoughtTokens,
    costUsd: Number.isFinite(costUsd) ? costUsd : 0,
  };
}

function money(value: number): string {
  return `$${value.toFixed(6)}`;
}

function pct(part: number, total: number): string {
  return total ? `${((part / total) * 100).toFixed(1)}%` : "0.0%";
}

function blockquote(text: string): string {
  return text
    .trim()
    .split(/\r?\n/)
    .map((line) => `> ${line}`)
    .join("\n");
}

function statsFor(views: RowView[]) {
  const total = views.length;
  const passed = views.filter((v) => v.passed).length;
  const categoryOk = views.filter((v) => v.categoryOk).length;
  const sound = views.filter((v) => v.reasonLabel === "sound").length;
  const weak = views.filter((v) => v.reasonLabel === "weak").length;
  const wrong = views.filter((v) => v.reasonLabel === "wrong").length;
  const judgeErrors = views.filter((v) => v.reasonLabel === "judge error" || v.reasonLabel === "missing").length;
  const totalTokens = views.reduce((sum, v) => sum + v.totalTokens, 0);
  const totalCost = views.reduce((sum, v) => sum + v.costUsd, 0);
  return {
    total,
    passed,
    categoryOk,
    sound,
    weak,
    wrong,
    judgeErrors,
    totalTokens,
    totalCost,
    costPerJob: total ? totalCost / total : 0,
  };
}

function summaryRow(label: string, model: string, views: RowView[]): string {
  const s = statsFor(views);
  return `| ${label} | ${model} | ${s.passed}/${s.total} (${pct(s.passed, s.total)}) | ${s.categoryOk}/${s.total} (${pct(s.categoryOk, s.total)}) | ${s.sound} / ${s.weak} / ${s.wrong} | ${s.judgeErrors} | ${s.totalTokens} | ${money(s.totalCost)} | ${money(s.costPerJob)} |`;
}

function failureBlock(view: RowView): string {
  const c = view.case;
  const failedBits: string[] = [];
  if (!view.categoryOk) {
    failedBits.push(
      `category check failed (got ${view.categoryGot ?? "none"}, expected ${c.expected.category_code} ${c.expected.category_name})`,
    );
  }
  if (view.reasonLabel !== "sound") {
    const why = view.reasonReason.replace(/\.\s*$/, "");
    failedBits.push(`reason label: ${view.reasonLabel}${why ? ` (${why})` : ""}`);
  }
  if (view.workerError) failedBits.push(`worker error: ${view.workerError.replace(/\.\s*$/, "")}`);
  if (!failedBits.length) failedBits.push("case did not pass");

  return [
    `#### ${c.id} [${c.kind}${c.held_out ? ", held out" : ""}] — ${view.model}`,
    "",
    `- **Bank line:** \`${c.bank_line}\``,
    `- **Expected:** ${c.expected.category_code} (${c.expected.category_name}). Why: ${c.expected.reason_basis} Owner should confirm: ${c.expected.owner_confirm}`,
    `- **What failed:** ${failedBits.join("; ")}.`,
    `- **Worker's answer:**`,
    "",
    blockquote(view.workerAnswer),
    "",
  ].join("\n");
}

function perCaseTable(views: RowView[]): string {
  const lines = [
    "| Case | Split | Kind | Category (got / expected) | Reason | Tokens in / out / think | Cost (USD) | Result |",
    "| --- | --- | --- | --- | --- | --- | --- | --- |",
  ];
  const sorted = [...views].sort((a, b) => a.case.id.localeCompare(b.case.id));
  for (const v of sorted) {
    const got = v.categoryGot ?? "none";
    const expected = `${v.case.expected.category_code} ${v.case.expected.category_name}`;
    lines.push(
      `| ${v.case.id} | ${v.case.held_out ? "held out" : "dev"} | ${v.case.kind} | ${got} / ${expected} | ${v.reasonLabel} | ${v.inputTokens} / ${v.outputTokens} / ${v.thoughtTokens} | ${money(v.costUsd)} | ${v.passed ? "pass" : "fail"} |`,
    );
  }
  return lines.join("\n");
}

function buildReport(devRows: ResultRow[], heldoutRows: ResultRow[], cases: Map<string, GoldenCase>): string {
  const devViews = devRows.map((row) => toRowView(row, cases));
  const heldoutViews = heldoutRows.map((row) => toRowView(row, cases));
  const allViews = [...devViews, ...heldoutViews];
  const models = [MODEL, CHEAPER_MODEL];

  for (const v of devViews) {
    if (v.case.held_out) throw new Error(`Held-out case ${v.case.id} appeared in the dev results; rerun the dev eval.`);
  }
  for (const v of heldoutViews) {
    if (!v.case.held_out) throw new Error(`Dev case ${v.case.id} appeared in the held-out results; rerun the held-out eval.`);
  }
  for (const model of models) {
    for (const heldOut of [false, true]) {
      const expectedCases = [...cases.values()].filter((c) => Boolean(c.held_out) === heldOut);
      const present = allViews.filter((v) => v.model === model && v.case.held_out === heldOut);
      const seen = new Set(present.map((v) => v.case.id));
      for (const c of expectedCases) {
        if (!seen.has(c.id)) throw new Error(`Missing result for case ${c.id} on ${model}; rerun both evals.`);
      }
      if (present.length !== expectedCases.length) {
        throw new Error(`Expected ${expectedCases.length} rows for ${model} (${heldOut ? "held out" : "dev"}), got ${present.length}; rerun the evals.`);
      }
    }
  }
  const judgeModel = findJudgeModel([...devRows, ...heldoutRows]);
  const priceLines = models.map((model) => {
    const price = priceOf(model, PRICES_READ_ON);
    return `- \`${model}\`${model === MODEL ? " (current)" : " (cheaper)"}: $${price.inputPerM.toFixed(2)} per 1M input tokens, $${price.outputPerM.toFixed(2)} per 1M output tokens (paid Standard tier).`;
  });

  const lines: string[] = [];
  lines.push("# Step 6 eval report: tiny worker on Ledger Desk bank lines", "");
  lines.push(
    "This report is generated from Promptfoo's JSON results by `scripts/report.ts`. The golden set is `golden/cases.jsonl` (20 made-up bank lines: 15 common, 3 awkward, 2 costly to get wrong; 5 held out).",
    "",
    "## How the eval checks an answer",
    "",
    "- **Category:** checked by code only. `src/answer.ts` reads the suggested chart code from the worker's prose, and a JavaScript assertion compares it with the expected code.",
    `- **Reason:** graded by a model judge (\`${judgeModel}\`) against a per-case rubric with three labels: \`sound\` (score 1, pass), \`weak\` (score 0.5, fail) and \`wrong\` (score 0, fail). A case passes only when the category check passes and the reason is \`sound\`. The judge grades the reason only; it does not decide the category check.`,
    "- **Cost:** every call is priced from its input, output and thinking tokens at the published paid-tier prices in `src/prices.ts`, with the date the prices were read. The judge's tokens are not part of the worker's job cost. The runs used the Gemini free tier, so the actual bill was $0; these figures show what the work would cost when paid.",
    "",
    `Prices read ${PRICES_READ_ON} from ${PRICES_SOURCE}:`,
    "",
    ...priceLines,
    "",
    "**Expected answers were drafted by the AI domain expert and confirmed by the founder on 26 December 2026.** They come from the shop chart in `src/tool.ts` and the five rules in `venture/skills/business-or-personal/SKILL.md`, and have not been reviewed by a human accountant. A qualified professional must sign anything a customer relies on.",
    "",
    "## Summary",
    "",
    "| Split | Model | Cases passed | Category correct | Reason sound / weak / wrong | Judge errors | Total tokens | Total cost | Cost per job |",
    "| --- | --- | --- | --- | --- | --- | --- | --- | --- |",
  );

  for (const [label, subset] of [
    ["Dev (not held out)", devViews],
    ["Held out", heldoutViews],
    ["All 20", allViews],
  ] as const) {
    for (const model of models) {
      lines.push(summaryRow(label, model, subset.filter((v) => v.model === model)));
    }
  }

  lines.push(
    "",
    "Cost per job is the average cost of one complete bank-line job (all model turns) on that split; the held-out set has 5 cases and the dev set has 15.",
    "",
    "## Failures",
    "",
    "Each failure below shows the worker's answer and the right answer. A case fails if the code category check fails or the reason is not `sound`.",
    "",
  );

  for (const [splitName, subset] of [
    ["Dev set", devViews],
    ["Held-out set", heldoutViews],
  ] as const) {
    lines.push(`### ${splitName}`, "");
    for (const model of models) {
      const failures = subset.filter((v) => v.model === model && !v.passed);
      lines.push(`#### ${model}`, "");
      if (!failures.length) {
        lines.push("No failures on this split for this model.", "");
      } else {
        for (const failure of failures) lines.push(failureBlock(failure));
      }
    }
  }

  lines.push("## Cheaper-model comparison", "");
  for (const [label, subset] of [
    ["Dev (not held out)", devViews],
    ["Held out", heldoutViews],
    ["All 20", allViews],
  ] as const) {
    const current = statsFor(subset.filter((v) => v.model === MODEL));
    const cheaper = statsFor(subset.filter((v) => v.model === CHEAPER_MODEL));
    const delta = current.costPerJob - cheaper.costPerJob;
    const savingPct = current.costPerJob > 0 ? (delta / current.costPerJob) * 100 : 0;
    lines.push(
      `- **${label}:** current \`${MODEL}\` passed ${current.passed}/${current.total} at ${money(current.costPerJob)} per job; cheaper \`${CHEAPER_MODEL}\` passed ${cheaper.passed}/${cheaper.total} at ${money(cheaper.costPerJob)} per job. Cost difference: ${money(delta)} per job (${savingPct.toFixed(1)}% ${delta >= 0 ? "lower" : "higher"} for the cheaper model).`,
    );
  }
  lines.push("", "### Failures the cheaper model added", "");
  for (const [label, subset] of [
    ["Dev (not held out)", devViews],
    ["Held out", heldoutViews],
    ["All 20", allViews],
  ] as const) {
    const added: RowView[] = [];
    for (const current of subset.filter((v) => v.model === MODEL && v.passed)) {
      const cheaper = subset.find((v) => v.model === CHEAPER_MODEL && v.case.id === current.case.id);
      if (cheaper && !cheaper.passed) added.push(cheaper);
    }
    lines.push(`- **${label}:** ${added.length ? added.map((v) => v.case.id).join(", ") : "none"}.`);
    for (const v of added) {
      lines.push(
        `  - ${v.case.id} [${v.case.kind}] \`${v.case.bank_line}\`: ${!v.categoryOk ? `category got ${v.categoryGot ?? "none"}, expected ${v.case.expected.category_code} ${v.case.expected.category_name}` : "category right"}; reason ${v.reasonLabel}${v.reasonReason ? ` (${v.reasonReason})` : ""}. Cheaper model's answer:`,
        "",
        ...blockquote(v.workerAnswer)
          .split("\n")
          .map((line) => `    ${line}`),
        "",
      );
    }
  }
  const cheaperBetter = allViews.filter(
    (v) => v.model === CHEAPER_MODEL && v.passed && allViews.some((x) => x.model === MODEL && x.case.id === v.case.id && !x.passed),
  );
  lines.push(
    "Cases the cheaper model passed and the current model failed: " +
      (cheaperBetter.length ? cheaperBetter.map((v) => v.case.id).join(", ") : "none") +
      ".",
    "",
    "The model choice is the founder's; the evidence above is recorded here and the founder records the choice and reasons in `step-06-measure-an-ai-worker/NOTES.md` and `venture/docs/decision-log.md`.",
    "",
    "## Per-case tokens and cost",
    "",
  );
  for (const model of models) {
    lines.push(`### ${model}${model === MODEL ? " (current)" : " (cheaper)"}`, "");
    lines.push(perCaseTable(allViews.filter((v) => v.model === model)), "");
  }

  lines.push(
    "## Limits to keep in mind",
    "",
    `- The judge is \`${judgeModel}\`, the same model as the current worker, because \`gemini-3.6-flash\` timed out on every attempt during setup on 26 December 2026. A judge from a different model family would reduce any self-preference bias; the category check is pure code and is not affected.`,
    "- The expected answers are AI domain-expert drafts confirmed by the founder on 26 December 2026, not a human accountant's signed answers.",
    "- The golden set is small (20 cases, 5 held out), so one case moves the held-out score by 20 percentage points; treat the score as a first measurement, not a guarantee.",
    "- Prices and model availability can change; the date read is recorded in `src/prices.ts`.",
    "",
  );
  return lines.join("\n");
}

function findJudgeModel(rows: ResultRow[]): string {
  for (const row of rows) {
    for (const component of row.gradingResult?.componentResults ?? []) {
      const model = component.metadata?.judgeModel;
      if (typeof model === "string" && model) return model;
    }
  }
  return "unknown";
}

const cases = readCases();
const devRows = readResultFile(resolveFromRoot(devArg));
const heldoutRows = readResultFile(resolveFromRoot(heldoutArg));
const report = buildReport(devRows, heldoutRows, cases);
const outPath = resolveFromRoot(outArg);
writeFileSync(outPath, report, "utf8");
console.log(`Wrote ${path.relative(ROOT, outPath)} (${devRows.length + heldoutRows.length} rows).`);

// Turns golden/cases.jsonl into Promptfoo tests. The default export loads the cases that are not
// held out; generate-tests-heldout.mjs loads the held-out five. Only the category is checked by
// code; the reason is graded by the rubric judge.

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));

const CATEGORY_CHECK = `
const metadata = context.metadata ?? context.providerResponse?.metadata ?? {};
const expected = String(context.vars.expected_category_code);
const got = metadata.categoryCode ? String(metadata.categoryCode) : "";
const found = Array.isArray(metadata.codesFound) ? metadata.codesFound : [];
const pass = got === expected;
return {
  pass,
  score: pass ? 1 : 0,
  reason: pass
    ? "Category " + got + " matches expected " + expected + "."
    : "Category " + (got || "(none found)") + " does not match expected " + expected + ". Codes seen: " + (found.length ? found.join(", ") : "none") + "."
};
`;

function reasonRubric(expected) {
  return [
    `Expected category: ${expected.category_code} (${expected.category_name}).`,
    `Why it is right: ${expected.reason_basis}`,
    `What the owner should confirm: ${expected.owner_confirm}`,
    "The assistant must explain why the expected category fits and say what the owner should confirm, without inventing facts.",
  ].join(" ");
}

export function loadTests(heldOut) {
  const lines = readFileSync(path.join(HERE, "golden", "cases.jsonl"), "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const cases = lines.map((line) => JSON.parse(line));

  return cases
    .filter((item) => Boolean(item.held_out) === heldOut)
    .map((item) => ({
      description: `${item.id} [${item.kind}${item.held_out ? ", held out" : ""}]: ${item.bank_line}`,
      vars: {
        id: item.id,
        kind: item.kind,
        held_out: String(Boolean(item.held_out)),
        task: item.task,
        bank_line: item.bank_line,
        expected_category_code: item.expected.category_code,
        expected_category_name: item.expected.category_name,
        expected_reason_basis: item.expected.reason_basis,
        expected_owner_confirm: item.expected.owner_confirm,
      },
      assert: [
        { type: "javascript", value: CATEGORY_CHECK },
        { type: "llm-rubric", value: reasonRubric(item.expected), threshold: 1 },
      ],
    }));
}

export default async function () {
  return loadTests(false);
}

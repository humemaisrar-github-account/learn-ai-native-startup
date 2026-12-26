// Pulls the suggested chart code out of the worker's prose answer. The category check is code,
// not a judge, so this parser must be clear about what it found and when it is unsure.

export interface CategoryPick {
  categoryCode: string | null;
  codesFound: string[];
}

const CHART_CODES = new Set([
  "1500", "3100", "4000", "5000", "5100", "6000", "6100", "6200", "6300", "6400", "6500",
]);

// A four-digit chart code, not part of a longer number or a decimal amount.
const CODE_RE = /(?<!\d)(1500|3100|4000|5000|5100|6000|6100|6200|6300|6400|6500)(?![\d.])/g;

const CATEGORY_NAMES =
  "Sales|Stock purchases|Freight in|Shop rent|Electricity and gas|Staff wages|Packaging and bags|" +
  "Bank and payment charges|Repairs and maintenance|Shop equipment|Owner drawings";

// Patterns that mark the code the answer actually recommends, rather than a code it mentions while
// ruling something out.
const EXPLICIT_PATTERNS = [
  /\*\*(\d{4})\b/,
  /`(\d{4})\b/,
  /(?:category(?:\s+code)?|code)\s*(?:is|:|=|#)?\s*[`*\s]*(\d{4})\b/i,
  new RegExp(`\\b(\\d{4})\\s*\\(\\s*(?:${CATEGORY_NAMES})\\s*\\)`, "i"),
];

export function extractCategoryCode(answer: string | null): CategoryPick {
  const text = answer ?? "";
  const codesFound = [...new Set(text.match(CODE_RE) ?? [])];

  for (const pattern of EXPLICIT_PATTERNS) {
    const match = text.match(pattern);
    const code = match?.[1];
    if (code && CHART_CODES.has(code)) return { categoryCode: code, codesFound };
  }

  return { categoryCode: codesFound.length === 1 ? codesFound[0]! : null, codesFound };
}

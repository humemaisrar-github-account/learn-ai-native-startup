// Matches one bank line to a recorded transaction, following SPEC.md.
// Amounts are signed (purchase/payment positive, refund negative); dates are ISO ("YYYY-MM-DD").

export interface BankLine {
  amount: number;
  date: string;
  currency: string;
  reference?: string;
}

export type MatchResult =
  | { status: "matched"; transaction: BankLine }
  | { status: "no_match" }
  | { status: "ambiguous"; candidates: BankLine[] }
  | { status: "needs_review" };

const MAX_DAYS_APART = 3;
const DAY_MS = 24 * 60 * 60 * 1000;

// Returns whole days since 1970, or null when the date is not a real ISO date ("YYYY-MM-DD").
function dayNumber(isoDate: string): number | null {
  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (parts === null) return null;
  const [, yearText, monthText, dayText] = parts;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const ms = Date.UTC(year, month - 1, day);
  const parsed = new Date(ms);
  const isRealDate =
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day;
  return isRealDate ? ms / DAY_MS : null;
}

function isCandidate(bankLine: BankLine, transaction: BankLine): boolean {
  if (transaction.amount !== bankLine.amount) return false;
  if (transaction.currency !== bankLine.currency) return false;
  const bankDay = dayNumber(bankLine.date);
  const transactionDay = dayNumber(transaction.date);
  if (bankDay === null || transactionDay === null) return false;
  if (Math.abs(bankDay - transactionDay) > MAX_DAYS_APART) return false;
  if (bankLine.reference !== undefined && transaction.reference !== bankLine.reference) return false;
  return true;
}

export function matchBankLine(bankLine: BankLine, transactions: BankLine[]): MatchResult {
  // Mixed currencies do not identify the business currency, so require human review.
  const currencies = new Set(transactions.map((transaction) => transaction.currency));
  if (currencies.size > 1) {
    return { status: "needs_review" };
  }

  // A single recorded currency is the business currency for this input.
  const [businessCurrency] = currencies;
  if (businessCurrency !== undefined && businessCurrency !== bankLine.currency) {
    return { status: "needs_review" };
  }

  const candidates = transactions.filter((transaction) => isCandidate(bankLine, transaction));
  const [only] = candidates;

  if (only === undefined) return { status: "no_match" };
  if (candidates.length > 1) return { status: "ambiguous", candidates };
  return { status: "matched", transaction: only };
}

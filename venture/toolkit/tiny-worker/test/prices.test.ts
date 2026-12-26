import { describe, expect, it } from "vitest";
import { CHEAPER_MODEL, costOf, MODEL, PRICES_READ_ON, type CallTokens } from "../src/prices.js";

describe("the price table", () => {
  it("records the date the prices were read", () => {
    expect(PRICES_READ_ON).toBe("2026-12-26");
  });

  it("prices the current model at its paid standard rates", () => {
    const tokens: CallTokens = { inputTokens: 1_000_000, outputTokens: 1_000_000, thoughtTokens: 0 };
    expect(MODEL).toBe("gemini-3.5-flash-lite");
    expect(costOf(tokens, "2026-12-26")).toBeCloseTo(0.3 + 2.5, 10);
  });

  it("prices the cheaper model at its own paid standard rates", () => {
    const tokens: CallTokens = { inputTokens: 1_000_000, outputTokens: 1_000_000, thoughtTokens: 0 };
    expect(CHEAPER_MODEL).toBe("gemini-3.1-flash-lite");
    expect(costOf(tokens, "2026-12-26", CHEAPER_MODEL)).toBeCloseTo(0.25 + 1.5, 10);
  });

  it("bills thinking tokens at the output price", () => {
    const tokens: CallTokens = { inputTokens: 0, outputTokens: 0, thoughtTokens: 1_000_000 };
    expect(costOf(tokens, "2026-12-26")).toBeCloseTo(2.5, 10);
  });

  it("fails loudly for a model with no recorded price", () => {
    const tokens: CallTokens = { inputTokens: 10, outputTokens: 10, thoughtTokens: 0 };
    expect(() => costOf(tokens, "2026-12-26", "gemini-unknown")).toThrow(/No price is recorded/);
  });
});

import { describe, expect, it } from "vitest";
import { extractCategoryCode } from "../src/answer.js";

describe("reading the suggested category code from an answer", () => {
  it("reads the bold code from the step 2 answer style", () => {
    const answer =
      "I suggest categorizing this bank line under **5000 (Stock purchases)**.\n\n" +
      "This matches buying goods to resell. Please confirm with the shop owner.";
    expect(extractCategoryCode(answer)).toEqual({ categoryCode: "5000", codesFound: ["5000"] });
  });

  it("reads a code named after 'category code'", () => {
    expect(extractCategoryCode("Category code: 4000 because customers paid for goods.").categoryCode).toBe("4000");
  });

  it("reads a backticked code after a bold label", () => {
    const answer = "**Category Code:** `5000` (Stock purchases)\n\n**Why:** Flour is bought to resell.";
    expect(extractCategoryCode(answer).categoryCode).toBe("5000");
  });

  it("reads a code followed by its category name", () => {
    expect(extractCategoryCode("Use 1500 (Shop equipment) for the new freezer.").categoryCode).toBe("1500");
  });

  it("prefers the recommended code over one mentioned as a warning", () => {
    const answer = "Use **5100 (Freight in)** for this delivery; do not use 5000 (Stock purchases).";
    expect(extractCategoryCode(answer)).toEqual({ categoryCode: "5100", codesFound: ["5100", "5000"] });
  });

  it("accepts a single bare code", () => {
    expect(extractCategoryCode("5000")).toEqual({ categoryCode: "5000", codesFound: ["5000"] });
  });

  it("returns no code when the answer names none", () => {
    expect(extractCategoryCode("This is a business expense for the shop.")).toEqual({
      categoryCode: null,
      codesFound: [],
    });
  });

  it("returns no code when two codes are mentioned without a clear recommendation", () => {
    expect(extractCategoryCode("It could be 5000 or 5100 depending on what the owner says.")).toEqual({
      categoryCode: null,
      codesFound: ["5000", "5100"],
    });
  });

  it("does not treat a decimal amount as a category code", () => {
    expect(extractCategoryCode("The bill was 5000.00 rupees.")).toEqual({ categoryCode: null, codesFound: [] });
  });

  it("handles a missing answer", () => {
    expect(extractCategoryCode(null)).toEqual({ categoryCode: null, codesFound: [] });
  });
});

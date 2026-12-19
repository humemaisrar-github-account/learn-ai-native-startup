// The worker's one tool: look up a shop's chart of accounts (its list of bookkeeping categories).
// All data here is made up. The categories are a draft from my AI domain expert, not checked by
// an accountant: a qualified professional checks anything a customer relies on.

// What the model must send when it asks for the tool. Typed, so a wrong call fails loudly.
export interface LookupCategoriesInput {
  shopId: string;
}

export interface Category {
  code: string;
  name: string;
  type: "income" | "cost_of_sales" | "expense" | "asset" | "equity";
  useFor: string; // When to use it, so the model can match a bank line to it.
}

// The tool as the model sees it: a clear name, a description saying what it does and when to
// use it, and a JSON Schema for its input. Vague descriptions make models skip the tool and guess.
export const lookupCategoriesTool = {
  type: "function" as const,
  name: "lookupCategories",
  description:
    "Returns the chart of accounts (the bookkeeping categories) of one shop, each with a code, " +
    "a type and when to use it. Call it before suggesting a category for any bank line, because " +
    "every shop has its own list and you must only suggest a code from it.",
  parameters: {
    type: "object",
    properties: {
      shopId: { type: "string", description: "The shop's ID, for example 'corner-kiryana-store'." },
    },
    required: ["shopId"],
  },
};

// One made-up neighbourhood grocery (kiryana) shop.
const CHARTS: Record<string, Category[]> = {
  "corner-kiryana-store": [
    { code: "4000", name: "Sales", type: "income", useFor: "Money received from customers for goods sold." },
    { code: "5000", name: "Stock purchases", type: "cost_of_sales", useFor: "Goods bought to resell: rice, flour, sugar, oil, pulses, packaged food from wholesalers." },
    { code: "5100", name: "Freight in", type: "cost_of_sales", useFor: "Transport paid to bring stock to the shop." },
    { code: "6000", name: "Shop rent", type: "expense", useFor: "Monthly rent for the shop premises." },
    { code: "6100", name: "Electricity and gas", type: "expense", useFor: "Utility bills for the shop." },
    { code: "6200", name: "Staff wages", type: "expense", useFor: "Pay for helpers and salespeople." },
    { code: "6300", name: "Packaging and bags", type: "expense", useFor: "Shopping bags, wrapping and packing material used for customers." },
    { code: "6400", name: "Bank and payment charges", type: "expense", useFor: "Bank fees and card or wallet payment charges." },
    { code: "6500", name: "Repairs and maintenance", type: "expense", useFor: "Fixing the fridge, shelves, scale or shop fittings." },
    { code: "1500", name: "Shop equipment", type: "asset", useFor: "Buying a new fridge, freezer, scale or shelving that lasts years." },
    { code: "3100", name: "Owner drawings", type: "equity", useFor: "Money the owner takes out for personal use." },
  ],
};

// The function your code runs when the model asks. It returns data, or an error the model can read.
export function lookupCategories(input: LookupCategoriesInput): { shopId: string; categories: Category[] } | { error: string } {
  if (typeof input?.shopId !== "string") return { error: "shopId must be a string." };
  const categories = CHARTS[input.shopId];
  if (!categories) return { error: `No shop with ID '${input.shopId}'.` };
  return { shopId: input.shopId, categories };
}

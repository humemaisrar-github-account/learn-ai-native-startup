import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

it("responds at /hello", async () => {
	const response = await exports.default.fetch("https://example.com/hello");
	expect(response.status).toBe(200);
	expect(await response.text()).toBe("Hello from the Ledger Desk toolkit!");
});

it("keeps two companies' counters apart", async () => {
	const suffix = crypto.randomUUID();
	const companyA = `shop-a-${suffix}`;
	const companyB = `shop-b-${suffix}`;

	const a1 = await exports.default.fetch(`https://example.com/count/${companyA}`);
	expect(await a1.json()).toEqual({ name: `company:${companyA}`, count: 1 });

	const a2 = await exports.default.fetch(`https://example.com/count/${companyA}`);
	expect(await a2.json()).toEqual({ name: `company:${companyA}`, count: 2 });

	const b1 = await exports.default.fetch(`https://example.com/count/${companyB}`);
	expect(await b1.json()).toEqual({ name: `company:${companyB}`, count: 1 });

	const b2 = await exports.default.fetch(`https://example.com/count/${companyB}`);
	expect(await b2.json()).toEqual({ name: `company:${companyB}`, count: 2 });
});

it("returns only company A's rows when queried as company A", async () => {
	const response = await exports.default.fetch("https://example.com/rows", {
		headers: { "x-test-company": "shop-alpha" },
	});
	expect(response.status).toBe(200);
	expect(await response.json()).toEqual([
		{ company_id: "shop-alpha", body: "First made-up note for shop alpha." },
		{ company_id: "shop-alpha", body: "Second made-up note for shop alpha." },
	]);
});

it("returns nothing when company A asks for company B's rows", async () => {
	const response = await exports.default.fetch("https://example.com/rows?company_id=shop-beta", {
		headers: { "x-test-company": "shop-alpha" },
	});
	expect(response.status).toBe(200);
	expect(await response.json()).toEqual([]);
});

it("returns nothing when no company is set", async () => {
	const response = await exports.default.fetch("https://example.com/rows");
	expect(response.status).toBe(200);
	expect(await response.json()).toEqual([]);
});

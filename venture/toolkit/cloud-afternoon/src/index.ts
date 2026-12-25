import { neon } from "@neondatabase/serverless";
import { DurableObject } from "cloudflare:workers";

type NoteRow = {
	company_id: string;
	body: string;
};

function toNoteRows(value: unknown): Array<NoteRow> {
	if (!Array.isArray(value)) {
		throw new Error("Expected an array of note rows");
	}
	return value.map((row: unknown) => {
		if (
			typeof row !== "object" ||
			row === null ||
			!("company_id" in row) ||
			typeof row.company_id !== "string" ||
			!("body" in row) ||
			typeof row.body !== "string"
		) {
			throw new Error("Unexpected note row shape");
		}
		return { company_id: row.company_id, body: row.body };
	});
}

async function readNotes(
	connectionString: string,
	company: string | null,
	requestedCompany: string | null,
): Promise<Array<NoteRow>> {
	const sql = neon(connectionString);
	const listNotes =
		requestedCompany === null
			? sql`select company_id, body from public.notes order by company_id, body`
			: sql`select company_id, body from public.notes where company_id = ${requestedCompany} order by company_id, body`;
	const results = await sql.transaction(
		company === null
			? [listNotes]
			: [sql`select set_config('app.company_id', ${company}, true)`, listNotes],
	);
	return toNoteRows(results.at(-1));
}

export class Counter extends DurableObject<Env> {
	constructor(ctx: DurableObjectState, env: Env) {
		super(ctx, env);
	}

	async increment(): Promise<number> {
		const current = (await this.ctx.storage.get<number>("count")) ?? 0;
		const next = current + 1;
		await this.ctx.storage.put("count", next);
		return next;
	}
}

export default {
	async fetch(request, env, ctx): Promise<Response> {
		const url = new URL(request.url);

		if (url.pathname === "/hello") {
			return new Response("Hello from the Ledger Desk toolkit!");
		}

		const countMatch = url.pathname.match(/^\/count\/([^/]+)$/);
		if (countMatch) {
			const company = decodeURIComponent(countMatch[1]);
			const name = `company:${company}`;
			const id = ctx.exports.Counter.idFromName(name);
			const stub = ctx.exports.Counter.get(id);
			const count = await stub.increment();
			return Response.json({ name, count });
		}

		if (url.pathname === "/rows") {
			const company = request.headers.get("x-test-company");
			const requestedCompany = url.searchParams.get("company_id");
			const rows = await readNotes(env.NEON_DATABASE_URL, company, requestedCompany);
			return Response.json(rows);
		}

		return new Response("Not found", { status: 404 });
	},
} satisfies ExportedHandler<Env>;

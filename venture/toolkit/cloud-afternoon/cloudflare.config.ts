import { bindings, defineConfig, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "ledger-desk-toolkit",
		compatibilityDate: "2026-12-19",
		entrypoint,
		env: {
			NEON_DATABASE_URL: bindings.secret(),
		},
		exports: {
			Counter: exports.durableObject({ storage: "sqlite" }),
		},
		observability: {
			enabled: true,
			logs: { enabled: true },
			traces: { enabled: true, headSamplingRate: 0.05 },
			issues: { enabled: true },
		},
	},
});

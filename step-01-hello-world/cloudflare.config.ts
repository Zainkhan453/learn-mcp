import { defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		// Each step deploys as its own Worker, so earlier steps stay live while graded.
		name: "learn-mcp-step-01",
		// Today's date in UTC when this step was created.
		compatibilityDate: "2026-12-24",
		entrypoint,
		// Logs are kept so we can debug the deployed server. Traces and Issues are
		// left off to stay inside the free plan.
		observability: {
			enabled: true,
			logs: { enabled: true },
		},
	},
});

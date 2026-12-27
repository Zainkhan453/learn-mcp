// Step 01: the smallest useful remote MCP server for Stockroom.
// It answers MCP requests at /mcp over Streamable HTTP and offers two tools.
import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

// The factory builds a brand-new MCP server for every request.
// Nothing about one request is kept here, so no caller can ever see another
// caller's data, and any copy of the Worker can answer any request.
function createServer(): McpServer {
	const server = new McpServer({ name: "learn-mcp-step-01", version: "1.0.0" });

	server.registerTool(
		"greet",
		{
			title: "Greet someone",
			description:
				"Say hello to a person by name. Use this when the user asks you to greet or welcome someone.",
			inputSchema: z.object({
				name: z.string().trim().min(1).max(100).describe("The name of the person to greet, for example Ayesha."),
			}),
			outputSchema: z.object({ greeting: z.string() }),
			annotations: { readOnlyHint: true, openWorldHint: false },
		},
		async ({ name }) => {
			const output = { greeting: `Hello, ${name}! Welcome to Stockroom.` };
			// A short text for the model and people, plus the same data as structured content.
			return { content: [{ type: "text", text: output.greeting }], structuredContent: output };
		},
	);

	server.registerTool(
		"get_time",
		{
			title: "Get the current time",
			description:
				"Get the current date and time. Pass an IANA timezone such as Asia/Karachi or Europe/London; without one, the time is given in UTC.",
			inputSchema: z.object({
				timezone: z
					.string()
					.max(64)
					.optional()
					.describe("An IANA timezone name, for example Asia/Karachi. Leave it out for UTC."),
			}),
			outputSchema: z.object({ timezone: z.string(), time: z.string(), iso: z.string() }),
			annotations: { readOnlyHint: true, openWorldHint: false },
		},
		async ({ timezone }) => {
			const zone = timezone?.trim() || "UTC";
			const now = new Date();
			let time: string;
			try {
				time = now.toLocaleString("en-GB", { timeZone: zone, dateStyle: "full", timeStyle: "long" });
			} catch {
				// An unknown zone throws a RangeError. Return a clear error the model can recover from.
				return {
					isError: true,
					content: [
						{
							type: "text",
							text: `Unknown timezone "${zone}". Use an IANA name such as Asia/Karachi, or leave it out for UTC.`,
						},
					],
				};
			}
			const output = { timezone: zone, time, iso: now.toISOString() };
			return { content: [{ type: "text", text: `It is ${time} (${zone}).` }], structuredContent: output };
		},
	);

	return server;
}

// The handler is created once, when the Worker starts. It holds no request data:
// on every request it calls createServer() to get a fresh server.
const handler = createMcpHandler(createServer, { route: "/mcp" });

export default {
	fetch(request, env, ctx): Promise<Response> {
		return handler(request, env, ctx);
	},
} satisfies ExportedHandler;

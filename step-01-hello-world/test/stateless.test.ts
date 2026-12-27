// Proves the server keeps no state between requests: 20 greet calls sent at
// the same time must each get back their own name, never someone else's.
import { exports } from "cloudflare:workers";
import { expect, it } from "vitest";

const PROTOCOL_VERSION = "2026-07-28";

// One MCP tools/call request, sent as JSON-RPC over HTTP POST to /mcp.
async function callGreet(id: number, name: string): Promise<unknown> {
	const response = await exports.default.fetch("https://example.com/mcp", {
		method: "POST",
		headers: {
			"content-type": "application/json",
			accept: "application/json, text/event-stream",
			"mcp-protocol-version": PROTOCOL_VERSION,
			// The 2026-07-28 spec repeats the method and tool name in headers, so
			// gateways can route a request without reading its body.
			"mcp-method": "tools/call",
			"mcp-name": "greet",
		},
		body: JSON.stringify({
			jsonrpc: "2.0",
			id,
			method: "tools/call",
			params: {
				name: "greet",
				arguments: { name },
				// Since 2026-07-28 there is no handshake: each request says which
				// protocol version and client it comes from.
				_meta: {
					"io.modelcontextprotocol/protocolVersion": PROTOCOL_VERSION,
					"io.modelcontextprotocol/clientInfo": { name: "stateless-test", version: "1.0.0" },
					"io.modelcontextprotocol/clientCapabilities": {},
				},
			},
		}),
	});
	const text = await response.text();
	expect(response.status, text).toBe(200);
	// The server may answer as plain JSON or as one Server-Sent Events message.
	const json = text.trimStart().startsWith("{")
		? text
		: (text.split("\n").find((line) => line.startsWith("data:")) ?? "").slice(5);
	return JSON.parse(json);
}

it("answers 20 concurrent greet calls, each with its own name", async () => {
	const names = Array.from({ length: 20 }, (_, i) => `Customer ${i + 1}`);
	const replies = await Promise.all(names.map((name, i) => callGreet(i + 1, name)));

	replies.forEach((reply, i) => {
		expect(reply).toMatchObject({
			id: i + 1,
			result: { structuredContent: { greeting: `Hello, ${names[i]}! Welcome to Stockroom.` } },
		});
	});
});

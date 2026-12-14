#!/usr/bin/env node
/**
 * `approvalmax-mcp-server`: the ApprovalMax MCP server on stdio.
 * `approvalmax-mcp-server auth`: the one-time consent (auth.ts).
 *
 * stdout carries the protocol, so everything else goes to stderr.
 */
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { runApprovalMaxAuth } from "./auth.js";
import { createApprovalMaxServer } from "./server.js";
import { createStandaloneApprovalMaxHost } from "./standalone-host.js";

const [command, ...rest] = process.argv.slice(2);

if (command === "auth") {
  process.exitCode = await runApprovalMaxAuth(rest);
} else if (command === undefined) {
  try {
    const server = createApprovalMaxServer(createStandaloneApprovalMaxHost());
    await server.connect(new StdioServerTransport());
  } catch (err) {
    console.error(`approvalmax-mcp-server could not start: ${(err as Error).message}`);
    process.exitCode = 1;
  }
} else {
  console.error("Usage: approvalmax-mcp-server          run the MCP server on stdio\n       approvalmax-mcp-server auth     connect an ApprovalMax connection (one-time consent)");
  process.exitCode = 1;
}

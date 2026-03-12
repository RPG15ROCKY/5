import type { Metadata } from "next";
import { McpIntegration } from "./mcp-integration";

export const metadata: Metadata = {
    title: "MCP (Model Context Protocol) integration — Untitled UI",
    description:
        "Connect Untitled UI to Claude Code or Cursor via MCP server. Access and compose React components directly from your AI assistant with natural language.",
};

export default function Page() {
    return <McpIntegration />;
}

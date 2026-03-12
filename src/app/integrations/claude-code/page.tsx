import type { Metadata } from "next";
import { ClaudeCodeIntegration } from "./claude-code-integration";

export const metadata: Metadata = {
    title: "Claude Code integration — Untitled UI",
    description:
        "Set up an Untitled UI React with Claude Code in seconds. Our starter kits include providers, routing, and everything you need to get started.",
};

export default function Page() {
    return <ClaudeCodeIntegration />;
}

"use client";

import { CodeBlock } from "@/components/docs/code-tabs";
import { Divider } from "@/components/docs/divider";
import { FileCard } from "@/components/docs/file-card";
import { Tabs, TabList, TabPanel } from "@/components/application/tabs/tabs";

const InlineCode = ({ children }: { children: string }) => (
    <code className="rounded bg-secondary px-1.5 py-0.5 text-sm font-medium text-secondary">{children}</code>
);

const DocCodeBlock = ({ children }: { children: string }) => (
    <div className="my-3 overflow-hidden rounded-xl border border-secondary">
        <div className="bg-secondary">
            <CodeBlock>{children}</CodeBlock>
        </div>
    </div>
);

const ApiKeyFileCard = () => (
    <div className="mt-5">
        <FileCard
            type="token"
            title="Untitled UI React – API key"
            subtitle="Configure your MCP server with your API key:"
            noAccessSubtitle="Upgrade to Untitled UI React PRO to access PRO components."
        />
    </div>
);

const tabItems = [
    { id: "claude", label: "Claude Code", children: "Claude Code" },
    { id: "cursor", label: "Cursor", children: "Cursor" },
    { id: "codex", label: "Codex", children: "Codex" },
    { id: "gemini", label: "Gemini CLI", children: "Gemini CLI" },
    { id: "opencode", label: "OpenCode", children: "OpenCode" },
];

const UsageExamples = () => (
    <DocCodeBlock>
        {`"Add a button component to my project"
"Build a dashboard with sidebar navigation"
"Create a pricing page with three tiers"
"Add a modal to confirm deleting a user"`}
    </DocCodeBlock>
);

export const McpIntegration = () => {
    return (
        <div className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24">
            {/* Header */}
            <div className="flex flex-col gap-4">
                <h1 className="text-display-sm font-semibold text-primary md:text-display-md">
                    MCP (Model Context Protocol) integration
                </h1>
                <p className="text-lg text-tertiary">
                    Connect Untitled UI to Claude Code or Cursor via MCP server. Access and compose React components
                    directly from your AI assistant with natural language.
                </p>
            </div>

            <Divider />

            {/* Overview */}
            <section className="flex flex-col gap-4">
                <h2 className="text-display-xs font-semibold text-primary">Overview</h2>
                <p className="text-md text-tertiary">
                    The Untitled UI MCP server enables AI assistants like Claude Code and Cursor to directly access our
                    component library. Instead of copying and pasting components manually, your AI assistant can browse,
                    search, and install components for you using natural language.
                </p>

                <h3 className="mt-2 text-lg font-semibold text-primary">What you can do</h3>
                <ul className="flex flex-col gap-2 text-md text-tertiary">
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Ask Claude to &quot;add a button component to my project&quot;
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Request &quot;create a dashboard layout with sidebar navigation&quot;
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Get complete page templates: &quot;build a landing page with hero and pricing sections&quot;
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Search components: &quot;find components for data visualization&quot;
                    </li>
                </ul>
            </section>

            <Divider />

            {/* Prerequisites */}
            <section className="flex flex-col gap-4">
                <h2 className="text-display-xs font-semibold text-primary">Prerequisites</h2>
                <p className="text-md text-tertiary">Before integrating the MCP server, ensure you have:</p>
                <ul className="flex flex-col gap-2 text-md text-tertiary">
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        <span>
                            <a href="https://docs.anthropic.com/en/docs/claude-code/setup" target="_blank" rel="noopener noreferrer" className="font-medium text-brand-secondary underline decoration-brand-secondary/30 underline-offset-2 hover:decoration-brand-secondary">Claude Code</a>,{" "}
                            <a href="https://cursor.com" target="_blank" rel="noopener noreferrer" className="font-medium text-brand-secondary underline decoration-brand-secondary/30 underline-offset-2 hover:decoration-brand-secondary">Cursor</a>,{" "}
                            <a href="https://developers.openai.com/codex" target="_blank" rel="noopener noreferrer" className="font-medium text-brand-secondary underline decoration-brand-secondary/30 underline-offset-2 hover:decoration-brand-secondary">Codex</a>,{" "}
                            <a href="https://github.com/google-gemini/gemini-cli" target="_blank" rel="noopener noreferrer" className="font-medium text-brand-secondary underline decoration-brand-secondary/30 underline-offset-2 hover:decoration-brand-secondary">Gemini CLI</a>, or{" "}
                            <a href="https://opencode.ai" target="_blank" rel="noopener noreferrer" className="font-medium text-brand-secondary underline decoration-brand-secondary/30 underline-offset-2 hover:decoration-brand-secondary">OpenCode</a> installed
                        </span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        A project initialized with the Untitled UI CLI (<InlineCode>npx untitledui init</InlineCode>)
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Node.js 18+ installed
                    </li>
                </ul>
                <p className="text-md text-tertiary">
                    <strong className="font-semibold text-primary">Note:</strong> Free components work without a need
                    for authentication. For PRO components, you&apos;ll need an{" "}
                    <a
                        href="https://www.untitledui.com/buy/react"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-brand-secondary underline decoration-brand-secondary/30 underline-offset-2 hover:decoration-brand-secondary"
                    >
                        Untitled UI PRO subscription
                    </a>
                    .
                </p>
            </section>

            <Divider />

            {/* How it works */}
            <section className="flex flex-col gap-4">
                <h2 className="text-display-xs font-semibold text-primary">How it works</h2>
                <p className="text-md text-tertiary">
                    The MCP server helps your AI assistant discover and install components:
                </p>
                <ol className="flex flex-col gap-2 text-md text-tertiary">
                    <li className="flex items-start gap-3">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-secondary text-xs font-semibold text-white">1</span>
                        <span><strong className="font-semibold text-primary">You ask</strong> for a component or page template in natural language</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-secondary text-xs font-semibold text-white">2</span>
                        <span><strong className="font-semibold text-primary">AI searches</strong> the Untitled UI library using MCP tools</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-secondary text-xs font-semibold text-white">3</span>
                        <span><strong className="font-semibold text-primary">AI receives</strong> a CLI command to install the component</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-secondary text-xs font-semibold text-white">4</span>
                        <span><strong className="font-semibold text-primary">AI runs</strong> the command in your terminal</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-secondary text-xs font-semibold text-white">5</span>
                        <span><strong className="font-semibold text-primary">Component is installed</strong> with all dependencies automatically</span>
                    </li>
                </ol>
                <p className="text-md text-tertiary">
                    This approach saves tokens and ensures components are installed correctly with proper dependencies
                    and file structure.
                </p>
            </section>

            <Divider />

            {/* Authentication options */}
            <section className="flex flex-col gap-4">
                <h2 className="text-display-xs font-semibold text-primary">Authentication options</h2>
                <p className="text-md text-tertiary">
                    The Untitled UI MCP server supports three authentication methods:
                </p>

                <h3 className="mt-2 text-lg font-semibold text-primary">Option 1: OAuth (recommended)</h3>
                <p className="text-md text-tertiary">
                    Our MCP server supports OAuth 2.1 with PKCE for secure authentication. MCP clients that support
                    OAuth (like Claude Code) will automatically handle the login flow.
                </p>
                <DocCodeBlock>
                    {`claude mcp add untitledui --transport http https://www.untitledui.com/react/api/mcp`}
                </DocCodeBlock>
                <p className="text-md text-tertiary">When using OAuth:</p>
                <ol className="flex flex-col gap-1 pl-5 text-md text-tertiary list-decimal">
                    <li>Add the MCP server without any authentication headers</li>
                    <li>When you access PRO components, you&apos;ll be prompted to log in via browser</li>
                    <li>After authentication, your session persists automatically</li>
                </ol>
                <p className="text-md text-tertiary">This is the recommended approach as it:</p>
                <ul className="flex flex-col gap-1 text-md text-tertiary">
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Doesn&apos;t require managing API keys
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Automatically refreshes your session
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Works seamlessly with Claude Code&apos;s OAuth support
                    </li>
                </ul>

                <h3 className="mt-4 text-lg font-semibold text-primary">Option 2: API key header</h3>
                <p className="text-md text-tertiary">
                    For clients that don&apos;t support OAuth, you can use your API key directly:
                </p>
                <DocCodeBlock>
                    {`claude mcp add --transport http untitledui https://www.untitledui.com/react/api/mcp --header "Authorization: Bearer YOUR_API_KEY"`}
                </DocCodeBlock>
                <p className="text-md text-tertiary">
                    Replace <InlineCode>YOUR_API_KEY</InlineCode> with your actual API key:
                </p>
                <ApiKeyFileCard />

                <h3 className="mt-4 text-lg font-semibold text-primary">
                    Option 3: No authentication (free components only)
                </h3>
                <p className="text-md text-tertiary">For free components only, no authentication is required:</p>
                <DocCodeBlock>
                    {`claude mcp add --transport http untitledui https://www.untitledui.com/react/api/mcp`}
                </DocCodeBlock>
            </section>

            <Divider />

            {/* Integration setup */}
            <section className="flex flex-col gap-4">
                <h2 className="text-display-xs font-semibold text-primary">Integration setup</h2>
                <p className="text-md text-tertiary">
                    Choose your AI assistant below and follow the steps to connect the Untitled UI MCP server.
                </p>

                <Tabs className="mt-4 w-full">
                    <TabList type="underline" items={tabItems} />

                    {/* Claude Code tab */}
                    <TabPanel id="claude" className="mt-6">
                        <div className="flex flex-col gap-4">
                            <h3 className="text-lg font-semibold text-primary">Quick start</h3>
                            <p className="text-md text-tertiary">Add the Untitled UI MCP server:</p>
                            <DocCodeBlock>
                                {`claude mcp add --transport http untitledui https://www.untitledui.com/react/api/mcp`}
                            </DocCodeBlock>
                            <p className="text-md text-tertiary">
                                Claude Code will automatically use OAuth for PRO component access. When you first
                                request a PRO component, you&apos;ll be prompted to authenticate via your browser.
                            </p>

                            <h3 className="mt-4 text-lg font-semibold text-primary">With API key (alternative)</h3>
                            <p className="text-md text-tertiary">
                                If you prefer using an API key instead of OAuth:
                            </p>
                            <DocCodeBlock>
                                {`claude mcp add --transport http untitledui https://www.untitledui.com/react/api/mcp --header "Authorization: Bearer YOUR_API_KEY"`}
                            </DocCodeBlock>
                            <p className="text-md text-tertiary">
                                Replace <InlineCode>YOUR_API_KEY</InlineCode> with your actual API key:
                            </p>
                            <ApiKeyFileCard />

                            <h3 className="mt-4 text-lg font-semibold text-primary">Manual configuration</h3>
                            <p className="text-md text-tertiary">
                                Create or edit <InlineCode>~/.claude.json</InlineCode>:
                            </p>
                            <DocCodeBlock>
                                {`{
  "mcpServers": {
    "untitledui": {
      "type": "http",
      "url": "https://www.untitledui.com/react/api/mcp"
    }
  }
}`}
                            </DocCodeBlock>
                            <p className="text-md text-tertiary">
                                With API key for PRO access (alternative to OAuth):
                            </p>
                            <DocCodeBlock>
                                {`{
  "mcpServers": {
    "untitledui": {
      "type": "http",
      "url": "https://www.untitledui.com/react/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_API_KEY"
      }
    }
  }
}`}
                            </DocCodeBlock>
                            <p className="text-md text-tertiary">
                                Replace <InlineCode>YOUR_API_KEY</InlineCode> with your actual API key:
                            </p>
                            <ApiKeyFileCard />

                            <h3 className="mt-4 text-lg font-semibold text-primary">Verify connection</h3>
                            <p className="text-md text-tertiary">Check that the MCP server is connected:</p>
                            <DocCodeBlock>{`claude mcp list`}</DocCodeBlock>
                            <p className="text-md text-tertiary">
                                You can also verify inside a Claude Code session by typing{" "}
                                <InlineCode>/mcp</InlineCode> to see the connection status of all configured servers.
                            </p>

                            <h3 className="mt-4 text-lg font-semibold text-primary">Start using</h3>
                            <p className="text-md text-tertiary">
                                Now you can interact with Untitled UI components naturally:
                            </p>
                            <UsageExamples />
                        </div>
                    </TabPanel>

                    {/* Cursor tab */}
                    <TabPanel id="cursor" className="mt-6">
                        <div className="flex flex-col gap-4">
                            <h3 className="text-lg font-semibold text-primary">Quick start</h3>
                            <p className="text-md text-tertiary">
                                Create a <InlineCode>.cursor/mcp.json</InlineCode> file in your project root:
                            </p>
                            <DocCodeBlock>
                                {`{
  "mcpServers": {
    "untitledui": {
      "url": "https://www.untitledui.com/react/api/mcp"
    }
  }
}`}
                            </DocCodeBlock>

                            <h3 className="mt-4 text-lg font-semibold text-primary">
                                With API key (PRO components)
                            </h3>
                            <p className="text-md text-tertiary">For PRO access, add your API key:</p>
                            <DocCodeBlock>
                                {`{
  "mcpServers": {
    "untitledui": {
      "url": "https://www.untitledui.com/react/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_API_KEY"
      }
    }
  }
}`}
                            </DocCodeBlock>
                            <p className="text-md text-tertiary">
                                Replace <InlineCode>YOUR_API_KEY</InlineCode> with your actual API key:
                            </p>
                            <ApiKeyFileCard />

                            <h3 className="mt-4 text-lg font-semibold text-primary">Verify connection</h3>
                            <p className="text-md text-tertiary">
                                Restart Cursor to load the new MCP configuration. Then verify the server is connected
                                by opening the Command Palette (<InlineCode>Cmd+Shift+P</InlineCode> /{" "}
                                <InlineCode>Ctrl+Shift+P</InlineCode>) and running{" "}
                                <strong className="font-semibold text-primary">&quot;MCP: List Servers&quot;</strong>.
                                The Untitled UI server should show a green connected status.
                            </p>

                            <h3 className="mt-4 text-lg font-semibold text-primary">Start using</h3>
                            <p className="text-md text-tertiary">
                                Open Cursor&apos;s AI chat and start asking for components:
                            </p>
                            <UsageExamples />
                        </div>
                    </TabPanel>

                    {/* Codex tab */}
                    <TabPanel id="codex" className="mt-6">
                        <div className="flex flex-col gap-4">
                            <h3 className="text-lg font-semibold text-primary">Quick start</h3>
                            <p className="text-md text-tertiary">
                                Add the Untitled UI MCP server using the Codex CLI:
                            </p>
                            <DocCodeBlock>
                                {`codex mcp add untitledui --transport http --url https://www.untitledui.com/react/api/mcp`}
                            </DocCodeBlock>
                            <p className="text-md text-tertiary">For PRO component access via OAuth, run:</p>
                            <DocCodeBlock>{`codex mcp login untitledui`}</DocCodeBlock>
                            <p className="text-md text-tertiary">
                                This will open your browser to authenticate. After logging in, your session persists
                                automatically.
                            </p>

                            <h3 className="mt-4 text-lg font-semibold text-primary">With API key (alternative)</h3>
                            <p className="text-md text-tertiary">
                                If you prefer using an API key instead of OAuth:
                            </p>
                            <DocCodeBlock>
                                {`codex mcp add untitledui --transport http --url https://www.untitledui.com/react/api/mcp --header "Authorization: Bearer YOUR_API_KEY"`}
                            </DocCodeBlock>
                            <p className="text-md text-tertiary">
                                Replace <InlineCode>YOUR_API_KEY</InlineCode> with your actual API key:
                            </p>
                            <ApiKeyFileCard />

                            <h3 className="mt-4 text-lg font-semibold text-primary">Manual configuration</h3>
                            <p className="text-md text-tertiary">
                                Create or edit <InlineCode>~/.codex/config.toml</InlineCode> (global) or{" "}
                                <InlineCode>.codex/config.toml</InlineCode> (project-specific):
                            </p>
                            <DocCodeBlock>
                                {`[mcp_servers.untitledui]
url = "https://www.untitledui.com/react/api/mcp"`}
                            </DocCodeBlock>
                            <p className="text-md text-tertiary">
                                With API key for PRO access (alternative to OAuth):
                            </p>
                            <DocCodeBlock>
                                {`[mcp_servers.untitledui]
url = "https://www.untitledui.com/react/api/mcp"
http_headers = { "Authorization" = "Bearer YOUR_API_KEY" }`}
                            </DocCodeBlock>

                            <h3 className="mt-4 text-lg font-semibold text-primary">Verify connection</h3>
                            <p className="text-md text-tertiary">
                                Restart Codex to load the new MCP configuration. Then verify inside a Codex session by
                                typing <InlineCode>/mcp</InlineCode> to see your active MCP servers and their
                                connection status.
                            </p>

                            <h3 className="mt-4 text-lg font-semibold text-primary">Start using</h3>
                            <p className="text-md text-tertiary">
                                Start a Codex session and ask for components:
                            </p>
                            <UsageExamples />
                        </div>
                    </TabPanel>

                    {/* Gemini CLI tab */}
                    <TabPanel id="gemini" className="mt-6">
                        <div className="flex flex-col gap-4">
                            <h3 className="text-lg font-semibold text-primary">Quick start (OAuth)</h3>
                            <p className="text-md text-tertiary">
                                Create or edit <InlineCode>~/.gemini/settings.json</InlineCode> (global) or{" "}
                                <InlineCode>.gemini/settings.json</InlineCode> (project-specific):
                            </p>
                            <DocCodeBlock>
                                {`{
  "mcpServers": {
    "untitledui": {
      "httpUrl": "https://www.untitledui.com/react/api/mcp"
    }
  }
}`}
                            </DocCodeBlock>
                            <p className="text-md text-tertiary">
                                When you access PRO components, Gemini CLI will automatically handle OAuth
                                authentication and prompt you to log in via browser.
                            </p>

                            <h3 className="mt-4 text-lg font-semibold text-primary">With API key (alternative)</h3>
                            <p className="text-md text-tertiary">For API key authentication instead of OAuth:</p>
                            <DocCodeBlock>
                                {`{
  "mcpServers": {
    "untitledui": {
      "httpUrl": "https://www.untitledui.com/react/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_API_KEY"
      }
    }
  }
}`}
                            </DocCodeBlock>
                            <p className="text-md text-tertiary">
                                Replace <InlineCode>YOUR_API_KEY</InlineCode> with your actual API key:
                            </p>
                            <ApiKeyFileCard />

                            <h3 className="mt-4 text-lg font-semibold text-primary">Verify connection</h3>
                            <p className="text-md text-tertiary">
                                Restart Gemini CLI to load the new MCP configuration. Then verify inside a Gemini CLI
                                session by typing <InlineCode>/mcp</InlineCode> to see configured servers and their
                                connection status. You can also run <InlineCode>/mcp refresh</InlineCode> to force a
                                reconnection.
                            </p>

                            <h3 className="mt-4 text-lg font-semibold text-primary">Start using</h3>
                            <p className="text-md text-tertiary">
                                Start a Gemini CLI session and ask for components:
                            </p>
                            <UsageExamples />
                        </div>
                    </TabPanel>

                    {/* OpenCode tab */}
                    <TabPanel id="opencode" className="mt-6">
                        <div className="flex flex-col gap-4">
                            <h3 className="text-lg font-semibold text-primary">Quick start</h3>
                            <p className="text-md text-tertiary">
                                Add the Untitled UI MCP server using the OpenCode CLI:
                            </p>
                            <DocCodeBlock>{`opencode mcp add`}</DocCodeBlock>
                            <p className="text-md text-tertiary">
                                When prompted, select <strong className="font-semibold text-primary">remote</strong> as
                                the server type and enter the URL:
                            </p>
                            <DocCodeBlock>{`https://www.untitledui.com/react/api/mcp`}</DocCodeBlock>
                            <p className="text-md text-tertiary">
                                OpenCode will automatically handle OAuth for PRO component access. When you first
                                request a PRO component, you&apos;ll be prompted to authenticate via your browser.
                            </p>

                            <h3 className="mt-4 text-lg font-semibold text-primary">Manual configuration</h3>
                            <p className="text-md text-tertiary">
                                Create or edit <InlineCode>opencode.json</InlineCode> in your project root (or{" "}
                                <InlineCode>~/.config/opencode/opencode.json</InlineCode> for global config):
                            </p>
                            <DocCodeBlock>
                                {`{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "untitledui": {
      "type": "remote",
      "url": "https://www.untitledui.com/react/api/mcp"
    }
  }
}`}
                            </DocCodeBlock>

                            <h3 className="mt-4 text-lg font-semibold text-primary">With API key (alternative)</h3>
                            <p className="text-md text-tertiary">
                                If you prefer using an API key instead of OAuth:
                            </p>
                            <DocCodeBlock>
                                {`{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "untitledui": {
      "type": "remote",
      "url": "https://www.untitledui.com/react/api/mcp",
      "oauth": false,
      "headers": {
        "Authorization": "Bearer YOUR_API_KEY"
      }
    }
  }
}`}
                            </DocCodeBlock>
                            <p className="text-md text-tertiary">
                                Replace <InlineCode>YOUR_API_KEY</InlineCode> with your actual API key:
                            </p>
                            <ApiKeyFileCard />

                            <h3 className="mt-4 text-lg font-semibold text-primary">Verify connection</h3>
                            <p className="text-md text-tertiary">Check that the MCP server is connected:</p>
                            <DocCodeBlock>{`opencode mcp list`}</DocCodeBlock>
                            <p className="text-md text-tertiary">If you run into issues, use the debug command:</p>
                            <DocCodeBlock>{`opencode mcp debug untitledui`}</DocCodeBlock>
                            <p className="text-md text-tertiary">
                                Restart OpenCode to load the new MCP configuration.
                            </p>

                            <h3 className="mt-4 text-lg font-semibold text-primary">Start using</h3>
                            <p className="text-md text-tertiary">
                                Start an OpenCode session and ask for components:
                            </p>
                            <UsageExamples />
                        </div>
                    </TabPanel>
                </Tabs>
            </section>

            <Divider />

            {/* Available tools */}
            <section className="flex flex-col gap-4">
                <h2 className="text-display-xs font-semibold text-primary">Available tools</h2>
                <p className="text-md text-tertiary">
                    The MCP server provides six tools for component management:
                </p>

                <h3 className="mt-2 text-lg font-semibold text-primary">Search and discovery</h3>

                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-3">
                        <p className="text-md text-tertiary">
                            <InlineCode>list_components</InlineCode> — Browse components by category
                        </p>
                        <DocCodeBlock>
                            {`"List all base components"
"Show me marketing components"
"What dashboard components are available?"`}
                        </DocCodeBlock>
                        <p className="text-md text-tertiary">Parameters:</p>
                        <ul className="flex flex-col gap-1 text-md text-tertiary">
                            <li className="flex items-start gap-2">
                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                                <InlineCode>category</InlineCode> — Filter by category: <InlineCode>base</InlineCode>, <InlineCode>application</InlineCode>, <InlineCode>marketing</InlineCode>, <InlineCode>foundations</InlineCode>, <InlineCode>shared-assets</InlineCode>, <InlineCode>examples</InlineCode>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                                <InlineCode>skip</InlineCode> — Number of components to skip for pagination (default: 0)
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                                <InlineCode>limit</InlineCode> — Maximum number of components to return (default: 100)
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                                <InlineCode>key</InlineCode> — API key for authentication
                            </li>
                        </ul>
                        <p className="text-md text-tertiary">
                            The response includes <InlineCode>total</InlineCode>, <InlineCode>skip</InlineCode>,{" "}
                            <InlineCode>limit</InlineCode>, and <InlineCode>has_more</InlineCode> fields for pagination.
                            For example, to get the second page:{" "}
                            <InlineCode>{"list_components({ skip: 100, limit: 100 })"}</InlineCode>.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <p className="text-md text-tertiary">
                            <InlineCode>search_components</InlineCode> — Search by functionality
                        </p>
                        <DocCodeBlock>
                            {`"Find components for forms"
"Search for data visualization components"
"Show me components with navigation"`}
                        </DocCodeBlock>
                        <p className="text-md text-tertiary">Parameters:</p>
                        <ul className="flex flex-col gap-1 text-md text-tertiary">
                            <li className="flex items-start gap-2">
                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                                <InlineCode>query</InlineCode> — Search query (required)
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                                <InlineCode>category_filter</InlineCode> — Optional category filter
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                                <InlineCode>limit</InlineCode> — Maximum number of results (default: 20)
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                                <InlineCode>key</InlineCode> — API key for authentication
                            </li>
                        </ul>
                    </div>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-primary">Component installation</h3>
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-3">
                        <p className="text-md text-tertiary">
                            <InlineCode>get_component</InlineCode> — Get and install a single component
                        </p>
                        <DocCodeBlock>
                            {`"Add the Button component to my project"
"Install the Modal component"`}
                        </DocCodeBlock>
                    </div>
                    <div className="flex flex-col gap-3">
                        <p className="text-md text-tertiary">
                            <InlineCode>get_component_bundle</InlineCode> — Install multiple components at once
                        </p>
                        <DocCodeBlock>
                            {`"Add Button, Modal, and Form components"
"Install all components I need for a contact form"`}
                        </DocCodeBlock>
                    </div>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-primary">Page templates</h3>
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-3">
                        <p className="text-md text-tertiary">
                            <InlineCode>get_page_templates</InlineCode> — Browse available page templates (PRO only)
                        </p>
                        <DocCodeBlock>
                            {`"Show me all landing page templates"
"List dashboard templates with sidebar layout"
"What marketing page templates are available?"`}
                        </DocCodeBlock>
                    </div>
                    <div className="flex flex-col gap-3">
                        <p className="text-md text-tertiary">
                            <InlineCode>get_page_template_files</InlineCode> — Install a complete page template (PRO
                            only)
                        </p>
                        <DocCodeBlock>
                            {`"Install the landing page template 01"
"Add the dashboard template to my project"`}
                        </DocCodeBlock>
                    </div>
                </div>
            </section>

            <Divider />

            {/* Example workflows */}
            <section className="flex flex-col gap-4">
                <h2 className="text-display-xs font-semibold text-primary">Example workflows</h2>

                <h3 className="mt-2 text-lg font-semibold text-primary">Building a dashboard</h3>
                <DocCodeBlock>
                    {`User: "I need to build a dashboard with sidebar navigation and a data table"

AI Assistant: Let me find the right template for you.
[Searches for dashboard templates]
[Finds dashboards-01 with sidebar layout]
[Runs: npx untitledui@latest example dashboards-01/01 --yes]
[Dashboard installed with all components and dependencies]`}
                </DocCodeBlock>

                <h3 className="mt-4 text-lg font-semibold text-primary">Adding components</h3>
                <DocCodeBlock>
                    {`User: "Add a pricing section to my landing page"

AI Assistant: I'll add a pricing component for you.
[Searches for pricing components]
[Finds pricing-section-01]
[Runs: npx untitledui@latest add pricing-section-01 --yes]
[Component installed with proper imports]`}
                </DocCodeBlock>

                <h3 className="mt-4 text-lg font-semibold text-primary">Component discovery</h3>
                <DocCodeBlock>
                    {`User: "What components do you have for handling user input?"

AI Assistant: Let me search the Untitled UI library.
[Searches with query "input"]
[Lists: input, form, checkbox, radio, select, textarea, etc.]
[Shows descriptions and access levels for each]`}
                </DocCodeBlock>
            </section>

            <Divider />

            {/* Free vs PRO */}
            <section className="flex flex-col gap-4">
                <h2 className="text-display-xs font-semibold text-primary">Free vs PRO</h2>

                <h3 className="mt-2 text-lg font-semibold text-primary">
                    Free components (no API key required)
                </h3>
                <ul className="flex flex-col gap-1 text-md text-tertiary">
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Core base UI components (buttons, inputs, forms, select, etc.)
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Core application components (date picker, table, charts, etc.)
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Foundation components (icons, logos)
                    </li>
                </ul>

                <h3 className="mt-4 text-lg font-semibold text-primary">PRO components (API key required)</h3>
                <ul className="flex flex-col gap-1 text-md text-tertiary">
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Advanced marketing sections (hero, testimonials, pricing, CTA, etc.)
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Application components (modals, slideout menus, command menus, etc.)
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        All page templates and examples (dashboards, landing pages, etc.)
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Shared assets (login, signup, 404 pages, etc.)
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        All component variants
                    </li>
                </ul>

                <p className="text-md text-tertiary">
                    With a valid API key, all components are returned. Without a key, only free components are shown.
                    Each component in the response includes an <InlineCode>access</InlineCode> field (
                    <InlineCode>&quot;public&quot;</InlineCode> or <InlineCode>&quot;pro&quot;</InlineCode>) so you can
                    see what&apos;s available.
                </p>
            </section>

            <Divider />

            {/* Resources */}
            <section className="flex flex-col gap-4">
                <h2 className="text-display-xs font-semibold text-primary">Resources</h2>
                <p className="text-md text-tertiary">The MCP server also provides browseable resources:</p>
                <ul className="flex flex-col gap-1 text-md text-tertiary">
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        <InlineCode>untitledui://components</InlineCode> — Browse all components
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        <InlineCode>untitledui://components/base</InlineCode> — Core UI components
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        <InlineCode>untitledui://components/application</InlineCode> — Complex app components
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        <InlineCode>untitledui://components/marketing</InlineCode> — Marketing sections
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        <InlineCode>untitledui://templates</InlineCode> — Complete page templates
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        <InlineCode>untitledui://examples</InlineCode> — Usage examples and patterns
                    </li>
                </ul>
            </section>

            <Divider />

            {/* Troubleshooting */}
            <section className="flex flex-col gap-4">
                <h2 className="text-display-xs font-semibold text-primary">Troubleshooting</h2>

                <h3 className="mt-2 text-lg font-semibold text-primary">MCP server not connecting</h3>
                <ol className="flex flex-col gap-1 pl-5 text-md text-tertiary list-decimal">
                    <li>Verify your configuration syntax</li>
                    <li>
                        Check that the URL is correct:{" "}
                        <InlineCode>https://www.untitledui.com/react/api/mcp</InlineCode>
                    </li>
                    <li>Try removing and re-adding the MCP:</li>
                </ol>
                <DocCodeBlock>
                    {`claude mcp remove untitledui
claude mcp add --transport http untitledui https://www.untitledui.com/react/api/mcp`}
                </DocCodeBlock>

                <h3 className="mt-4 text-lg font-semibold text-primary">CLI command fails</h3>
                <p className="text-md text-tertiary">If the AI runs a CLI command that fails:</p>
                <ol className="flex flex-col gap-1 pl-5 text-md text-tertiary list-decimal">
                    <li>
                        Ensure you&apos;ve initialized Untitled UI: <InlineCode>npx untitledui init</InlineCode>
                    </li>
                    <li>Check that you&apos;re in the correct project directory</li>
                    <li>Verify Node.js 18+ is installed</li>
                </ol>

                <h3 className="mt-4 text-lg font-semibold text-primary">PRO access denied</h3>
                <DocCodeBlock>
                    {`{
  "error": "PRO access required for this component"
}`}
                </DocCodeBlock>
                <ul className="flex flex-col gap-1 text-md text-tertiary">
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Add your API key to the MCP configuration or use OAuth
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Verify your API key is valid
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Ensure your subscription includes access to React PRO components
                    </li>
                </ul>

                <h3 className="mt-4 text-lg font-semibold text-primary">Component not found</h3>
                <ul className="flex flex-col gap-1 text-md text-tertiary">
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Check the component name is correct (use <InlineCode>search_components</InlineCode> to find it)
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-quaternary" />
                        Some components may have specific names like <InlineCode>hero-simple-text-01</InlineCode>
                    </li>
                </ul>
            </section>

            <Divider />

            {/* Footer */}
            <section className="flex flex-col gap-2">
                <p className="text-md text-tertiary">
                    <strong className="font-semibold text-primary">Need help?</strong> Check our{" "}
                    <a
                        href="https://github.com/untitleduico/react/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-brand-secondary underline decoration-brand-secondary/30 underline-offset-2 hover:decoration-brand-secondary"
                    >
                        GitHub repository
                    </a>{" "}
                    for examples, or{" "}
                    <a
                        href="https://github.com/untitleduico/react/issues/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-brand-secondary underline decoration-brand-secondary/30 underline-offset-2 hover:decoration-brand-secondary"
                    >
                        open an issue
                    </a>{" "}
                    if you run into any problems. Our community is here to help!
                </p>
            </section>
        </div>
    );
};

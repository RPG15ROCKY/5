"use client";

import { Download01 } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { CodeBlock, CodeTabList, CodeTabPanel, CodeTabs } from "@/components/docs/code-tabs";
import { Divider } from "@/components/docs/divider";
import { FileCard } from "@/components/docs/file-card";

export const ClaudeCodeIntegration = () => {
    return (
        <div className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24">
            <div className="flex flex-col gap-4">
                <h1 className="text-display-sm font-semibold text-primary md:text-display-md">
                    Claude Code integration
                </h1>
                <p className="text-lg text-tertiary">
                    Set up an Untitled UI React with Claude Code in seconds. Our starter kits include providers,
                    routing, and everything you need to get started.
                </p>
            </div>

            <Divider />

            {/* Prerequisites */}
            <section className="flex flex-col gap-4">
                <h2 className="text-display-xs font-semibold text-primary">Prerequisites</h2>
                <p className="text-md text-tertiary">
                    In order to quickly kickstart your project with Untitled UI and Claude Code, you need to have Claude
                    Code installed in your machine.
                </p>
                <p className="text-md text-tertiary">
                    Please refer to the{" "}
                    <a
                        href="https://docs.anthropic.com/en/docs/claude-code/setup"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-brand-secondary underline decoration-brand-secondary/30 underline-offset-2 hover:decoration-brand-secondary"
                    >
                        Claude Code documentation
                    </a>{" "}
                    to install it if you haven&apos;t already.
                </p>
            </section>

            <Divider />

            {/* Start using Untitled UI with Claude */}
            <section className="flex flex-col gap-4">
                <h2 className="text-display-xs font-semibold text-primary">Start using Untitled UI with Claude</h2>
                <p className="text-md text-tertiary">
                    We have prepared starter kits that you can use with Claude Code so that you can get started with
                    Untitled UI in seconds. First, choose your framework:
                </p>

                <div className="my-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
                    <FileCard
                        type="nextjs"
                        href="https://github.com/untitleduico/untitledui-nextjs-starter-kit"
                        title="Next.js starter kit – Untitled UI"
                        subtitle="Click to open Next.js starter kit."
                    />
                    <FileCard
                        type="vite"
                        href="https://github.com/untitleduico/untitledui-vite-starter-kit"
                        title="Vite starter kit – Untitled UI"
                        subtitle="Click to open Vite starter kit."
                    />
                </div>

                <p className="text-md text-tertiary">
                    Then, clone the chosen starter kit in your local machine:
                </p>

                <div className="my-2 overflow-hidden rounded-xl border border-secondary">
                    <CodeTabs>
                        <CodeTabList
                            items={[
                                { id: "nextjs", label: "Next.js" },
                                { id: "vite", label: "Vite" },
                            ]}
                        />
                        <CodeTabPanel id="nextjs">
                            <CodeBlock language="bash">
                                {
                                    "git clone https://github.com/untitleduico/untitledui-nextjs-starter-kit"
                                }
                            </CodeBlock>
                        </CodeTabPanel>
                        <CodeTabPanel id="vite">
                            <CodeBlock language="bash">
                                {
                                    "git clone https://github.com/untitleduico/untitledui-vite-starter-kit"
                                }
                            </CodeBlock>
                        </CodeTabPanel>
                    </CodeTabs>
                </div>

                <p className="text-md text-tertiary">
                    Once you have the starter kit in your local machine, you can start using Untitled UI with Claude
                    Code by just running the following command in the project directory:
                </p>

                <div className="my-2 overflow-hidden rounded-xl border border-secondary">
                    <div className="bg-secondary">
                        <CodeBlock language="bash">claude</CodeBlock>
                    </div>
                </div>

                <p className="text-md text-tertiary">
                    And now you should be able to freely prompt Claude Code to continue developing your project.
                </p>
            </section>

            <Divider />

            {/* CLAUDE.md instructions */}
            <section className="flex flex-col gap-4">
                <h2 className="text-display-xs font-semibold text-primary">CLAUDE.md instructions</h2>
                <p className="text-md text-tertiary">
                    Our starter kits include a <code className="rounded bg-secondary px-1.5 py-0.5 text-sm font-medium text-secondary">CLAUDE.md</code> file
                    that provides Claude Code with context about the Untitled UI component library. This file is
                    automatically read by Claude Code when you start a session.
                </p>
                <p className="text-md text-tertiary">
                    If you want to add Untitled UI instructions to an existing project, download the{" "}
                    <code className="rounded bg-secondary px-1.5 py-0.5 text-sm font-medium text-secondary">AGENT.md</code> file
                    and save it as <code className="rounded bg-secondary px-1.5 py-0.5 text-sm font-medium text-secondary">CLAUDE.md</code> in
                    your project root:
                </p>

                <div className="my-2 overflow-hidden rounded-xl border border-secondary">
                    <div className="bg-secondary">
                        <CodeBlock language="bash">
                            curl -o CLAUDE.md https://www.untitledui.com/react/AGENT.md
                        </CodeBlock>
                    </div>
                </div>

                <p className="text-md text-tertiary">Or download it manually:</p>

                <div>
                    <Button
                        href="https://www.untitledui.com/react/AGENT.md"
                        color="secondary"
                        size="md"
                        iconLeading={Download01}
                    >
                        AGENT.md
                    </Button>
                </div>
            </section>

            <Divider />

            {/* MCP integration */}
            <section className="flex flex-col gap-4">
                <h2 className="text-display-xs font-semibold text-primary">MCP integration</h2>
                <p className="text-md text-tertiary">
                    Looking to connect Claude Code to the Untitled UI component library via MCP (Model Context
                    Protocol)? Check out our{" "}
                    <a
                        href="/integrations/mcp"
                        className="font-medium text-brand-secondary underline decoration-brand-secondary/30 underline-offset-2 hover:decoration-brand-secondary"
                    >
                        MCP integration guide
                    </a>{" "}
                    for setup instructions.
                </p>
            </section>
        </div>
    );
};

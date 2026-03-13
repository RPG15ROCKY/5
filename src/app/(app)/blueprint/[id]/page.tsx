"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
    ArrowLeft,
    Copy01,
    Download01,
    Edit05,
    File06,
    Share04,
    Trash01,
} from "@untitledui/icons";
import { BadgeWithDot } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { Tabs, TabList, Tab, TabPanel } from "@/components/application/tabs/tabs";
import { EmptyState } from "@/components/application/empty-state/empty-state";
import { FeaturedIcon } from "@/components/foundations/featured-icon/featured-icon";
import { cx } from "@/utils/cx";
import { mockBlueprints } from "@/utils/mock-data";
import type { Blueprint, BlueprintSection, BlueprintStatus } from "@/types/blueprint";

const statusConfig: Record<BlueprintStatus, { label: string; color: "success" | "warning" | "gray" | "error" }> = {
    complete: { label: "Complete", color: "success" },
    generating: { label: "Generating", color: "warning" },
    draft: { label: "Draft", color: "gray" },
    archived: { label: "Archived", color: "error" },
};

export default function BlueprintDetailPage() {
    const params = useParams();
    const [blueprint, setBlueprint] = useState<Blueprint | null>(null);
    const [activeSection, setActiveSection] = useState<string>("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate fetching from API
        const found = mockBlueprints.find((bp) => bp.id === params.id);
        setBlueprint(found ?? null);
        if (found?.sections.length) {
            setActiveSection(found.sections[0].id);
        }
        setLoading(false);
    }, [params.id]);

    if (loading) {
        return (
            <div className="flex h-full items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="size-8 animate-spin rounded-full border-2 border-brand border-t-transparent" />
                    <p className="text-sm text-tertiary">Loading blueprint...</p>
                </div>
            </div>
        );
    }

    if (!blueprint) {
        return (
            <div className="flex h-full items-center justify-center p-8">
                <EmptyState>
                    <EmptyState.Header>
                        <EmptyState.FeaturedIcon icon={File06} color="gray" theme="light" size="lg" />
                    </EmptyState.Header>
                    <EmptyState.Content>
                        <EmptyState.Title>Blueprint not found</EmptyState.Title>
                        <EmptyState.Description>The blueprint you are looking for does not exist or has been removed.</EmptyState.Description>
                    </EmptyState.Content>
                    <EmptyState.Footer>
                        <Button href="/dashboard" color="secondary" size="md" iconLeading={ArrowLeft}>
                            Back to Dashboard
                        </Button>
                    </EmptyState.Footer>
                </EmptyState>
            </div>
        );
    }

    const status = statusConfig[blueprint.status];

    return (
        <div className="flex flex-col">
            {/* Header */}
            <header className="flex flex-col gap-5 border-b border-secondary px-4 pt-8 pb-5 sm:px-8">
                <Button href="/dashboard" color="link-gray" size="sm" iconLeading={ArrowLeft}>
                    Back to Dashboard
                </Button>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-display-sm font-semibold text-primary">{blueprint.name}</h1>
                            <BadgeWithDot color={status.color} type="pill-color" size="sm">
                                {status.label}
                            </BadgeWithDot>
                        </div>
                        <p className="mt-1 text-md text-tertiary">{blueprint.description}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-quaternary">
                            <span>{blueprint.industry}</span>
                            <span className="size-1 rounded-full bg-quaternary" />
                            <span>{blueprint.businessModel}</span>
                            <span className="size-1 rounded-full bg-quaternary" />
                            <span>{blueprint.targetMarket}</span>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <Button color="secondary" size="sm" iconLeading={Download01}>
                            Export
                        </Button>
                        <Button color="secondary" size="sm" iconLeading={Share04}>
                            Share
                        </Button>
                    </div>
                </div>
            </header>

            {/* Content */}
            {blueprint.sections.length === 0 ? (
                <div className="flex h-96 items-center justify-center p-8">
                    <EmptyState>
                        <EmptyState.Header>
                            <EmptyState.FeaturedIcon icon={Edit05} color="brand" theme="light" size="lg" />
                        </EmptyState.Header>
                        <EmptyState.Content>
                            <EmptyState.Title>No sections yet</EmptyState.Title>
                            <EmptyState.Description>
                                This blueprint is still a draft. Generate sections to populate it with AI-powered content.
                            </EmptyState.Description>
                        </EmptyState.Content>
                        <EmptyState.Footer>
                            <Button href={`/blueprint/new`} size="md">
                                Generate Sections
                            </Button>
                        </EmptyState.Footer>
                    </EmptyState>
                </div>
            ) : (
                <div className="flex flex-col lg:flex-row">
                    {/* Section navigation (sidebar on desktop, tabs on mobile) */}
                    <nav className="shrink-0 border-b border-secondary lg:w-64 lg:border-r lg:border-b-0">
                        {/* Mobile: horizontal scroll tabs */}
                        <div className="flex gap-1 overflow-x-auto px-4 py-3 lg:hidden">
                            {blueprint.sections.map((section) => (
                                <button
                                    key={section.id}
                                    onClick={() => setActiveSection(section.id)}
                                    className={cx(
                                        "shrink-0 rounded-lg px-3 py-2 text-sm font-semibold transition duration-100 ease-linear",
                                        activeSection === section.id
                                            ? "bg-brand-primary_alt text-brand-secondary"
                                            : "text-quaternary hover:bg-primary_hover hover:text-secondary",
                                    )}
                                >
                                    {section.title}
                                </button>
                            ))}
                        </div>

                        {/* Desktop: vertical list */}
                        <div className="hidden flex-col gap-0.5 px-3 py-4 lg:flex">
                            {blueprint.sections.map((section, index) => (
                                <button
                                    key={section.id}
                                    onClick={() => setActiveSection(section.id)}
                                    className={cx(
                                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition duration-100 ease-linear",
                                        activeSection === section.id
                                            ? "bg-brand-primary_alt text-brand-secondary"
                                            : "text-quaternary hover:bg-primary_hover hover:text-secondary",
                                    )}
                                >
                                    <span
                                        className={cx(
                                            "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                                            activeSection === section.id
                                                ? "bg-brand-solid text-white"
                                                : "bg-tertiary text-quaternary",
                                        )}
                                    >
                                        {index + 1}
                                    </span>
                                    {section.title}
                                </button>
                            ))}
                        </div>
                    </nav>

                    {/* Section content */}
                    <div className="flex-1 px-4 py-6 sm:px-8 lg:px-10">
                        {blueprint.sections.map((section) => (
                            <SectionContent key={section.id} section={section} isActive={activeSection === section.id} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

function SectionContent({ section, isActive }: { section: BlueprintSection; isActive: boolean }) {
    if (!isActive) return null;

    return (
        <article className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-primary">{section.title}</h2>
                <Button color="tertiary" size="sm" iconLeading={Copy01}>
                    Copy
                </Button>
            </div>

            <div className="prose prose-sm max-w-none text-secondary">
                {section.content.split("\n\n").map((paragraph, index) => {
                    if (paragraph.startsWith("**") || paragraph.startsWith("- ") || paragraph.startsWith("| ")) {
                        return (
                            <div key={index} className="my-3 whitespace-pre-wrap text-md leading-relaxed text-secondary">
                                {paragraph.split("\n").map((line, lineIdx) => {
                                    // Bold text
                                    const boldParsed = line.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-primary">$1</strong>');
                                    return (
                                        <p key={lineIdx} className="my-1" dangerouslySetInnerHTML={{ __html: boldParsed }} />
                                    );
                                })}
                            </div>
                        );
                    }

                    const boldParsed = paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-primary">$1</strong>');
                    return (
                        <p key={index} className="text-md leading-relaxed text-secondary" dangerouslySetInnerHTML={{ __html: boldParsed }} />
                    );
                })}
            </div>
        </article>
    );
}

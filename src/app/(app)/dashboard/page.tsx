"use client";

import { useState } from "react";
import {
    ArrowUpRight,
    BarChart01,
    CheckCircle,
    Clock,
    File06,
    Plus,
    TrendUp01,
} from "@untitledui/icons";
import { Badge, BadgeWithDot } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { FeaturedIcon } from "@/components/foundations/featured-icon/featured-icon";
import { cx } from "@/utils/cx";
import { mockBlueprints } from "@/utils/mock-data";
import type { Blueprint, BlueprintStatus } from "@/types/blueprint";

const statusConfig: Record<BlueprintStatus, { label: string; color: "success" | "warning" | "gray" | "error" }> = {
    complete: { label: "Complete", color: "success" },
    generating: { label: "Generating", color: "warning" },
    draft: { label: "Draft", color: "gray" },
    archived: { label: "Archived", color: "error" },
};

const metrics = [
    { label: "Total Blueprints", value: "3", change: "+2 this month", icon: File06, color: "brand" as const },
    { label: "Completed", value: "2", change: "67% completion rate", icon: CheckCircle, color: "success" as const },
    { label: "In Progress", value: "1", change: "1 draft remaining", icon: Clock, color: "warning" as const },
    { label: "Sections Generated", value: "22", change: "Across all blueprints", icon: BarChart01, color: "brand" as const },
];

export default function DashboardPage() {
    const [blueprints] = useState<Blueprint[]>(mockBlueprints);

    return (
        <div className="flex flex-col">
            {/* Page header */}
            <header className="flex flex-col gap-5 border-b border-secondary px-4 pt-8 pb-5 sm:px-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-display-sm font-semibold text-primary">Business Blueprints</h1>
                        <p className="mt-1 text-md text-tertiary">Create and manage AI-powered business plans.</p>
                    </div>
                    <Button href="/blueprint/new" size="md" iconLeading={Plus}>
                        New Blueprint
                    </Button>
                </div>
            </header>

            {/* Metrics cards */}
            <section className="grid grid-cols-1 gap-4 px-4 pt-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
                {metrics.map((metric) => (
                    <div key={metric.label} className="flex flex-col gap-2 rounded-xl border border-secondary bg-primary p-5 shadow-xs">
                        <div className="flex items-center justify-between">
                            <FeaturedIcon icon={metric.icon} color={metric.color} theme="light" size="md" />
                            <TrendUp01 className="size-5 text-fg-success-secondary" />
                        </div>
                        <div className="mt-1">
                            <p className="text-display-xs font-semibold text-primary">{metric.value}</p>
                            <p className="text-sm text-tertiary">{metric.label}</p>
                        </div>
                        <p className="text-sm text-tertiary">{metric.change}</p>
                    </div>
                ))}
            </section>

            {/* Blueprints list */}
            <section className="px-4 pt-8 pb-8 sm:px-8">
                <div className="flex items-center justify-between pb-5">
                    <h2 className="text-lg font-semibold text-primary">Your Blueprints</h2>
                    <Badge color="brand" size="sm" type="pill-color">
                        {blueprints.length}
                    </Badge>
                </div>

                <div className="flex flex-col gap-4">
                    {blueprints.map((bp) => (
                        <BlueprintCard key={bp.id} blueprint={bp} />
                    ))}
                </div>
            </section>
        </div>
    );
}

function BlueprintCard({ blueprint }: { blueprint: Blueprint }) {
    const status = statusConfig[blueprint.status];
    const sectionCount = blueprint.sections.length;
    const updatedDate = new Date(blueprint.updatedAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });

    return (
        <a
            href={`/blueprint/${blueprint.id}`}
            className={cx(
                "group flex flex-col gap-4 rounded-xl border border-secondary bg-primary p-5 shadow-xs transition duration-100 ease-linear",
                "hover:border-brand hover:shadow-md sm:flex-row sm:items-center sm:justify-between",
            )}
        >
            <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-center gap-3">
                    <h3 className="text-md font-semibold text-primary group-hover:text-brand-secondary">{blueprint.name}</h3>
                    <BadgeWithDot color={status.color} type="pill-color" size="sm">
                        {status.label}
                    </BadgeWithDot>
                </div>
                <p className="text-sm text-tertiary">{blueprint.description}</p>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-quaternary">
                    <span>{blueprint.industry}</span>
                    <span className="size-1 rounded-full bg-quaternary" />
                    <span>{blueprint.businessModel}</span>
                    <span className="size-1 rounded-full bg-quaternary" />
                    <span>{sectionCount} sections</span>
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-4">
                <span className="text-sm text-tertiary">Updated {updatedDate}</span>
                <ArrowUpRight className="size-5 text-fg-quaternary transition duration-100 ease-linear group-hover:text-fg-brand-secondary" />
            </div>
        </a>
    );
}

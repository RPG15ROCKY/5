"use client";

import {
    BarChart01,
    Calendar,
    Copy06,
    Download01,
    Edit05,
    Eye,
    Globe02,
    Share07,
    TrendUp01,
    Users01,
} from "@untitledui/icons";
import { Avatar } from "@/components/base/avatar/avatar";
import { Badge, BadgeWithDot, BadgeWithIcon } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { ButtonUtility } from "@/components/base/buttons/button-utility";
import { Tooltip } from "@/components/base/tooltip/tooltip";

const collaborators = [
    { name: "Olivia Rhye", src: "https://i.pravatar.cc/150?u=olivia", initials: "OR" },
    { name: "Phoenix Baker", src: "https://i.pravatar.cc/150?u=phoenix", initials: "PB" },
    { name: "Lana Steiner", src: "https://i.pravatar.cc/150?u=lana", initials: "LS" },
    { name: "Demi Wilkinson", src: "https://i.pravatar.cc/150?u=demi", initials: "DW" },
];

export const DashboardScreen = () => {
    return (
        <div className="min-h-dvh bg-secondary px-4 py-8 md:px-8 lg:px-12">
            <div className="mx-auto max-w-6xl">
                {/* ─── Enhanced Header ─── */}
                <div className="rounded-xl border border-secondary bg-primary p-6 shadow-xs md:p-8">
                    {/* Top row: badge + actions */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                            <BadgeWithIcon iconLeading={BarChart01} color="brand" size="md" type="pill-color">
                                Shared Business Model
                            </BadgeWithIcon>
                            <BadgeWithDot color="success" size="sm" type="pill-color">
                                Live
                            </BadgeWithDot>
                        </div>

                        <div className="flex items-center gap-2">
                            <ButtonUtility icon={Copy06} tooltip="Copy link" size="sm" color="tertiary" />
                            <Button size="sm" color="secondary" iconLeading={Download01}>
                                Export
                            </Button>
                            <Button size="sm" color="secondary" iconLeading={Share07}>
                                Share
                            </Button>
                            <Button size="sm" color="primary" iconLeading={Edit05}>
                                Edit
                            </Button>
                        </div>
                    </div>

                    {/* Title + description */}
                    <h1 className="mt-4 text-display-sm font-semibold text-primary">FSG $1m Goal</h1>
                    <p className="mt-1 text-md text-tertiary">
                        Hitting one million in GAR. $50/day AD Spend. $2500 Intro Offer. $5000 Recurring Offer.
                    </p>

                    {/* Divider */}
                    <hr className="my-5 border-secondary" />

                    {/* Metadata row */}
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                        {/* Views */}
                        <Tooltip title="Total views">
                            <div className="flex items-center gap-1.5 text-sm text-tertiary">
                                <Eye className="size-4 text-fg-quaternary" />
                                <span>4 views</span>
                            </div>
                        </Tooltip>

                        {/* Shared date */}
                        <Tooltip title="Date shared">
                            <div className="flex items-center gap-1.5 text-sm text-tertiary">
                                <Calendar className="size-4 text-fg-quaternary" />
                                <span>
                                    Shared <span className="font-medium text-secondary">Mar 30, 2026</span>
                                </span>
                            </div>
                        </Tooltip>

                        {/* Last updated */}
                        <Tooltip title="Last modified">
                            <div className="flex items-center gap-1.5 text-sm text-tertiary">
                                <Edit05 className="size-4 text-fg-quaternary" />
                                <span>
                                    Updated <span className="font-medium text-secondary">6 days ago</span>
                                </span>
                            </div>
                        </Tooltip>

                        {/* Visibility */}
                        <Tooltip title="Visibility">
                            <div className="flex items-center gap-1.5 text-sm text-tertiary">
                                <Globe02 className="size-4 text-fg-quaternary" />
                                <span>Public</span>
                            </div>
                        </Tooltip>

                        {/* Spacer to push collaborators right */}
                        <div className="flex-1" />

                        {/* Collaborators */}
                        <div className="flex items-center gap-2">
                            <Users01 className="size-4 text-fg-quaternary" />
                            <div className="flex -space-x-2">
                                {collaborators.map((user) => (
                                    <Tooltip key={user.name} title={user.name}>
                                        <Avatar
                                            size="xs"
                                            src={user.src}
                                            alt={user.name}
                                            initials={user.initials}
                                            contrastBorder
                                        />
                                    </Tooltip>
                                ))}
                            </div>
                            <Button size="sm" color="link-gray" className="text-xs">
                                +2
                            </Button>
                        </div>
                    </div>
                </div>

                {/* ─── Placeholder for metric cards below ─── */}
                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                    {[
                        { label: "Avg Monthly Revenue", value: "£27,600", sub: "This Month", icon: TrendUp01, trend: "+12.5%" },
                        { label: "Total Monthly Costs", value: "£76,023.99", sub: "All costs included" },
                        { label: "Net Cash Flow", value: "£39,215.94", sub: "Monthly" },
                    ].map((card) => (
                        <div
                            key={card.label}
                            className="rounded-xl border border-secondary bg-primary p-5 shadow-xs"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-secondary">{card.label}</span>
                                {card.trend && (
                                    <BadgeWithIcon iconLeading={TrendUp01} color="success" size="sm" type="pill-color">
                                        {card.trend}
                                    </BadgeWithIcon>
                                )}
                            </div>
                            <p className="mt-2 text-display-xs font-semibold text-primary">{card.value}</p>
                            <p className="mt-1 text-sm text-tertiary">{card.sub}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

"use client";

import { ArrowUpRight, Key01 } from "@untitledui/icons";
import { cx } from "@/utils/cx";

const typeConfig: Record<string, { label: string; colors: string; icon?: "key" }> = {
    nextjs: {
        label: "Next.js",
        colors: "bg-primary-solid text-white",
    },
    vite: {
        label: "Vite",
        colors: "bg-brand-solid text-white",
    },
    token: {
        label: "API",
        colors: "bg-warning-solid text-white",
        icon: "key",
    },
};

interface FileCardProps {
    type: string;
    href?: string;
    title: string;
    subtitle: string;
    access?: string;
    noAccessSubtitle?: string;
}

export const FileCard = ({ type, href, title, subtitle, noAccessSubtitle }: FileCardProps) => {
    const info = typeConfig[type] ?? { label: type, colors: "bg-tertiary text-primary" };

    const content = (
        <>
            <div
                className={cx(
                    "flex size-10 shrink-0 items-center justify-center rounded-lg",
                    info.colors,
                )}
            >
                {info.icon === "key" ? (
                    <Key01 className="size-5" />
                ) : (
                    <span className="text-xs font-bold">{info.label.slice(0, 1).toUpperCase()}</span>
                )}
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-semibold text-primary">{title}</span>
                <span className="truncate text-sm text-tertiary">{subtitle}</span>
                {noAccessSubtitle && (
                    <span className="mt-0.5 truncate text-xs text-tertiary">{noAccessSubtitle}</span>
                )}
            </div>
            {href && (
                <ArrowUpRight className="size-5 shrink-0 text-fg-quaternary transition duration-100 ease-linear group-hover:text-fg-brand-primary" />
            )}
        </>
    );

    const className = cx(
        "group flex items-center gap-4 rounded-xl border border-secondary p-4",
        "transition duration-100 ease-linear",
        href && "hover:border-brand hover:bg-primary_hover",
    );

    if (href) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
                {content}
            </a>
        );
    }

    return <div className={className}>{content}</div>;
};

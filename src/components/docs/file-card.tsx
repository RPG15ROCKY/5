"use client";

import { ArrowUpRight } from "@untitledui/icons";
import { cx } from "@/utils/cx";

const typeIcons: Record<string, { label: string; colors: string }> = {
    nextjs: {
        label: "Next.js",
        colors: "bg-primary-solid text-white",
    },
    vite: {
        label: "Vite",
        colors: "bg-brand-solid text-white",
    },
};

interface FileCardProps {
    type: string;
    href: string;
    title: string;
    subtitle: string;
}

export const FileCard = ({ type, href, title, subtitle }: FileCardProps) => {
    const typeInfo = typeIcons[type] ?? { label: type, colors: "bg-tertiary text-primary" };

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cx(
                "group flex items-center gap-4 rounded-xl border border-secondary p-4",
                "transition duration-100 ease-linear hover:border-brand hover:bg-primary_hover",
            )}
        >
            <div
                className={cx(
                    "flex size-10 shrink-0 items-center justify-center rounded-lg text-xs font-bold",
                    typeInfo.colors,
                )}
            >
                {typeInfo.label.slice(0, 1).toUpperCase()}
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-semibold text-primary">{title}</span>
                <span className="truncate text-sm text-tertiary">{subtitle}</span>
            </div>
            <ArrowUpRight className="size-5 shrink-0 text-fg-quaternary transition duration-100 ease-linear group-hover:text-fg-brand-primary" />
        </a>
    );
};

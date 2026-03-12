"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useState } from "react";
import { Check, Copy01 } from "@untitledui/icons";
import { ButtonUtility } from "@/components/base/buttons/button-utility";
import { useClipboard } from "@/hooks/use-clipboard";
import { cx } from "@/utils/cx";

interface CodeTabsContextValue {
    activeTab: string;
    setActiveTab: (id: string) => void;
}

const CodeTabsContext = createContext<CodeTabsContextValue>({
    activeTab: "",
    setActiveTab: () => {},
});

interface CodeTabsProps {
    children: ReactNode;
}

export const CodeTabs = ({ children }: CodeTabsProps) => {
    const [activeTab, setActiveTab] = useState("");

    return <CodeTabsContext.Provider value={{ activeTab, setActiveTab }}>{children}</CodeTabsContext.Provider>;
};

interface TabItem {
    id: string;
    label: string;
}

interface CodeTabListProps {
    items: TabItem[];
}

export const CodeTabList = ({ items }: CodeTabListProps) => {
    const { activeTab, setActiveTab } = useContext(CodeTabsContext);
    const currentTab = activeTab || items[0]?.id || "";

    return (
        <div className="flex gap-1 border-b border-secondary px-1 pt-1">
            {items.map((item) => (
                <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={cx(
                        "cursor-pointer rounded-t-md px-3 py-2 text-sm font-medium transition duration-100 ease-linear",
                        currentTab === item.id
                            ? "border-b-2 border-brand-solid text-brand-secondary"
                            : "text-quaternary hover:text-secondary",
                    )}
                >
                    {item.label}
                </button>
            ))}
        </div>
    );
};

interface CodeTabPanelProps {
    id: string;
    children: ReactNode;
}

export const CodeTabPanel = ({ id, children }: CodeTabPanelProps) => {
    const { activeTab } = useContext(CodeTabsContext);

    const isActive = activeTab === id || !activeTab;

    return (
        <div className={cx(isActive ? "block" : "hidden")}>
            {children}
        </div>
    );
};

interface CodeBlockProps {
    children: string;
    language?: string;
}

export const CodeBlock = ({ children }: CodeBlockProps) => {
    const clipboard = useClipboard();

    return (
        <div className="group relative rounded-b-xl bg-secondary">
            <pre className="overflow-x-auto p-4">
                <code className="text-sm text-secondary">{children}</code>
            </pre>
            <div className="absolute top-2 right-2 opacity-0 transition duration-100 ease-linear group-hover:opacity-100">
                <ButtonUtility
                    color="tertiary"
                    size="sm"
                    icon={clipboard.copied ? Check : Copy01}
                    tooltip="Copy"
                    onClick={() => clipboard.copy(children.trim())}
                />
            </div>
        </div>
    );
};

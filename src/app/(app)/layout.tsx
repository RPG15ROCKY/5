"use client";

import type { FC, ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
    BarChart01,
    BookOpen01,
    Home01,
    LifeBuoy01,
    Lightning01,
    Plus,
    Settings01,
} from "@untitledui/icons";
import { Button as AriaButton, DialogTrigger, Popover } from "react-aria-components";
import { Avatar } from "@/components/base/avatar/avatar";
import { Button } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";
import { SearchLg } from "@untitledui/icons";
import { MobileNavigationHeader } from "@/components/application/app-navigation/base-components/mobile-header";
import { NavAccountCard, NavAccountMenu } from "@/components/application/app-navigation/base-components/nav-account-card";
import { NavItemBase } from "@/components/application/app-navigation/base-components/nav-item";
import { cx } from "@/utils/cx";

type NavItem = {
    label: string;
    href: string;
    icon?: FC<{ className?: string }>;
};

const mainNavItems: NavItem[] = [
    { label: "Dashboard", href: "/dashboard", icon: Home01 },
    { label: "New Blueprint", href: "/blueprint/new", icon: Plus },
    { label: "Templates", href: "/dashboard", icon: BookOpen01 },
    { label: "Analytics", href: "/dashboard", icon: BarChart01 },
];

const bottomNavItems: NavItem[] = [
    { label: "Support", href: "#", icon: LifeBuoy01 },
    { label: "Settings", href: "/settings", icon: Settings01 },
];

export default function AppLayout({ children }: { children: ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="flex h-dvh overflow-hidden bg-primary">
            {/* Mobile header */}
            <MobileNavigationHeader>
                <aside className="flex h-full max-w-full flex-col justify-between overflow-auto border-r border-secondary bg-primary pt-4 lg:pt-6">
                    <div className="flex flex-col gap-5 px-4 lg:px-5">
                        <PlaybookLogo />
                        <Input shortcut size="sm" aria-label="Search" placeholder="Search" icon={SearchLg} />
                    </div>
                    <nav className="mt-4 flex flex-col px-2 lg:px-4">
                        {mainNavItems.map((item) => (
                            <div key={item.label} className="py-0.5">
                                <NavItemBase type="link" href={item.href} icon={item.icon} current={pathname === item.href}>
                                    {item.label}
                                </NavItemBase>
                            </div>
                        ))}
                    </nav>
                    <div className="mt-auto flex flex-col gap-4 px-2 py-4 lg:px-4 lg:py-6">
                        <div className="flex flex-col gap-1">
                            {bottomNavItems.map((item) => (
                                <NavItemBase key={item.label} type="link" href={item.href} icon={item.icon}>
                                    {item.label}
                                </NavItemBase>
                            ))}
                        </div>
                        <NavAccountCard />
                    </div>
                </aside>
            </MobileNavigationHeader>

            {/* Desktop sidebar */}
            <aside className="hidden w-70 shrink-0 flex-col justify-between overflow-auto border-r border-secondary bg-primary pt-6 lg:flex">
                <div className="flex flex-col gap-5 px-5">
                    <PlaybookLogo />
                    <Input shortcut size="sm" aria-label="Search" placeholder="Search" icon={SearchLg} />
                </div>

                <nav className="mt-4 flex flex-1 flex-col px-4">
                    {mainNavItems.map((item) => (
                        <div key={item.label} className="py-0.5">
                            <NavItemBase type="link" href={item.href} icon={item.icon} current={pathname === item.href}>
                                {item.label}
                            </NavItemBase>
                        </div>
                    ))}
                </nav>

                <div className="flex flex-col gap-4 px-4 py-6">
                    <div className="flex flex-col gap-1">
                        {bottomNavItems.map((item) => (
                            <NavItemBase key={item.label} type="link" href={item.href} icon={item.icon}>
                                {item.label}
                            </NavItemBase>
                        ))}
                    </div>
                    <NavAccountCard />
                </div>
            </aside>

            {/* Main content */}
            <main className="flex-1 overflow-auto">{children}</main>
        </div>
    );
}

function PlaybookLogo() {
    return (
        <a href="/dashboard" className="flex items-center gap-2.5 rounded-xs outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-brand-solid">
                <Lightning01 className="size-5 text-white" />
            </div>
            <span className="text-lg font-bold text-primary">PlaybookAI</span>
        </a>
    );
}

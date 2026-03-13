import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { RouteProvider } from "@/providers/router-provider";
import { Theme } from "@/providers/theme";
import "@/styles/globals.css";
import { cx } from "@/utils/cx";

const inter = localFont({
    src: [
        {
            path: "./fonts/InterVariable.woff2",
            style: "normal",
        },
        {
            path: "./fonts/InterVariable-Italic.woff2",
            style: "italic",
        },
    ],
    display: "swap",
    variable: "--font-inter",
});

export const metadata: Metadata = {
    title: "PlaybookAI — Business Blueprint Generator",
    description: "AI-powered business planning tool built with Untitled UI",
};

export const viewport: Viewport = {
    themeColor: "#7f56d9",
    colorScheme: "light dark",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={cx(inter.variable, "bg-primary antialiased")}>
                <RouteProvider>
                    <Theme>{children}</Theme>
                </RouteProvider>
            </body>
        </html>
    );
}

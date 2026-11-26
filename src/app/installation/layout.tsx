import type { Metadata } from "next";
import { getPageUrl } from "~/lib/site";

export const metadata: Metadata = {
    title: "Installation Guide - Gitguru | Interactive Git Learning Platform",
    description:
        "Learn how to install and set up Git on your system. Step-by-step installation guide for Windows, macOS, and Linux.",
    openGraph: {
        title: "Installation Guide - Gitguru",
        description: "Learn how to install and set up Git on your system",
        url: getPageUrl("/installation"),
        siteName: "Gitguru",
        images: [
            {
                url: getPageUrl("/og-cover.jpg"),
                width: 1200,
                height: 630,
                alt: "Gitguru Installation Guide",
            },
        ],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Installation Guide - Gitguru",
        description: "Learn how to install and set up Git on your system",
        images: [getPageUrl("/og-cover.jpg")],
    },
    alternates: {
        canonical: "/installation",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function InstallationLayout({ children }: { children: React.ReactNode }) {
    return children;
}

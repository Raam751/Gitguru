import type { Metadata } from "next";
import { getPageUrl } from "~/lib/site";

export const metadata: Metadata = {
    title: "Git Playground - Gitguru | Practice Git Commands",
    description:
        "Practice Git commands in a safe sandbox environment. Experiment with Git operations without fear of breaking anything.",
    openGraph: {
        title: "Git Playground - Gitguru",
        description: "Practice Git commands in a safe sandbox environment",
        url: getPageUrl("/playground"),
        siteName: "Gitguru",
        images: [
            {
                url: getPageUrl("/og-cover.jpg"),
                width: 1200,
                height: 630,
                alt: "Gitguru Playground",
            },
        ],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Git Playground - Gitguru",
        description: "Practice Git commands in a safe sandbox environment",
        images: [getPageUrl("/og-cover.jpg")],
    },
    alternates: {
        canonical: "/playground",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
    return children;
}

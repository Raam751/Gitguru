import type { Metadata } from "next";
import { getPageUrl } from "~/lib/site";

export const metadata: Metadata = {
    title: "Git Arcade - Gitguru | Play Git Minigames",
    description:
        "Sharpen your Git skills with quick arcade minigames: order commands to build a graph, race to create branches, write commit messages, and resolve merge conflicts.",
    openGraph: {
        title: "Git Arcade - Gitguru",
        description: "Play quick Git minigames and earn coins",
        url: getPageUrl("/arcade"),
        siteName: "Gitguru",
        images: [
            {
                url: getPageUrl("/og-cover.jpg"),
                width: 1200,
                height: 630,
                alt: "Gitguru Arcade",
            },
        ],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Git Arcade - Gitguru",
        description: "Play quick Git minigames and earn coins",
        images: [getPageUrl("/og-cover.jpg")],
    },
    alternates: {
        canonical: "/arcade",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function ArcadeLayout({ children }: { children: React.ReactNode }) {
    return children;
}

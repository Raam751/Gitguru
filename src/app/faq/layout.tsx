import type { Metadata } from "next";
import { getPageUrl } from "~/lib/site";

export const metadata: Metadata = {
    title: "FAQ - Gitguru | Interactive Git Learning Platform",
    description:
        "Frequently asked questions about Gitguru, the interactive Git learning platform. Get answers about Git commands, troubleshooting, and learning resources.",
    openGraph: {
        title: "FAQ - Gitguru",
        description: "Frequently asked questions about Gitguru and Git learning",
        url: getPageUrl("/faq"),
        siteName: "Gitguru",
        images: [
            {
                url: getPageUrl("/og-cover.jpg"),
                width: 1200,
                height: 630,
                alt: "Gitguru FAQ",
            },
        ],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "FAQ - Gitguru",
        description: "Frequently asked questions about Gitguru and Git learning",
        images: [getPageUrl("/og-cover.jpg")],
    },
    alternates: {
        canonical: "/faq",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function FAQLayout({ children }: { children: React.ReactNode }) {
    return children;
}

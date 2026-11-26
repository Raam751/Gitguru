import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Impressum - Gitguru | Legal Information",
    description: "Legal information and imprint for Gitguru, the interactive Git learning platform.",
    robots: {
        index: false,
        follow: false,
    },
    alternates: {
        canonical: "/impressum",
    },
};

export default function ImpressumLayout({ children }: { children: React.ReactNode }) {
    return children;
}

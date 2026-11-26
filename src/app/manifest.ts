import type { MetadataRoute } from "next";
import { getPageUrl } from "~/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Gitguru - Interactive Git Learning Platform",
        short_name: "Gitguru",
        description: "Learn Git commands and concepts through fun, interactive challenges",
        start_url: getPageUrl("/"),
        display: "standalone",
        background_color: "#edf8ff",
        theme_color: "#edf8ff",
        icons: [
            {
                src: getPageUrl("/icon-192.png"),
                sizes: "192x192",
                type: "image/png",
                purpose: "any",
            },
            {
                src: getPageUrl("/icon-512.png"),
                sizes: "512x512",
                type: "image/png",
                purpose: "any",
            },
            {
                src: getPageUrl("/icon-maskable-512.png"),
                sizes: "512x512",
                type: "image/png",
                purpose: "maskable",
            },
        ],
        categories: ["education", "developer"],
        lang: "en",
    };
}

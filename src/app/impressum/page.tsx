"use client";
import { PageLayout } from "~/components/layout/PageLayout";
export default function AboutPage() {
    return (
        <PageLayout>
            <article className="mx-auto max-w-3xl px-6 py-16">
                <h1 className="text-4xl font-extrabold">About Gitguru</h1>
                <p className="mt-6 text-lg leading-relaxed">
                    Gitguru is an interactive space to learn Git, recover from mistakes, and practice collaborating
                    through pull requests.
                </p>
                <h2 className="mt-10 text-2xl font-bold">Your practice, your browser</h2>
                <p className="mt-4 leading-relaxed">
                    Lessons simulate a repository. They do not change files or repositories on your computer. Learning
                    progress, language preferences, and daily streaks are stored in this browser. Clearing site data
                    removes that progress.
                </p>
                <h2 className="mt-10 text-2xl font-bold">Sharing results</h2>
                <p className="mt-4 leading-relaxed">
                    Result cards are generated on your device. Nothing is posted automatically; you choose whether and
                    where to share a result.
                </p>
            </article>
        </PageLayout>
    );
}

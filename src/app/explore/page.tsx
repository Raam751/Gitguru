"use client";
import Link from "next/link";
import { PageLayout } from "~/components/layout/PageLayout";
import { ClientOnly } from "~/components/ClientOnly";
import { AchievementsSection } from "~/components/AchievementsSection";
import { CertificatesSection } from "~/components/CertificatesSection";
import { useShop } from "~/components/Shop";

export default function ExplorePage() {
    const { openShop } = useShop();
    const card =
        "rounded-3xl border-2 border-sky-200 bg-white p-6 text-left shadow-[0_5px_0_#dcefff] hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-sky-600";
    return (
        <PageLayout>
            <section className="mx-auto max-w-6xl px-6 py-12">
                <h1 className="text-4xl font-extrabold text-sky-950">Explore Gitguru</h1>
                <p className="mt-3 text-slate-600">Play, celebrate your progress, and make your terminal your own.</p>
                <div className="my-8 grid gap-5 sm:grid-cols-3">
                    <Link href="/arcade" className={card}>
                        <h2 className="text-xl font-bold">Arcade</h2>
                        <p className="mt-2">Practice Git with mini-games.</p>
                    </Link>
                    <Link href="/leaderboard" className={card}>
                        <h2 className="text-xl font-bold">Leaderboard</h2>
                        <p className="mt-2">See how your score compares.</p>
                    </Link>
                    <button type="button" onClick={openShop} className={card} aria-haspopup="dialog">
                        <h2 className="text-xl font-bold">Shop</h2>
                        <p className="mt-2">Spend earned coins on terminal themes and extras.</p>
                    </button>
                </div>
                <p className="text-slate-600">
                    Your achievements appear below. Finish a course to unlock its downloadable certificate.
                </p>
            </section>
            <ClientOnly>
                <AchievementsSection />
                <CertificatesSection />
            </ClientOnly>
        </PageLayout>
    );
}

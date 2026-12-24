"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Cloud, GitBranch, Terminal, LifeBuoy, Sun, GitPullRequest, Check } from "lucide-react";
import { PageLayout } from "~/components/layout/PageLayout";
import { useGameContext } from "~/contexts/GameContext";
import { useLanguage } from "~/contexts/LanguageContext";
import { difficulties, getAvailableStagesForDifficulty } from "~/config/difficulties";
import { ProgressManager } from "~/models/ProgressManager";
import { resumeLesson } from "~/lib/resumeLesson";
import { ClientOnly } from "~/components/ClientOnly";

export default function Home() {
    const { levelManager, progressManager, currentDifficulty, setCurrentDifficulty } = useGameContext();
    const { t } = useLanguage();
    const [progress, setProgress] = useState(progressManager.getProgress());
    useEffect(() => {
        const refresh = () => setProgress({ ...progressManager.getProgress() });
        refresh();
        window.addEventListener(ProgressManager.CHANGE_EVENT, refresh);
        return () => window.removeEventListener(ProgressManager.CHANGE_EVENT, refresh);
    }, [progressManager]);
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const resume = mounted ? resumeLesson(progress) : null;
    const stages = levelManager.getAllStages(t);
    const available = getAvailableStagesForDifficulty(currentDifficulty);
    return (
        <PageLayout>
            <section className="relative overflow-hidden bg-gradient-to-b from-sky-100 to-[#edf8ff] px-6 py-16 sm:py-24">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                    <Cloud className="absolute top-8 -left-10 h-48 w-64 fill-white/80 text-white/80" />
                    <Cloud className="absolute -right-6 bottom-5 h-48 w-64 fill-white/80 text-white/80" />
                </div>
                <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full border-2 border-sky-200 bg-white px-4 py-2 font-bold text-sky-800">
                            <Cloud className="h-5 w-5" />
                            Your little corner of the Git universe
                        </span>
                        <h1 className="mt-6 text-5xl leading-[1.08] font-extrabold tracking-tight text-sky-950 sm:text-7xl">
                            Big Git energy.
                            <br />
                            <span className="text-sky-700">Tiny baby steps.</span>
                        </h1>
                        <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-700">
                            Learn by doing, break things safely, and turn “what did I just do?” into “I’ve got this.”
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link
                                href={resume?.href ?? "/intro?stage=Intro&level=1"}
                                className="rounded-2xl border-b-4 border-sky-900 bg-sky-700 px-6 py-4 font-bold text-white hover:bg-sky-800">
                                {resume ? `Continue · ${resume.stage} · Lesson ${resume.level}` : "Start learning"}
                            </Link>
                            <Link
                                href="/playground"
                                className="rounded-2xl border-2 border-sky-300 bg-white px-6 py-4 font-bold text-sky-900">
                                Try the playground
                            </Link>
                        </div>
                        <p className="mt-5 text-sm text-slate-600">
                            Start without an account, or sign in to sync your lesson progress.
                        </p>
                    </div>
                    <div className="relative rounded-[2rem] border-2 border-sky-200 bg-white p-7 shadow-[0_12px_0_#c4e7fa] sm:rotate-2">
                        <div className="mb-5 flex items-center justify-between">
                            <span className="font-bold text-sky-900">A safe place to try</span>
                            <Cloud className="h-12 w-16 fill-sky-100 text-sky-600" />
                        </div>
                        <div className="rounded-2xl bg-slate-900 p-6 font-mono text-base leading-loose text-sky-100">
                            <p>
                                <span className="text-sky-400">$</span> git switch -c my-first-idea
                            </p>
                            <p className="text-emerald-300">Switched to a new branch!</p>
                            <p>
                                <span className="text-sky-400">$</span> git commit -m "I did it"
                            </p>
                            <p className="text-emerald-300">One small commit. One big win.</p>
                        </div>
                        <div className="mt-6 flex items-center gap-3 rounded-xl bg-sky-50 p-4 text-sky-900">
                            <GitBranch className="h-7 w-7 shrink-0" />
                            <p>This is a preview. Open a lesson to type commands and watch your repository change.</p>
                        </div>
                    </div>
                </div>
            </section>
            <section className="mx-auto max-w-6xl px-6 py-14">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="font-bold text-sky-700">A little practice every day</p>
                        <h2 className="mt-2 text-3xl font-extrabold">Build your Git confidence</h2>
                    </div>
                    <Link href="/practice" className="font-bold text-sky-800 underline underline-offset-4">
                        Open practice
                    </Link>
                </div>
                <div className="grid gap-5 md:grid-cols-3">
                    {[
                        {
                            icon: LifeBuoy,
                            title: "Oops, fix my repo",
                            text: "Lost a branch? Wrong commit? Learn how to recover without panic.",
                            mode: "rescue",
                        },
                        {
                            icon: Sun,
                            title: "Your daily challenge",
                            text: "One bite-sized mission, a growing streak, and a result worth sharing.",
                            mode: "daily",
                        },
                        {
                            icon: GitPullRequest,
                            title: "Your first pull request",
                            text: "Practice opening a PR, responding to review, and merging your work.",
                            mode: "workflow",
                        },
                    ].map(({ icon: Icon, title, text, mode }) => (
                        <Link
                            key={mode}
                            href={`/practice?mode=${mode}`}
                            className="rounded-3xl border-2 border-sky-200 bg-white p-6 shadow-[0_5px_0_#dcefff] transition-transform hover:-translate-y-1">
                            <Icon className="mb-5 h-9 w-9 text-sky-700" />
                            <h3 className="text-xl font-bold">{title}</h3>
                            <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
                        </Link>
                    ))}
                </div>
            </section>
            <section id="lessons" className="mx-auto max-w-6xl px-6 pt-6 pb-20">
                <h2 className="text-3xl font-extrabold">Choose your next cloud</h2>
                <p className="mt-3 text-slate-600">Start with the basics or jump to the skill you want to practice.</p>
                <ClientOnly>
                    <div className="my-7 flex flex-wrap gap-3">
                        {difficulties.map(difficulty => (
                            <button
                                key={difficulty.id}
                                onClick={() => setCurrentDifficulty(difficulty.id)}
                                aria-pressed={currentDifficulty === difficulty.id}
                                className="rounded-full border-2 border-sky-200 bg-white px-5 py-3 font-bold aria-pressed:border-sky-700 aria-pressed:bg-sky-700 aria-pressed:text-white">
                                {difficulty.icon} {t(`difficulty.${difficulty.id}`)}
                            </button>
                        ))}
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                        {available.map(id => {
                            const stage = stages[id];
                            if (!stage) return null;
                            const completed = progress.completedLevels[id] || [];
                            return (
                                <article key={id} className="rounded-3xl border-2 border-sky-200 bg-white p-6">
                                    <div className="flex items-center justify-between gap-3">
                                        <h3 className="text-xl font-bold">
                                            {stage.icon} {stage.name}
                                        </h3>
                                        <span className="text-sm text-slate-600">
                                            {completed.length}/{Object.keys(stage.levels).length} complete
                                        </span>
                                    </div>
                                    <p className="mt-3 text-slate-600">{stage.description}</p>
                                    <div className="mt-5 flex flex-wrap gap-2">
                                        {Object.keys(stage.levels).map(level => (
                                            <Link
                                                key={level}
                                                href={`/${id.toLowerCase()}?stage=${id}&level=${level}`}
                                                aria-label={`${stage.name}, lesson ${level}${completed.includes(Number(level)) ? ", complete" : ""}`}
                                                className={`flex min-h-12 min-w-12 items-center justify-center rounded-xl border-2 px-3 font-bold ${completed.includes(Number(level)) ? "border-emerald-300 bg-emerald-50 text-emerald-800" : "border-sky-200 bg-sky-50 text-sky-900 hover:border-sky-600"}`}>
                                                {completed.includes(Number(level)) && (
                                                    <Check className="mr-1 h-4 w-4" />
                                                )}
                                                {level}
                                            </Link>
                                        ))}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </ClientOnly>
            </section>
        </PageLayout>
    );
}

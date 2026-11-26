"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { accepts, dailyMission, dateKey, missions, streak, workflowSteps, type Mission } from "~/lib/practice";

const storageKey = "gitguru-daily-v1";
const button =
    "rounded-2xl border-2 border-sky-700 bg-sky-700 px-5 py-3 font-bold text-white hover:bg-sky-800 disabled:opacity-50";

function MissionRunner({ mission, onComplete }: { mission: Mission; onComplete?: () => void }) {
    const [step, setStep] = useState(0);
    const [command, setCommand] = useState("");
    const [log, setLog] = useState<string[]>([]);
    const [hint, setHint] = useState(false);
    const done = step === mission.steps.length;
    const current = mission.steps[step];
    return (
        <section className="rounded-3xl border-2 border-sky-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold">{mission.title}</h2>
            <p className="my-3 leading-relaxed">{mission.situation}</p>
            <p className="mb-4 text-sm text-slate-600">
                Guided simulation · only the commands for this exercise are supported · no real repository changes
            </p>
            <ol className="mb-5 space-y-2">
                {mission.steps.map((s, i) => (
                    <li key={s.prompt} className={i < step ? "text-emerald-700" : "text-slate-700"}>
                        {i < step ? "✓" : `${i + 1}.`} {s.prompt}
                    </li>
                ))}
            </ol>
            <div
                role="log"
                aria-live="polite"
                className="mb-4 max-h-72 overflow-auto rounded-2xl bg-slate-900 p-5 font-mono text-sm whitespace-pre-wrap text-sky-100">
                {log.length ? log.join("\n\n") : "$ Ready when you are."}
            </div>
            {done ? (
                <div role="status" className="rounded-2xl bg-emerald-50 p-4 font-semibold text-emerald-900">
                    Mission complete! You recovered the repository safely.
                </div>
            ) : (
                <form
                    onSubmit={event => {
                        event.preventDefault();
                        if (!current || !command.trim()) return;
                        const success = accepts(command, current);
                        setLog(previous => [
                            ...previous,
                            `$ ${command}\n${success ? current.feedback : "That command doesn't solve this step. Check the objective, or reveal a hint."}`,
                        ]);
                        setCommand("");
                        setHint(false);
                        if (success) {
                            setStep(step + 1);
                            if (step + 1 === mission.steps.length) onComplete?.();
                        }
                    }}>
                    <label htmlFor="mission-command" className="mb-2 block font-semibold">
                        {current?.prompt}
                    </label>
                    <input
                        id="mission-command"
                        autoComplete="off"
                        spellCheck={false}
                        value={command}
                        onChange={event => setCommand(event.target.value)}
                        placeholder="git …"
                        className="mb-3 w-full rounded-xl border-2 border-sky-300 bg-white p-3 font-mono text-slate-900 focus:outline-sky-700"
                    />
                    <div className="flex flex-wrap gap-3">
                        <button className={button}>Run command</button>
                        <button
                            type="button"
                            onClick={() => setHint(!hint)}
                            className="rounded-xl border-2 border-sky-200 px-4 py-3 font-semibold">
                            {hint ? "Hide hint" : "Show hint"}
                        </button>
                    </div>
                    {hint && (
                        <p className="mt-4 rounded-xl bg-sky-50 p-3">
                            Try <code>{current?.commands[0]}</code>. Read the objective above to understand why.
                        </p>
                    )}
                </form>
            )}
        </section>
    );
}

export default function PracticePage() {
    const [tab, setTab] = useState("rescue");
    const [selected, setSelected] = useState(0);
    const [attempt, setAttempt] = useState(0);
    const [today, setToday] = useState("");
    const [days, setDays] = useState<string[]>([]);
    const [notice, setNotice] = useState("");
    const [flow, setFlow] = useState(0);
    const [description, setDescription] = useState("");
    const [fix, setFix] = useState("");
    useEffect(() => {
        const mode = new URLSearchParams(window.location.search).get("mode");
        if (mode && ["rescue", "daily", "workflow"].includes(mode)) setTab(mode);
        const refresh = () => setToday(dateKey());
        refresh();
        const timer = window.setInterval(refresh, 30000);
        try {
            const stored: unknown = JSON.parse(localStorage.getItem(storageKey) || "[]");
            if (Array.isArray(stored))
                setDays(
                    stored.filter((day): day is string => typeof day === "string" && /^\d{4}-\d{2}-\d{2}$/.test(day)),
                );
        } catch {
            setNotice("Saved progress could not be loaded. You can still practice.");
        }
        return () => window.clearInterval(timer);
    }, []);
    const daily = today ? dailyMission(today) : null;
    const completed = days.includes(today);
    const currentFlow = workflowSteps[flow]!;
    const count = streak(days);
    const shareText = `☁️ Gitguru daily challenge · ${today}\nI completed “${daily?.title}”!\n${count}-day streak. Come practice Git with me!`;
    return (
        <main className="min-h-screen bg-gradient-to-b from-sky-100 via-white to-sky-50 px-4 py-10 text-slate-800">
            <div className="mx-auto max-w-4xl">
                <Link href="/" className="font-bold text-sky-800">
                    ☁ Gitguru · Back to lessons
                </Link>
                <header className="py-10">
                    <p className="mb-3 font-bold text-sky-700">A little practice. A lot more confidence.</p>
                    <h1 className="text-4xl font-extrabold sm:text-5xl">Your Git practice cloud</h1>
                    <p className="mt-4 text-lg">Make mistakes here. Feel ready out there.</p>
                </header>
                <nav aria-label="Practice modes" className="mb-8 flex flex-wrap gap-3">
                    {[
                        ["rescue", "Oops, fix my repo"],
                        ["daily", "Daily challenge"],
                        ["workflow", "Pull request practice"],
                    ].map(([id, label]) => (
                        <button
                            key={id}
                            aria-pressed={tab === id}
                            onClick={() => setTab(id!)}
                            className={
                                tab === id
                                    ? button
                                    : "rounded-2xl border-2 border-sky-200 bg-white px-5 py-3 font-bold text-sky-900"
                            }>
                            {label}
                        </button>
                    ))}
                </nav>
                {tab === "rescue" && (
                    <>
                        <div className="mb-5 flex flex-wrap gap-3">
                            {missions.map((mission, index) => (
                                <button
                                    key={mission.id}
                                    aria-pressed={selected === index}
                                    onClick={() => {
                                        setSelected(index);
                                        setAttempt(0);
                                    }}
                                    className={`rounded-xl border-2 px-4 py-3 ${selected === index ? "border-sky-700 bg-sky-100" : "border-sky-200 bg-white"}`}>
                                    {mission.title}
                                </button>
                            ))}
                        </div>
                        <MissionRunner key={`${selected}-${attempt}`} mission={missions[selected]!} />
                        <button
                            className="mt-4 font-semibold text-sky-800 underline"
                            onClick={() => setAttempt(attempt + 1)}>
                            Restart mission
                        </button>
                    </>
                )}
                {tab === "daily" && (
                    <>
                        <div className="mb-5 rounded-3xl border-2 border-sky-200 bg-white p-6">
                            <h2 className="text-2xl font-bold">☀ {count}-day streak</h2>
                            <p className="mt-2">
                                {today} · A mission rotates each local calendar day from our three recovery exercises.
                            </p>
                            <p className="mt-2 text-sm">
                                Progress stays in this browser. Complete today’s challenge to keep your streak going.
                            </p>
                        </div>
                        {daily && (
                            <MissionRunner
                                key={today}
                                mission={daily}
                                onComplete={() => {
                                    if (dateKey() !== today) {
                                        setToday(dateKey());
                                        setNotice(
                                            "A new day has started. Complete the new challenge to count today's streak.",
                                        );
                                        return;
                                    }
                                    const next = [...new Set([...days, today])];
                                    setDays(next);
                                    try {
                                        localStorage.setItem(storageKey, JSON.stringify(next));
                                    } catch {
                                        setNotice(
                                            "Completed, but your browser couldn't save the result. Progress will last for this visit only.",
                                        );
                                    }
                                }}
                            />
                        )}
                        {completed && (
                            <section className="mt-6 rounded-3xl border-2 border-sky-300 bg-sky-50 p-6">
                                <h2 className="text-xl font-bold">Your result card</h2>
                                <p className="my-4 text-lg whitespace-pre-line">{shareText}</p>
                                <div className="flex flex-wrap gap-3">
                                    <button
                                        className={button}
                                        onClick={async () => {
                                            try {
                                                if (navigator.share)
                                                    await navigator.share({
                                                        title: "Gitguru daily result",
                                                        text: shareText,
                                                        url: window.location.href,
                                                    });
                                                else {
                                                    await navigator.clipboard.writeText(
                                                        `${shareText}\n${window.location.href}`,
                                                    );
                                                    setNotice("Result copied. Paste it into your group chat!");
                                                }
                                            } catch {
                                                setNotice(
                                                    "Sharing was cancelled or unavailable. You can select and copy the result card text.",
                                                );
                                            }
                                        }}>
                                        Share result
                                    </button>
                                    <button
                                        className={button}
                                        onClick={() => {
                                            const canvas = document.createElement("canvas");
                                            canvas.width = 1200;
                                            canvas.height = 630;
                                            const context = canvas.getContext("2d");
                                            if (!context) return;
                                            context.fillStyle = "#edf8ff";
                                            context.fillRect(0, 0, 1200, 630);
                                            context.fillStyle = "#ffffff";
                                            context.fillRect(40, 40, 1120, 550);
                                            context.fillStyle = "#153c5d";
                                            context.font = "bold 64px sans-serif";
                                            context.fillText("Gitguru", 90, 150);
                                            context.font = "32px sans-serif";
                                            context.fillText(`Daily challenge · ${today}`, 90, 230);
                                            context.fillText(daily!.title, 90, 310);
                                            context.font = "bold 48px sans-serif";
                                            context.fillText(`${count}-day streak`, 90, 410);
                                            context.font = "28px sans-serif";
                                            context.fillText("Make mistakes here. Feel ready out there.", 90, 510);
                                            const link = document.createElement("a");
                                            link.download = `gitguru-${today}.png`;
                                            link.href = canvas.toDataURL("image/png");
                                            link.click();
                                        }}>
                                        Download card
                                    </button>
                                </div>
                            </section>
                        )}
                    </>
                )}
                {tab === "workflow" && (
                    <section className="rounded-3xl border-2 border-sky-200 bg-white p-6">
                        <p className="font-semibold text-sky-800">Offline simulation · no GitHub connection required</p>
                        <h2 className="mt-3 text-2xl font-bold">Your first contribution</h2>
                        <p className="my-4 rounded-xl bg-sky-50 p-4 font-mono">
                            feature/clouds → main · {currentFlow.state}
                        </p>
                        <ol className="mb-6 flex flex-wrap gap-2" aria-label="Workflow progress">
                            {workflowSteps.slice(0, 7).map((step, i) => (
                                <li
                                    key={step.state}
                                    className={`rounded-lg px-3 py-2 text-sm ${i < flow ? "bg-emerald-100" : i === flow ? "bg-sky-200" : "bg-slate-100"}`}>
                                    {i < flow ? "✓ " : ""}
                                    {step.action}
                                </li>
                            ))}
                        </ol>
                        <p aria-live="polite" className="mb-5 text-lg">
                            {currentFlow.explanation}
                        </p>
                        {flow === 2 && (
                            <label className="mb-5 block font-semibold">
                                Pull request description
                                <textarea
                                    value={description}
                                    onChange={event => setDescription(event.target.value)}
                                    className="mt-2 block w-full rounded-xl border-2 border-sky-200 p-3"
                                    placeholder="What changed, and why does it help?"
                                />
                            </label>
                        )}
                        {flow === 4 && (
                            <label className="mb-5 block font-semibold">
                                Your response and fix
                                <textarea
                                    value={fix}
                                    onChange={event => setFix(event.target.value)}
                                    className="mt-2 block w-full rounded-xl border-2 border-sky-200 p-3"
                                    placeholder="Describe the next-step button you added."
                                />
                            </label>
                        )}
                        {flow >= 3 && (
                            <p className="mb-4">
                                <strong>PR description:</strong> {description}
                            </p>
                        )}
                        {flow >= 5 && (
                            <p className="mb-4">
                                <strong>Review response:</strong> {fix}
                            </p>
                        )}
                        <button
                            className={button}
                            disabled={(flow === 2 && !description.trim()) || (flow === 4 && !fix.trim())}
                            onClick={() => {
                                if (flow === 7) {
                                    setFlow(0);
                                    setDescription("");
                                    setFix("");
                                } else setFlow(flow + 1);
                            }}>
                            {currentFlow.action}
                        </button>
                    </section>
                )}
                {notice && (
                    <p role="status" className="mt-6 rounded-xl border border-sky-300 bg-white p-4">
                        {notice}
                    </p>
                )}
            </div>
        </main>
    );
}

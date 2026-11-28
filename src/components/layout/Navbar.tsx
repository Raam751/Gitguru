"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cloud, UserRound } from "lucide-react";
import { useLanguage } from "~/contexts/LanguageContext";
import { LANGUAGES, type Language } from "~/lib/languages";
import { useGameContext } from "~/contexts/GameContext";
import { useAuth } from "~/contexts/AuthContext";
import { useAccountDialog } from "~/components/account/AccountDialog";
export function Navbar({ showLevelInfo = false }: { showLevelInfo?: boolean }) {
    const pathname = usePathname();
    const auth = useAuth();
    const { openAccount } = useAccountDialog();
    const { language, setLanguage, t } = useLanguage();
    const { currentStage, currentLevel } = useGameContext();
    return (
        <header className="border-b-2 border-sky-200 bg-white/95 text-sky-950">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">
                <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold">
                    <Cloud className="h-9 w-9 fill-sky-100 text-sky-600" aria-hidden="true" />
                    Gitguru
                </Link>
                <nav aria-label="Main navigation" className="flex flex-wrap gap-2">
                    {[
                        ["/", "Lessons"],
                        ["/playground", t("nav.playground")],
                        ["/practice", "Practice"],
                    ].map(([href, label]) => (
                        <Link
                            key={href}
                            href={href!}
                            aria-current={pathname.replace(/\/$/, "") === href!.replace(/\/$/, "") ? "page" : undefined}
                            className="rounded-xl px-4 py-3 font-semibold hover:bg-sky-100 aria-[current=page]:bg-sky-100">
                            {label}
                        </Link>
                    ))}
                </nav>
                {auth.enabled && (
                    <button
                        type="button"
                        onClick={openAccount}
                        className="flex items-center gap-2 rounded-xl bg-sky-700 px-4 py-3 font-semibold text-white hover:bg-sky-800">
                        <UserRound className="h-5 w-5" aria-hidden="true" />
                        {auth.signedIn ? `Account: ${auth.username}` : "Log in / Sign up"}
                    </button>
                )}
                <label className="flex items-center gap-2 text-sm font-semibold">
                    Language
                    <select
                        value={language}
                        onChange={event => setLanguage(event.target.value as Language)}
                        className="rounded-xl border-2 border-sky-200 bg-white p-2">
                        {LANGUAGES.map(item => (
                            <option key={item.code} value={item.code}>
                                {item.nativeName}
                            </option>
                        ))}
                    </select>
                </label>
            </div>
            {showLevelInfo && (
                <p className="border-t border-sky-100 px-5 py-2 text-center text-sm">
                    {currentStage} · {t("level.level")} {currentLevel}
                </p>
            )}
        </header>
    );
}

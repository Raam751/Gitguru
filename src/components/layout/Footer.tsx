import Link from "next/link";
export function Footer({ className = "" }: { className?: string }) {
    return (
        <footer className={`mt-auto border-t-2 border-sky-200 bg-white px-6 py-8 text-sky-950 ${className}`}>
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
                <div>
                    <p className="text-xl font-extrabold">☁ Gitguru</p>
                    <p className="mt-1">Small steps. Confident commits.</p>
                    <p className="mt-2 text-sm">Maintained by Raam751</p>
                </div>
                <nav aria-label="Helpful links" className="flex flex-wrap gap-6">
                    <a href="https://github.com/Raam751/Gitguru">GitHub</a>
                    <Link href="/faq">FAQ</Link>
                    <Link href="/installation">Install Git</Link>
                    <Link href="/impressum">About & privacy</Link>
                </nav>
            </div>
        </footer>
    );
}

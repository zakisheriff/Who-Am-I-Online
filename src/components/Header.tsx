import Link from "next/link";
import ThemeSwitch from "./ThemeSwitch";

export default function Header() {
  return (
    <header className="no-print relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5">
      <Link href="/" className="group flex items-baseline gap-1 font-display text-2xl leading-none tracking-[var(--display-tracking)] sm:text-3xl">
        <span className="text-glow text-accent">WhoAmI</span>
        <span className="text-ink-dim">Online</span>
      </Link>
      <nav className="flex items-center gap-4 text-sm">
        <Link href="/blog" className="text-ink-dim transition-colors hover:text-accent">
          Blog
        </Link>
        <a href="https://github.com/zakisheriff/Who-Am-I-Online" target="_blank" rel="noreferrer" className="hidden text-ink-dim transition-colors hover:text-accent sm:inline">
          GitHub
        </a>
        <ThemeSwitch />
      </nav>
    </header>
  );
}

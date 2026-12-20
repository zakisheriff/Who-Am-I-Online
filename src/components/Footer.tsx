import Link from "next/link";

export default function Footer() {
  return (
    <footer className="no-print relative z-10 mx-auto mt-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-xs text-ink-mute">
      <span>© {new Date().getFullYear()} Who Am I Online · by The Atom</span>
      <nav className="flex gap-4">
        <Link href="/blog" className="hover:text-accent">Blog</Link>
        <Link href="/privacy" className="hover:text-accent">Privacy</Link>
        <a href="https://github.com/zakisheriff/Who-Am-I-Online" target="_blank" rel="noreferrer" className="hover:text-accent">GitHub</a>
      </nav>
    </footer>
  );
}

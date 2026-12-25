import Link from "next/link";

export default function Footer() {
  return (
    <footer className="no-print relative z-10 mx-auto mt-auto flex w-full max-w-6xl flex-col items-center gap-4 px-5 pb-10 pt-12 text-center text-xs leading-relaxed text-ink-mute sm:flex-row sm:justify-between sm:py-8 sm:text-left">
      <div className="flex flex-col gap-1">
        <span>© 2026 Who Am I Online by The Atom</span>
        <span>
          Built with{" "}
          <a href="https://liquidglass.theatom.lk" target="_blank" rel="noreferrer" className="font-semibold hover:text-accent">Liquid Glass by The Atom</a>
        </span>
      </div>
      <nav className="flex gap-6">
        <Link href="/blog" className="hover:text-accent">Blog</Link>
        <Link href="/privacy" className="hover:text-accent">Privacy</Link>
        <a href="https://github.com/zakisheriff/Who-Am-I-Online" target="_blank" rel="noreferrer" className="hover:text-accent">GitHub</a>
      </nav>
    </footer>
  );
}

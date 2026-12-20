import Link from "next/link";
import { siGithub } from "simple-icons";
import Icon, { Glyph } from "./Icon";
import ThemeSwitch from "./ThemeSwitch";

const pill = "flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-ink-dim transition-colors hover:border-line-strong hover:text-accent";

export default function Header() {
  return (
    <header className="no-print relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-5">
      <nav className="flex items-center gap-2 text-sm">
        <Link href="/" className={pill}>
          <Icon name="search" size={15} />
          Search
        </Link>
        <Link href="/blog" className={pill}>
          Blog
        </Link>
      </nav>
      <div className="flex items-center gap-2">
        <a href="https://github.com/zakisheriff/Who-Am-I-Online" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub" className={`${pill} w-9 justify-center px-0`}>
          <Glyph path={siGithub.path} size={17} />
        </a>
        <ThemeSwitch />
      </div>
    </header>
  );
}

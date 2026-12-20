import Image from "next/image";
import Link from "next/link";
import { GitHubLink, PageLink } from "./NavLinks";
import ThemeSwitch from "./ThemeSwitch";

export default function Header() {
  return (
    <header className="no-print relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-5">
      <nav className="flex items-center gap-2 text-sm">
        <Link href="/" aria-label="Who Am I Online home" className="block h-9 w-9 overflow-hidden rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.18)] transition-transform hover:scale-105">
          <Image src="/brand/logo.png" alt="" width={72} height={72} priority className="h-full w-full scale-[1.9] object-cover" />
        </Link>
        <PageLink />
      </nav>
      <div className="flex items-center gap-2">
        <GitHubLink />
        <ThemeSwitch />
      </div>
    </header>
  );
}

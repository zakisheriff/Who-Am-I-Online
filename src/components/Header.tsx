import { GitHubLink, PageLink } from "./NavLinks";
import ThemeSwitch from "./ThemeSwitch";

export default function Header() {
  return (
    <header className="no-print relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-5">
      <nav className="flex items-center gap-2 text-sm">
        <PageLink />
      </nav>
      <div className="flex items-center gap-2">
        <GitHubLink />
        <ThemeSwitch />
      </div>
    </header>
  );
}

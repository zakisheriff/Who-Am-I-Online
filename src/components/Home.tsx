"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { useSearch } from "@/hooks/useSearch";
import { summarize } from "@/lib/summary";
import type { Mode } from "@/lib/types";
import ProgressLine from "./ProgressLine";
import Results from "./Results";
import SearchPanel from "./SearchPanel";

export default function Home({ platforms }: { platforms: number }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { state, start, stop } = useSearch();
  const urlQuery = (params.get("u")?.replace(/\s+/g, "") || params.get("e")) ?? params.get("p") ?? "";
  const urlMode: Mode = params.get("e") ? "email" : params.get("p") ? "phone" : "username";
  const booted = useRef(false);

  const search = useCallback(
    (q: string, m: Mode) => {
      const key = m === "email" ? "e" : m === "phone" ? "p" : "u";
      router.replace(`${pathname}?${key}=${encodeURIComponent(q)}`, { scroll: false });
      start(q, m);
    },
    [pathname, router, start],
  );

  useEffect(() => {
    if (booted.current || !urlQuery) return;
    booted.current = true;
    start(urlQuery, urlMode);
    return () => {
      booted.current = false;
      stop();
    };
    // Only the first URL query auto-runs; later searches come from the form.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const summary = useMemo(() => summarize(state.profiles), [state.profiles]);
  const active = state.status !== "idle";
  const platformsLink = (
    <Link href="/platforms" className="text-ink-dim underline decoration-dotted underline-offset-4 transition-colors hover:text-accent" title={`${platforms.toLocaleString("en-US")} platforms`}>
      Platforms
    </Link>
  );

  return (
    <main className="relative z-10 flex flex-1 flex-col">
      <section className={`mx-auto w-full max-w-6xl px-5 text-center transition-[padding] duration-500 ${active ? "pt-6" : "pt-[14vh]"}`}>
        <h1
          className={`text-glow font-display leading-[1.05] tracking-[var(--display-tracking)] text-accent transition-all duration-500 ${
            active ? "text-4xl sm:text-5xl" : "text-6xl sm:text-8xl"
          }`}
        >
          {/* A full load, so the search, results and field all start fresh. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="cursor-pointer" aria-label="Who Am I Online home">
            WHO AM I ONLINE?
          </a>
        </h1>
        {/* Above the search on wider screens, below it on phones. */}
        {!active && <p className="mt-6 hidden text-sm sm:block">{platformsLink}</p>}
        <div className="mt-10">
          <SearchPanel running={state.status === "running"} initialQuery={urlQuery} initialMode={urlMode} onSearch={search} onStop={stop} />
        </div>
        {!active && <p className="mt-6 text-sm sm:hidden">{platformsLink}</p>}
        <ProgressLine state={state} earliest={summary.earliest} latest={summary.latest} />
      </section>
      <Results state={state} summary={summary} />
    </main>
  );
}

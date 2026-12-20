"use client";

import type { SearchState } from "@/hooks/useSearch";
import { date, seconds } from "@/lib/format";

export default function ProgressLine({ state, earliest, latest }: { state: SearchState; earliest?: string; latest?: string }) {
  if (state.status === "idle") return null;
  const pct = state.total ? Math.round((state.checked / state.total) * 100) : 0;
  const running = state.status === "running";
  const found = state.profiles.length;
  const who = state.mode === "email" ? state.query : `@${state.query}`;

  return (
    <div className="mx-auto mt-4 w-full max-w-xl text-center text-sm" aria-live="polite">
      {state.status === "error" ? (
        <p className="text-danger">{state.error}</p>
      ) : (
        <>
          <div className="relative mb-2 h-0.5 overflow-hidden rounded bg-line">
            <div className="h-full bg-accent transition-[width] duration-300" style={{ width: `${running ? pct : 100}%` }} />
            {running && <div className="sweep absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-accent-soft/70 to-transparent" />}
          </div>
          <p className="text-ink-dim">
            {running ? (
              <>
                <span className="mr-1.5 inline-block h-2 w-2 animate-pulse rounded-full bg-accent align-middle" />
                <b className="text-ink">{state.checked.toLocaleString("en-US")}</b>/{state.total.toLocaleString("en-US")} platforms checked for{" "}
                <b className="text-ink">{who}</b> · <span className="text-accent">{found} found</span>
              </>
            ) : (
              <>
                <b className="text-accent">{found}</b> profiles found for <b className="text-ink">{who}</b>
                {state.status === "stopped" ? " · stopped" : ""} · {seconds(state.ms)}
              </>
            )}
          </p>
          {(earliest || latest) && (
            <p className="mt-1 text-xs text-ink-mute">
              {earliest && (
                <>
                  Earliest joined <b className="text-ink-dim">{date(earliest)}</b>
                </>
              )}
              {earliest && latest && " · "}
              {latest && (
                <>
                  Last active <b className="text-ink-dim">{date(latest)}</b>
                </>
              )}
            </p>
          )}
        </>
      )}
    </div>
  );
}

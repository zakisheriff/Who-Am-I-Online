"use client";

import { useEffect, useRef, useState } from "react";
import type { Mode } from "@/lib/types";
import Icon from "./Icon";

const MODES: { id: Mode; label: string; icon: "at" | "mail"; placeholder: string }[] = [
  { id: "username", label: "Username", icon: "at", placeholder: "username" },
  { id: "email", label: "Email", icon: "mail", placeholder: "name@example.com" },
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function SearchPanel({
  running,
  initialQuery,
  initialMode,
  onSearch,
  onStop,
}: {
  running: boolean;
  initialQuery: string;
  initialMode: Mode;
  onSearch: (q: string, m: Mode) => void;
  onStop: () => void;
}) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [q, setQ] = useState(initialQuery);
  const [err, setErr] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setQ(initialQuery);
    setMode(initialMode);
  }, [initialQuery, initialMode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (running) return onStop();
    const v = q.trim().replace(/^@/, "");
    if (!v) return setErr(mode === "email" ? "Enter an email" : "Enter a username");
    if (mode === "email" && !EMAIL.test(v)) return setErr("That email doesn't look right");
    if (mode === "username" && v.length > 40) return setErr("Usernames are 40 characters max");
    setErr("");
    onSearch(v, mode);
  };

  const current = MODES.find((m) => m.id === mode)!;

  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-xl" role="search">
      <div role="tablist" aria-label="Search by" className="mb-3 flex justify-center gap-1">
        {MODES.map((m) => {
          const on = m.id === mode;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={on}
              disabled={running}
              onClick={() => {
                setMode(m.id);
                setErr("");
                input.current?.focus();
              }}
              className={`flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm transition-all disabled:opacity-50 ${
                on ? "border-accent bg-accent text-on-accent" : "border-line text-ink-dim hover:border-line-strong hover:text-accent"
              }`}
            >
              <Icon name={m.icon} size={14} />
              {m.label}
            </button>
          );
        })}
      </div>

      <div className="flex gap-2">
        <label className={`panel group relative flex flex-1 items-center rounded-lg transition-shadow focus-within:box-glow ${err ? "border-danger" : ""}`}>
          <span className="pointer-events-none pl-3.5 text-ink-mute group-focus-within:text-accent">
            <Icon name="search" />
          </span>
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              if (err) setErr("");
            }}
            type={mode === "email" ? "email" : "text"}
            inputMode={mode === "email" ? "email" : "text"}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="search"
            placeholder={current.placeholder}
            aria-label={current.label}
            aria-invalid={!!err}
            readOnly={running}
            className="h-12 w-full bg-transparent px-3 text-[16px] text-ink outline-none placeholder:text-ink-mute"
          />
          <kbd className="mr-3 hidden rounded border border-line px-1.5 text-xs text-ink-mute sm:block">/</kbd>
        </label>
        <button
          type="submit"
          className={`flex h-12 items-center gap-2 rounded-lg px-5 text-sm font-semibold uppercase tracking-wider transition-all active:scale-[0.97] ${
            running ? "border border-danger bg-danger/10 text-danger hover:bg-danger/20" : "bg-accent text-on-accent hover:brightness-110"
          }`}
        >
          <Icon name={running ? "stop" : "arrow"} size={15} />
          {running ? "Stop" : "Search"}
        </button>
      </div>
      <p className={`mt-2 h-5 text-center text-xs ${err ? "text-danger" : "text-ink-mute"}`} aria-live="polite">
        {err || "Free forever · no sign up · nothing stored"}
      </p>
    </form>
  );
}

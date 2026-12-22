"use client";

import { useEffect, useRef, useState } from "react";
import { keepTextSelectable } from "@/lib/text-press";
import type { Mode } from "@/lib/types";
import { GlassButton, GlassInput, GlassSegmented } from "@zakisheriff/liquid-glass";
import { useTheme } from "@/lib/theme";
import Icon from "./Icon";

const MODES: { id: Mode; label: string; icon: "at" | "mail" | "phone"; placeholder: string }[] = [
  { id: "username", label: "Username", icon: "at", placeholder: "username" },
  { id: "email", label: "Email", icon: "mail", placeholder: "name@example.com" },
  { id: "phone", label: "Phone", icon: "phone", placeholder: "Enter a number like +14155550123" },
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s().-]{7,20}$/;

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
    let v = q.trim().replace(/^@/, "");
    if (!v) return setErr(mode === "email" ? "Enter an email" : mode === "phone" ? "Enter a phone number" : "Enter a username");
    const digits = v.replace(/\D/g, "");
    const looksPhone = PHONE.test(v) && digits.length >= 7 && digits.length <= 15 && (v.startsWith("+") || mode === "phone");
    // Detect what was typed, so the active tab never blocks a search.
    const kind: Mode = EMAIL.test(v) ? "email" : looksPhone ? "phone" : v.includes("@") ? mode : mode === "phone" ? "phone" : "username";
    if (kind === "email" && !EMAIL.test(v)) return setErr("That email doesn't look right");
    if (kind === "phone" && (!PHONE.test(v) || digits.length < 7 || digits.length > 15))
      return setErr("Enter a valid phone number like +14155550123");
    // Usernames can't contain spaces: "zaki sheriff" searches as "zakisheriff".
    if (kind === "username" && /\s/.test(v)) {
      v = v.replace(/\s+/g, "");
      setQ(v);
    }
    if (kind === "username" && v.length > 40) return setErr("Usernames are 40 characters max");
    setErr("");
    if (kind !== mode) setMode(kind);
    onSearch(v, kind);
  };

  const current = MODES.find((m) => m.id === mode)!;
  const tint = useTheme() === "battleworld" ? "#b8862c" : "#00ff41";

  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-xl" role="search" autoComplete="off">
      <div className="mb-3 flex justify-center">
        <GlassSegmented
          aria-label="Search by"
          options={MODES.map((m) => m.label)}
          value={MODES.findIndex((m) => m.id === mode)}
          onChange={(i) => {
            if (running) return;
            setMode(MODES[i].id);
            setErr("");
            input.current?.focus();
          }}
        />
      </div>

      <div className="flex items-stretch">
        <div className="search-field relative min-w-0 flex-1" onPointerDownCapture={keepTextSelectable}>
          <GlassInput
            key={tint}
            ref={input}
            type="search"
            name="q"
            data-1p-ignore=""
            data-lpignore="true"
            data-form-type="other"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              if (err) setErr("");
            }}
            onClear={running ? undefined : () => setQ("")}
            inputMode={mode === "email" ? "email" : mode === "phone" ? "tel" : "text"}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="search"
            placeholder={current.placeholder}
            aria-label={`Search by ${current.label.toLowerCase()}`}
            aria-invalid={!!err}
            readOnly={running}
            tint={tint}
          />
          <div className="absolute inset-y-0 right-1 flex items-center">
            <GlassButton
              key={tint}
              type="submit"
              size="sm"
              variant="filled"
              tint={running ? undefined : tint}
              destructive={running}
              aria-label={running ? "Stop search" : "Search"}
              title={running ? "Stop" : "Search"}
              icon={<Icon name={running ? "stop" : "search"} size={15} />}
            />
          </div>
        </div>
      </div>
      <p className={`mt-2 h-5 text-center text-xs ${err ? "text-danger" : "text-ink-mute"}`} aria-live="polite">
        {err}
      </p>
    </form>
  );
}

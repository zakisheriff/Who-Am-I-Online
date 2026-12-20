"use client";

import { THEMES, setTheme, useMounted, useTheme } from "@/lib/theme";

export default function ThemeSwitch() {
  const theme = useTheme();
  const mounted = useMounted();
  return (
    <div role="radiogroup" aria-label="Theme" className="panel flex rounded-md p-0.5 text-xs">
      {THEMES.map((t) => {
        const on = mounted && t.id === theme;
        return (
          <button
            key={t.id}
            role="radio"
            aria-checked={on}
            onClick={() => setTheme(t.id)}
            className={`rounded px-2.5 py-1 uppercase tracking-wider transition-colors ${
              on ? "bg-accent text-on-accent" : "text-ink-dim hover:text-accent"
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

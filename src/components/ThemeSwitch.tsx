"use client";

import { GlassSegmented } from "@zakisheriff/liquid-glass";
import { THEMES, setTheme, useMounted, useTheme } from "@/lib/theme";

export default function ThemeSwitch() {
  const theme = useTheme();
  const mounted = useMounted();
  return (
    <GlassSegmented
      size="sm"
      aria-label="Theme"
      options={THEMES.map((t) => t.label)}
      value={mounted ? THEMES.findIndex((t) => t.id === theme) : 0}
      onChange={(i) => setTheme(THEMES[i].id)}
    />
  );
}

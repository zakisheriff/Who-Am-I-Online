"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY as KEY } from "./theme-boot";

export type Theme = "matrix" | "battleworld";
export const THEMES: { id: Theme; label: string }[] = [
  { id: "battleworld", label: "Battleworld" },
  { id: "matrix", label: "Matrix" },
];

const listeners = new Set<() => void>();

function read(): Theme {
  const t = document.documentElement.dataset.skin;
  return t === "matrix" ? "matrix" : "battleworld";
}

export function setTheme(t: Theme) {
  document.documentElement.dataset.skin = t;
  document.documentElement.dataset.theme = t === "battleworld" ? "light" : "dark";
  try {
    localStorage.setItem(KEY, t);
  } catch {}
  listeners.forEach((l) => l());
}

export function useTheme(): Theme {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => "battleworld",
  );
}


const noop = () => () => {};

/** False during SSR and hydration, true once running in the browser. */
export function useMounted() {
  return useSyncExternalStore(noop, () => true, () => false);
}

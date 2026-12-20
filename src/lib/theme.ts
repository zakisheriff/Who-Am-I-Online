"use client";

import { useSyncExternalStore } from "react";

export type Theme = "matrix" | "battleworld";
export const THEMES: { id: Theme; label: string }[] = [
  { id: "matrix", label: "Matrix" },
  { id: "battleworld", label: "Battleworld" },
];

const KEY = "waio-theme";
const listeners = new Set<() => void>();

function read(): Theme {
  const t = document.documentElement.dataset.theme;
  return t === "battleworld" ? "battleworld" : "matrix";
}

export function setTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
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
    () => "matrix",
  );
}

/** Runs before paint so the saved theme never flashes. */
export const themeBootScript = `try{var t=localStorage.getItem("${KEY}");if(t==="battleworld"||t==="matrix")document.documentElement.dataset.theme=t;}catch(e){}`;

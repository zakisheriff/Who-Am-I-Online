"use client";

import { useCallback, useRef, useState } from "react";
import type { Category, Mode, Profile, StreamEvent } from "@/lib/types";

export type Miss = { platform: string; category: Category; url?: string; blocked: boolean };

export type SearchState = {
  status: "idle" | "running" | "done" | "stopped" | "error";
  query: string;
  mode: Mode;
  total: number;
  checked: number;
  profiles: Profile[];
  misses: Miss[];
  ms?: number;
  error?: string;
};

const initial: SearchState = { status: "idle", query: "", mode: "username", total: 0, checked: 0, profiles: [], misses: [] };

export function useSearch() {
  const [state, setState] = useState<SearchState>(initial);
  const ctrl = useRef<AbortController | null>(null);
  const started = useRef(0);

  const stop = useCallback(() => {
    ctrl.current?.abort();
    ctrl.current = null;
    setState((s) => (s.status === "running" ? { ...s, status: "stopped", ms: Date.now() - started.current } : s));
  }, []);

  const start = useCallback(async (query: string, mode: Mode) => {
    ctrl.current?.abort();
    const c = new AbortController();
    ctrl.current = c;
    started.current = Date.now();
    setState({ ...initial, status: "running", query, mode });

    let res: Response;
    try {
      res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, mode }),
        signal: c.signal,
      });
    } catch {
      if (!c.signal.aborted) setState((s) => ({ ...s, status: "error", error: "Network error. Try again." }));
      return;
    }
    if (!res.ok || !res.body) {
      const msg = await res.json().then((j: { error?: string }) => j.error).catch(() => undefined);
      setState((s) => ({ ...s, status: "error", error: msg ?? "Search failed. Try again." }));
      return;
    }

    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = "";
    let pending: Profile[] = [];
    let pendingMiss: Miss[] = [];
    let flushAt = 0;

    const apply = (events: StreamEvent[]) => {
      const add = pending;
      const miss = pendingMiss;
      pending = [];
      pendingMiss = [];
      if (!events.length && !add.length && !miss.length) return;
      setState((s) => {
        let next = s;
        for (const e of events) {
          if (e.type === "start") next = { ...next, total: e.total };
          else if (e.type === "progress") next = { ...next, checked: e.checked, total: e.total };
          else if (e.type === "done") next = { ...next, status: "done", checked: e.checked, ms: e.ms };
          else if (e.type === "error") next = { ...next, status: "error", error: e.message };
        }
        if (add.length) next = { ...next, profiles: [...next.profiles, ...add] };
        if (miss.length) next = { ...next, misses: [...next.misses, ...miss] };
        return next;
      });
    };

    try {
      let batch: StreamEvent[] = [];
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        let nl: number;
        while ((nl = buf.indexOf("\n")) >= 0) {
          const line = buf.slice(0, nl).trim();
          buf = buf.slice(nl + 1);
          if (!line) continue;
          try {
            const e = JSON.parse(line) as StreamEvent;
            if (e.type === "hit") pending.push(e.profile);
            else if (e.type === "miss") pendingMiss.push({ platform: e.platform, category: e.category, url: e.url, blocked: e.blocked });
            else batch.push(e);
          } catch {}
        }
        const now = performance.now();
        if (now - flushAt > 120) {
          flushAt = now;
          apply(batch);
          batch = [];
        }
      }
      apply(batch);
      setState((s) => (s.status === "running" ? { ...s, status: "done", ms: Date.now() - started.current } : s));
    } catch {
      // aborted by stop()
    }
  }, []);

  return { state, start, stop };
}

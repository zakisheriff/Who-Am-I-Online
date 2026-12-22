"use client";

import { useEffect, useRef } from "react";

const GLYPHS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ:=*+-<>|";

type Column = {
  y: number;
  speed: number;
  size: number;
  trail: string[];
  length: number;
};

function pick() {
  return GLYPHS[(Math.random() * GLYPHS.length) | 0];
}

export default function MatrixRain({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let cols: Column[] = [];
    let raf = 0;
    let last = 0;
    const base = 16;

    const makeColumn = (initial: boolean): Column => {
      const size = Math.random() < 0.15 ? base + 6 : Math.random() < 0.3 ? base - 6 : base;
      const length = 12 + ((Math.random() * 30) | 0);
      return {
        y: initial ? Math.random() * height * 1.6 - height * 0.4 : -length * size * Math.random(),
        speed: 0.35 + Math.random() * 0.9,
        size,
        length,
        trail: Array.from({ length }, pick),
      };
    };

    /*
     * Phones fire resize over and over while the page is pulled down or the address
     * bar slides, changing only the height. Sizing a canvas wipes it, so the rain only
     * restarts when the width changes, and otherwise grows without losing its columns.
     */
    const resize = () => {
      const box = canvas.parentElement ?? canvas;
      const w = box.clientWidth;
      const h = box.clientHeight;
      if (!w || !h || (w === width && h <= height)) return;
      const restart = w !== width;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = w;
      height = h;
      canvas.style.height = `${h}px`;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (restart) cols = Array.from({ length: Math.ceil(width / base) }, () => makeColumn(true));
      paint(!restart);
    };

    const paint = (still = false) => {
      ctx.clearRect(0, 0, width, height);

      cols.forEach((c, i) => {
        const x = i * base;
        ctx.font = `${c.size}px "MS Gothic", "Hiragino Kaku Gothic Pro", monospace`;
        if (!still) c.y += c.speed * c.size * 0.35;
        if (!still && Math.random() < 0.06) c.trail[(Math.random() * c.length) | 0] = pick();

        for (let k = 0; k < c.length; k++) {
          const y = c.y - k * c.size;
          if (y < -c.size || y > height + c.size) continue;
          if (k === 0) {
            ctx.fillStyle = "rgba(220,255,228,0.95)";
            ctx.shadowColor = "rgba(0,255,65,0.9)";
            ctx.shadowBlur = 10;
          } else {
            const a = Math.max(0, 1 - k / c.length);
            ctx.fillStyle = `rgba(0,${170 + ((a * 85) | 0)},65,${(a * 0.9).toFixed(3)})`;
            ctx.shadowBlur = 0;
          }
          ctx.fillText(c.trail[k], x, y);
        }
        ctx.shadowBlur = 0;

        if (c.y - c.length * c.size > height) cols[i] = makeColumn(false);
      });
    };

    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 33) return;
      last = t;
      paint();
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduce) raf = requestAnimationFrame(draw);

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none block h-full w-full ${className}`} />;
}

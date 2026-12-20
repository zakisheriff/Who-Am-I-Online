"use client";

import { useEffect, useRef } from "react";

type Vein = { pts: [number, number][]; width: number; gold: boolean };

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeVeins(w: number, h: number, rand: () => number): Vein[] {
  const veins: Vein[] = [];
  const spawn = (x: number, y: number, angle: number, len: number, width: number, gold: boolean, depth: number) => {
    const pts: [number, number][] = [[x, y]];
    let a = angle;
    const step = 9;
    for (let i = 0; i < len; i++) {
      a += rand() < 0.22 ? (rand() - 0.5) * 1.3 : (rand() - 0.5) * 0.1;
      x += Math.cos(a) * step;
      y += Math.sin(a) * step;
      pts.push([x, y]);
      if (depth < 1 && rand() < 0.02) spawn(x, y, a + (rand() - 0.5) * 1.6, len * 0.45, width * 0.55, gold, depth + 1);
      if (x < -40 || y < -40 || x > w + 40 || y > h + 40) break;
    }
    veins.push({ pts, width, gold });
  };

  const corners: [number, number, number][] = [
    [-10, h * 0.22, 0.35],
    [w + 10, h * 0.12, 2.6],
    [w * 0.92, h + 10, -2.0],
    [w * 0.06, h + 10, -1.1],
  ];
  corners.forEach(([x, y, a]) => spawn(x, y, a, 26 + rand() * 22, 1.4 + rand() * 1.2, true, 0));
  for (let i = 0; i < 6; i++) spawn(rand() * w, rand() * h, rand() * Math.PI * 2, 20 + rand() * 30, 0.6, false, 1);
  return veins;
}

export default function MarbleBackdrop({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let veins: Vein[] = [];
    let w = 0;
    let h = 0;
    let start = 0;
    let animated = false;

    const paintBase = () => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#f7f4ee");
      g.addColorStop(0.5, "#eee9df");
      g.addColorStop(1, "#f4f0e8");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      const rand = rng(7);
      for (let i = 0; i < 14; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const r = 120 + rand() * 360;
        const cloud = ctx.createRadialGradient(x, y, 0, x, y, r);
        const shade = rand() < 0.5 ? "205,198,186" : "255,255,255";
        cloud.addColorStop(0, `rgba(${shade},${0.18 + rand() * 0.2})`);
        cloud.addColorStop(1, `rgba(${shade},0)`);
        ctx.fillStyle = cloud;
        ctx.fillRect(0, 0, w, h);
      }
    };

    const strokeVein = (v: Vein, upto: number) => {
      const n = Math.min(v.pts.length, Math.floor(upto));
      if (n < 2) return;
      ctx.beginPath();
      ctx.moveTo(v.pts[0][0], v.pts[0][1]);
      for (let i = 1; i < n; i++) ctx.lineTo(v.pts[i][0], v.pts[i][1]);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (v.gold) {
        ctx.strokeStyle = "rgba(140,98,24,0.35)";
        ctx.lineWidth = v.width + 1.6;
        ctx.stroke();
        const g = ctx.createLinearGradient(v.pts[0][0], v.pts[0][1], v.pts[n - 1][0], v.pts[n - 1][1]);
        g.addColorStop(0, "#c8932a");
        g.addColorStop(0.5, "#f3cd6b");
        g.addColorStop(1, "#b07a1c");
        ctx.strokeStyle = g;
        ctx.lineWidth = v.width;
      } else {
        ctx.strokeStyle = "rgba(150,140,125,0.18)";
        ctx.lineWidth = v.width;
      }
      ctx.stroke();
    };

    const frame = (t: number) => {
      if (!start) start = t;
      const p = reduce ? 1 : Math.min(1, (t - start) / 2600);
      const ease = 1 - Math.pow(1 - p, 3);
      paintBase();
      veins.forEach((v) => strokeVein(v, v.pts.length * ease));
      if (p < 1) raf = requestAnimationFrame(frame);
      else animated = true;
    };

    const resize = () => {
      const nextW = canvas.clientWidth;
      const nextH = canvas.clientHeight;
      // Mobile browsers fire resize when the address bar hides/shows during scroll;
      // ignore height-only changes once drawn so the gold veins never re-loop.
      if (animated && nextW === w && Math.abs(nextH - h) < 160) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = nextW;
      h = nextH;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      veins = makeVeins(w, h, rng(42));
      cancelAnimationFrame(raf);
      if (reduce || animated) {
        frame(1e9);
      } else {
        start = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none h-full w-full ${className}`} />;
}

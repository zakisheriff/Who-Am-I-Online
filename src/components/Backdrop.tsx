"use client";

import { useEffect, useRef } from "react";
import MatrixRain from "./MatrixRain";
import MarbleBackdrop from "./MarbleBackdrop";
import { useMounted, useTheme } from "@/lib/theme";

export default function Backdrop() {
  const theme = useTheme();
  const mounted = useMounted();
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (theme !== "battleworld" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        if (layer.current) layer.current.style.transform = `perspective(1200px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 3).toFixed(2)}deg) scale(1.06)`;
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [theme, mounted]);

  if (!mounted) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      {theme === "battleworld" ? (
        <div ref={layer} className="h-full w-full transition-transform duration-700 ease-out" style={{ transform: "scale(1.06)" }}>
          <MarbleBackdrop />
        </div>
      ) : (
        <>
          <MatrixRain className="opacity-80" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.55)_55%,rgba(0,0,0,0.3)_100%)]" />
        </>
      )}
    </div>
  );
}

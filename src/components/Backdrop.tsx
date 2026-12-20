"use client";

import MatrixRain from "./MatrixRain";
import MarbleBackdrop from "./MarbleBackdrop";
import { useMounted, useTheme } from "@/lib/theme";

export default function Backdrop() {
  const theme = useTheme();
  const mounted = useMounted();
  if (!mounted) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      {theme === "battleworld" ? (
        <MarbleBackdrop />
      ) : (
        <>
          <MatrixRain className="opacity-80" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.55)_55%,rgba(0,0,0,0.3)_100%)]" />
        </>
      )}
    </div>
  );
}

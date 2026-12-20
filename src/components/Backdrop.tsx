"use client";

import MatrixRain from "./MatrixRain";
import MarbleBackdrop from "./MarbleBackdrop";
import { useTheme } from "@/lib/theme";

export default function Backdrop() {
  const theme = useTheme();
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      {theme === "battleworld" ? (
        <MarbleBackdrop />
      ) : (
        <>
          <MatrixRain className="opacity-80" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0.3)_75%)]" />
        </>
      )}
    </div>
  );
}

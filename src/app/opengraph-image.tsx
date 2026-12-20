import { ImageResponse } from "next/og";
import { TOTAL_PLATFORMS } from "@/lib/engine";

export const alt = "Who Am I Online: free digital footprint search";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const cols = Array.from({ length: 40 }, (_, i) => i);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#000", color: "#00ff41", fontFamily: "monospace", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", opacity: 0.25 }}>
          {cols.map((i) => (
            <div key={i} style={{ width: 30, display: "flex", flexDirection: "column", fontSize: 22, marginTop: (i * 97) % 300 - 200 }}>
              {"ｱｲｳｴｵ01ｶｷｸ10ｹｺ".split("").map((c, j) => (
                <span key={j}>{c}</span>
              ))}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 92, fontWeight: 700, textShadow: "0 0 24px #00ff41" }}>Who are you online?</div>
        <div style={{ fontSize: 34, color: "#e4ffe9", marginTop: 24 }}>{`Search ${TOTAL_PLATFORMS.toLocaleString("en-US")} platforms by username or email`}</div>
        <div style={{ fontSize: 28, color: "#9fe6b1", marginTop: 16 }}>whoamionline.theatom.lk</div>
      </div>
    ),
    size,
  );
}

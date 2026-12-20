import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Backdrop from "@/components/Backdrop";
import { themeBootScript } from "@/lib/theme-boot";
import "@zakisheriff/liquid-glass/styles.css";
import "./globals.css";

const jetbrains = localFont({
  variable: "--font-jetbrains",
  display: "swap",
  src: [
    { path: "../../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-600-normal.woff2", weight: "600" },
    { path: "../../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2", weight: "700" },
  ],
});

const vt = localFont({
  variable: "--font-vt",
  display: "swap",
  src: "../../node_modules/@fontsource/vt323/files/vt323-latin-400-normal.woff2",
});

const bebas = localFont({
  variable: "--font-bebas",
  display: "swap",
  src: "../../node_modules/@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff2",
});

export const metadata: Metadata = {
  title: "Who Am I Online",
  description: "Free digital footprint search. Find every public profile tied to a username or email.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-skin="matrix"
      data-theme="dark"
      suppressHydrationWarning
      className={`${jetbrains.variable} ${vt.variable} ${bebas.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="scanlines relative flex min-h-full flex-col">
        <Backdrop />
        {children}
      </body>
    </html>
  );
}

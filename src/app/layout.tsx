import type { Metadata, Viewport } from "next";
import { Bebas_Neue, JetBrains_Mono, VT323 } from "next/font/google";
import Backdrop from "@/components/Backdrop";
import { themeBootScript } from "@/lib/theme-boot";
import "@zakisheriff/liquid-glass/styles.css";
import "./globals.css";

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const vt = VT323({
  variable: "--font-vt",
  weight: "400",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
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

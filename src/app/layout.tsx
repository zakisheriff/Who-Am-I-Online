import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, VT323 } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Who Am I Online",
  description: "Free digital footprint search. Find every public profile tied to a username or email.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jetbrains.variable} ${vt.variable} h-full`}>
      <body className="scanlines relative flex min-h-full flex-col">{children}</body>
    </html>
  );
}

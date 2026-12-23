import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Backdrop from "@/components/Backdrop";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { themeBootScript } from "@/lib/theme-boot";
import "@zakisheriff/liquid-glass/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} by ${SITE.author} - ${SITE.tagline}`, template: `%s - ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.author, url: SITE.url }],
  creator: SITE.author,
  publisher: SITE.author,
  category: "privacy",
  alternates: { canonical: "/", types: { "application/rss+xml": "/blog/rss.xml" } },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} by ${SITE.author} - ${SITE.tagline}`,
    description: SITE.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: `${SITE.name} by ${SITE.author} - ${SITE.tagline}`, description: SITE.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { email: false, telephone: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-skin="battleworld"
      data-theme="light"
      suppressHydrationWarning
      className="h-full"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="scanlines relative flex min-h-full flex-col">
        <Backdrop />
        {children}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                name: SITE.name,
                url: SITE.url,
                description: SITE.description,
                potentialAction: {
                  "@type": "SearchAction",
                  target: { "@type": "EntryPoint", urlTemplate: `${SITE.url}/?u={search_term_string}` },
                  "query-input": "required name=search_term_string",
                },
              },
              {
                "@type": "WebApplication",
                name: SITE.name,
                url: SITE.url,
                applicationCategory: "SecurityApplication",
                operatingSystem: "Any",
                isAccessibleForFree: true,
                offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
                featureList: [
                  "Username search across 250+ top sites",
                  "Email search via public profiles",
                  "Dating, adult, gaming, forum and tech coverage",
                  "Export as report, text, CSV or JSON",
                  "Direct links to delete each account",
                ],
              },
              {
                "@type": "Organization",
                name: SITE.author,
                url: SITE.url,
                logo: SITE.logo,
                sameAs: [SITE.repo],
              },
            ],
          }}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

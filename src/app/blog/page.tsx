import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Page from "@/components/Page";
import { POSTS } from "@/content";
import { date } from "@/lib/format";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guides to finding, understanding and deleting your digital footprint: usernames, emails, old accounts, dating, gaming and adult sites.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  return (
    <Page>
      <h1 className="text-glow font-display text-5xl tracking-[var(--display-tracking)] text-accent sm:text-6xl">Blog</h1>
      <ul className="mt-8 space-y-3">
        {POSTS.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className="panel tilt block rounded-3xl p-5">
              <time dateTime={p.date} className="text-xs text-ink-mute">
                {date(p.date)}
              </time>
              <h2 className="mt-1 text-lg font-semibold text-ink">{p.title}</h2>
              <p className="mt-1 text-sm text-ink-dim">{p.description}</p>
            </Link>
          </li>
        ))}
      </ul>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${SITE.name} Blog`,
          url: `${SITE.url}/blog`,
          blogPost: POSTS.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE.url}/blog/${p.slug}`, datePublished: p.date })),
        }}
      />
    </Page>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Page from "@/components/Page";
import { POSTS, postBySlug } from "@/content";
import { date } from "@/lib/format";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = postBySlug((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date, url: `/blog/${post.slug}` },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = postBySlug((await params).slug);
  if (!post) notFound();
  const others = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <Page>
      <article>
        <Link href="/blog" className="text-xs text-ink-mute hover:text-accent">
          ← Blog
        </Link>
        <h1 className="mt-3 text-3xl font-semibold leading-tight text-ink sm:text-4xl">{post.title}</h1>
        <time dateTime={post.date} className="mt-2 block text-xs text-ink-mute">
          {date(post.date)}
        </time>
        <p className="panel mt-6 rounded-xl p-4 text-[15px] leading-relaxed text-ink">{post.tldr}</p>
        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink-dim">
          {post.body.map((b, i) =>
            b.h ? (
              <h2 key={i} className="pt-3 text-xl font-semibold text-accent">
                {b.h}
              </h2>
            ) : b.p ? (
              <p key={i}>{b.p}</p>
            ) : b.ul ? (
              <ul key={i} className="list-disc space-y-1 pl-5">
                {b.ul.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            ) : b.ol ? (
              <ol key={i} className="list-decimal space-y-1 pl-5">
                {b.ol.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            ) : null,
          )}
        </div>
        {post.faq && (
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-accent">Questions</h2>
            <dl className="mt-3 space-y-3">
              {post.faq.map((f) => (
                <div key={f.q} className="panel rounded-xl p-4">
                  <dt className="font-semibold text-ink">{f.q}</dt>
                  <dd className="mt-1 text-sm text-ink-dim">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        <Link href="/" className="panel tilt mt-10 block rounded-xl p-5 text-center text-ink">
          Search your username now <span className="text-accent">→</span>
        </Link>
      </article>
      <nav className="mt-10 grid gap-3 sm:grid-cols-3" aria-label="More posts">
        {others.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="panel tilt rounded-xl p-4 text-sm text-ink">
            {p.title}
          </Link>
        ))}
      </nav>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            abstract: post.tldr,
            datePublished: post.date,
            dateModified: post.date,
            keywords: post.tags.join(", "),
            mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
            author: { "@type": "Organization", name: SITE.author, url: SITE.url },
            publisher: { "@type": "Organization", name: SITE.author, url: SITE.url },
          },
          ...(post.faq
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: post.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
                },
              ]
            : []),
        ]}
      />
    </Page>
  );
}

import { POSTS } from "@/content";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

/** Every guide in plain text, for answer engines that read whole sites. */
export function GET() {
  const posts = POSTS.map((p) => {
    const body = p.body
      .map((b) => (b.h ? `\n### ${b.h}` : b.p ? b.p : b.ul ? b.ul.map((x) => `- ${x}`).join("\n") : b.ol ? b.ol.map((x, i) => `${i + 1}. ${x}`).join("\n") : ""))
      .join("\n\n");
    const faq = p.faq?.length ? `\n\n### Questions\n${p.faq.map((f) => `**${f.q}** ${f.a}`).join("\n\n")}` : "";
    return `## ${p.title}\nURL: ${SITE.url}/blog/${p.slug}\nPublished: ${p.date}\n\n${p.tldr}\n\n${body}${faq}`;
  }).join("\n\n---\n\n");
  return new Response(`# ${SITE.name}: full guides\n\n> ${SITE.description}\n\n${posts}\n`, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}

import { POSTS } from "@/content";
import { TOTAL_PLATFORMS } from "@/lib/engine";
import { SITE } from "@/lib/site";

/** llms.txt: a plain map of the site for AI answer engines. */
export function GET() {
  const body = `# ${SITE.name}

> ${SITE.description}

${SITE.name} is a free digital footprint search. Type a username, email or phone number and it checks ${TOTAL_PLATFORMS.toLocaleString("en-US")} public platforms in about a minute: social networks, developer sites, gaming, dating, adult, forums, music, video, shopping and work sites. Every result, every field and every export is free. There are no accounts, no paywall and nothing is stored.

## Key facts
- Price: free, no sign up
- Search types: username, email, phone
- Platforms checked: ${TOTAL_PLATFORMS.toLocaleString("en-US")}
- Results: profile picture, name, bio, location, followers, join and last active dates, linked accounts, plus a list of every platform checked with found, not found and could not verify
- Exports: printable report, text, CSV, JSON
- Each result links to the platform's account deletion page where one exists
- Privacy: no search history, no database, no logins or private APIs used
- Source code: ${SITE.repo}

## Pages
- [Search](${SITE.url}/): run a username, email or phone search
- [Platforms](${SITE.url}/platforms): browse all ${TOTAL_PLATFORMS.toLocaleString("en-US")} supported platforms
- [Blog](${SITE.url}/blog): guides to finding and deleting accounts
- [Privacy](${SITE.url}/privacy): what is and is not stored

## Guides
${POSTS.map((p) => `- [${p.title}](${SITE.url}/blog/${p.slug}): ${p.description}`).join("\n")}

## Full text
- [llms-full.txt](${SITE.url}/llms-full.txt)
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}

import type { Metadata } from "next";
import Page from "@/components/Page";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Who Am I Online stores no searches, no results and no accounts. Here is exactly what happens when you search.",
  alternates: { canonical: "/privacy" },
};

const ITEMS: [string, string][] = [
  ["What we store", "Nothing. Searches run on demand and results stream straight to your browser. There is no database of searches, results or users."],
  ["Accounts", "There are none. No sign up, no login, no email collection."],
  ["What a search does", "It requests public profile pages and public APIs for the username or email you typed, and checks whether a profile exists. It never logs in, never uses private APIs and never triggers password resets."],
  ["Email searches", "Only public profiles tied to the email (such as Gravatar) are checked, plus a username search on the part before the @. We never test whether an email is registered on a site."],
  ["Analytics", "We use privacy-friendly, cookie-free page analytics to count visits. Search terms are not sent to analytics."],
  ["Exports", "Reports, CSV and JSON exports are generated in your browser and never uploaded."],
  ["Removing a result", "Results come from the sites themselves. To remove one, delete or privatize the account on that site; each card links to its deletion page where one exists."],
  ["Source", "The code is open source on GitHub, so you can check all of this yourself."],
];

export default function Privacy() {
  return (
    <Page>
      <h1 className="text-glow font-display text-5xl tracking-[var(--display-tracking)] text-accent sm:text-6xl">Privacy</h1>
      <dl className="mt-8 space-y-3">
        {ITEMS.map(([t, d]) => (
          <div key={t} className="panel rounded-3xl p-5">
            <dt className="font-semibold text-ink">{t}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-ink-dim">{d}</dd>
          </div>
        ))}
      </dl>
    </Page>
  );
}

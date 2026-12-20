import type { Metadata } from "next";
import Page from "@/components/Page";
import PlatformList from "@/components/PlatformList";
import { platformList, TOTAL_PLATFORMS } from "@/lib/engine";

export const metadata: Metadata = {
  title: "Platforms",
  description: `Every one of the ${TOTAL_PLATFORMS.toLocaleString("en-US")} platforms Who Am I Online checks for a username: social, tech, gaming, dating, adult, forums, music, video, shopping and work sites.`,
  alternates: { canonical: "/platforms" },
};

export default function Platforms() {
  return (
    <Page wide>
      <h1 className="text-glow font-display text-5xl tracking-[var(--display-tracking)] text-accent sm:text-6xl">Platforms</h1>
      <p className="mt-3 text-sm text-ink-dim">{TOTAL_PLATFORMS.toLocaleString("en-US")} sites checked on every search.</p>
      <PlatformList items={platformList()} />
    </Page>
  );
}

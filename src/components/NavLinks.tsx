"use client";

import { GlassButton } from "@zakisheriff/liquid-glass";
import { usePathname, useRouter } from "next/navigation";
import { siGithub } from "simple-icons";
import { SITE } from "@/lib/site";
import Icon, { Glyph } from "./Icon";

/** Home shows Blog; every other page shows Search, which leads home. */
export function PageLink() {
  const home = usePathname() === "/";
  const router = useRouter();
  const to = home ? "/blog" : "/";
  return (
    <GlassButton
      size="sm"
      href={to}
      icon={home ? undefined : <Icon name="search" size={15} />}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        router.push(to);
      }}
    >
      {home ? "Blog" : "Search"}
    </GlassButton>
  );
}

export function GitHubLink() {
  return <GlassButton size="sm" href={SITE.repo} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub" icon={<Glyph path={siGithub.path} size={17} />} />;
}

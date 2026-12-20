"use client";

import { GlassButton } from "@zakisheriff/liquid-glass";
import { usePathname, useRouter } from "next/navigation";
import { siGithub } from "simple-icons";
import { SITE } from "@/lib/site";
import Icon, { Glyph } from "./Icon";

/** Away from home, a Search button leads back. Home needs none (Blog is in the footer). */
export function PageLink() {
  const home = usePathname() === "/";
  const router = useRouter();
  const to = "/";
  if (home) return null;
  return (
    <GlassButton
      size="sm"
      href={to}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        router.push(to);
      }}
    >
      <span className="inline-flex items-center gap-1.5">
        Search
        <Icon name="search" size={15} />
      </span>
    </GlassButton>
  );
}

export function GitHubLink() {
  return <GlassButton size="sm" href={SITE.repo} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub" icon={<Glyph path={siGithub.path} size={17} />} />;
}

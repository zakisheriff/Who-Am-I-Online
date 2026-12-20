import type { Extractor } from "../checks";
import { bandlab } from "./bandlab";
import { bluesky } from "./bluesky";
import { chess } from "./chess";
import { codeforces } from "./codeforces";
import { codewars } from "./codewars";
import { devto } from "./devto";
import { dockerhub } from "./dockerhub";
import { duolingo } from "./duolingo";
import { facebook } from "./facebook";
import { fragment } from "./fragment";
import { freelancer } from "./freelancer";
import { gettr } from "./gettr";
import { github } from "./github";
import { gitlab } from "./gitlab";
import { gravatar } from "./gravatar";
import { hackernews } from "./hackernews";
import { huggingface } from "./huggingface";
import { instagram } from "./instagram";
import { keybase } from "./keybase";
import { leetcode } from "./leetcode";
import { lichess } from "./lichess";
import { linkedin } from "./linkedin";
import { mastodon } from "./mastodon";
import { npm } from "./npm";
import { paypal } from "./paypal";
import { pypi } from "./pypi";
import { reddit } from "./reddit";
import { roblox } from "./roblox";
import { steam } from "./steam";
import { threads } from "./threads";
import { tiktok } from "./tiktok";
import { wikipedia } from "./wikipedia";
import { x } from "./x";
import { youtube } from "./youtube";

/** Rich API checks, keyed by the host their catalog duplicates live on. */
export const EXTRACTORS: { x: Extractor; hosts: string[] }[] = [
  { x: instagram, hosts: ["instagram.com"] },
  { x: facebook, hosts: ["facebook.com"] },
  { x: threads, hosts: ["threads.com", "threads.net"] },
  { x: x, hosts: ["x.com", "twitter.com"] },
  { x: tiktok, hosts: ["tiktok.com"] },
  { x: linkedin, hosts: ["linkedin.com"] },
  { x: youtube, hosts: ["youtube.com"] },
  { x: bandlab, hosts: ["bandlab.com"] },
  { x: gettr, hosts: ["gettr.com"] },
  { x: github, hosts: ["github.com"] },
  { x: gitlab, hosts: ["gitlab.com"] },
  { x: freelancer, hosts: ["freelancer.com"] },
  { x: pypi, hosts: ["pypi.org"] },
  { x: paypal, hosts: ["paypal.com", "paypal.me"] },
  { x: fragment, hosts: ["fragment.com"] },
  { x: reddit, hosts: ["reddit.com", "old.reddit.com"] },
  { x: bluesky, hosts: ["bsky.app"] },
  { x: mastodon, hosts: ["mastodon.social", "mstdn.social", "infosec.exchange"] },
  { x: devto, hosts: ["dev.to"] },
  { x: hackernews, hosts: ["news.ycombinator.com"] },
  { x: keybase, hosts: ["keybase.io"] },
  { x: chess, hosts: ["chess.com"] },
  { x: lichess, hosts: ["lichess.org"] },
  { x: codeforces, hosts: ["codeforces.com"] },
  { x: codewars, hosts: ["codewars.com"] },
  { x: leetcode, hosts: ["leetcode.com"] },
  { x: huggingface, hosts: ["huggingface.co"] },
  { x: dockerhub, hosts: ["hub.docker.com"] },
  { x: npm, hosts: ["npmjs.com"] },
  { x: roblox, hosts: ["roblox.com"] },
  { x: steam, hosts: ["steamcommunity.com"] },
  { x: duolingo, hosts: ["duolingo.com"] },
  { x: wikipedia, hosts: ["en.wikipedia.org"] },
  { x: gravatar, hosts: ["gravatar.com", "en.gravatar.com"] },
];

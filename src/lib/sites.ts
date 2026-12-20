import type { Category } from "./types";

/**
 * A plain profile page check. A hit needs:
 *  - an HTTP 200 (or `okStatus`) from `probe ?? url`
 *  - none of `absent` and, when given, one of `present` in the body
 *  - the final URL to still contain the username, unless `anyUrl`
 * Open Graph tags on the page then fill name, avatar and bio.
 */
export type SiteDef = {
  id: string;
  name: string;
  category: Category;
  icon?: string;
  url: string;
  probe?: string;
  absent?: string[];
  present?: string[];
  okStatus?: number[];
  anyUrl?: boolean;
  pattern?: RegExp;
  lower?: boolean;
  /** Use OG meta from the page for name/avatar/bio. Defaults to true. */
  meta?: boolean;
  /** Read this many bytes instead of the default cap (for heavy pages). */
  maxBytes?: number;
  /** Page titles that mean "no such user" even on a 200. */
  deadTitles?: string[];
  /** Final URLs containing any of these mean the site bounced us. */
  rejectUrl?: string[];
  /** A real username used by the site verifier script. */
  known: string;
};

const W = /^[a-z0-9_]{2,30}$/i;
const WD = /^[a-z0-9_.-]{2,40}$/i;
const SUB = /^[a-z0-9-]{2,40}$/i;

export const SITES: SiteDef[] = [
  // social
  { id: "sharechat", name: "ShareChat", category: "social", icon: "siSharechat", url: "https://sharechat.com/profile/{u}", pattern: WD, known: "manichow" },
  { id: "lofter", name: "LOFTER", category: "social", url: "https://{u}.lofter.com/", pattern: SUB, anyUrl: true, meta: false, known: "manichow" },
  { id: "pinterest", name: "Pinterest", category: "social", icon: "siPinterest", url: "https://www.pinterest.com/{u}/", probe: "https://www.pinterest.com/{u}/feed.rss", present: ["<rss"], meta: false, pattern: W, known: "marthastewart" },
  { id: "telegram", name: "Telegram", category: "social", icon: "siTelegram", url: "https://t.me/{u}", present: ["tgme_page_title"], pattern: /^[a-z][a-z0-9_]{4,31}$/i, known: "durov" },
  { id: "tumblr", name: "Tumblr", category: "social", icon: "siTumblr", url: "https://{u}.tumblr.com", pattern: SUB, known: "staff" },
  { id: "vk", name: "VK", category: "social", icon: "siVk", url: "https://vk.com/{u}", absent: ["404 Not Found", "Page not found"], pattern: WD, known: "durov" },
  { id: "snapchat", name: "Snapchat", category: "social", icon: "siSnapchat", url: "https://www.snapchat.com/add/{u}", pattern: /^[a-z][a-z0-9_.-]{2,14}$/i, known: "djkhaled305" },
  { id: "linktree", name: "Linktree", category: "social", icon: "siLinktree", url: "https://linktr.ee/{u}", pattern: WD, known: "selenagomez" },
  { id: "ngl", name: "NGL", category: "social", url: "https://ngl.link/{u}", pattern: WD, known: "misfxr" },
  { id: "beacons", name: "Beacons", category: "social", url: "https://beacons.ai/{u}", pattern: WD, known: "tiffanyferg" },
  { id: "aboutme", name: "About.me", category: "social", icon: "siAboutdotme", url: "https://about.me/{u}", pattern: WD, known: "john" },
  { id: "disqus", name: "Disqus", category: "community", icon: "siDisqus", url: "https://disqus.com/by/{u}/", pattern: WD, known: "disqus" },
  { id: "9gag", name: "9GAG", category: "community", url: "https://9gag.com/u/{u}", pattern: W, known: "9gag" },
  { id: "pixelfed", name: "Pixelfed", category: "social", icon: "siPixelfed", url: "https://pixelfed.social/{u}", absent: ["Page not found"], pattern: W, known: "dansup" },

  // video & streaming
  { id: "vimeo", name: "Vimeo", category: "video", icon: "siVimeo", url: "https://vimeo.com/{u}", pattern: W, known: "blakewhitman" },
  { id: "rumble", name: "Rumble", category: "video", icon: "siRumble", url: "https://rumble.com/user/{u}", pattern: W, known: "rumble" },

  // music
  { id: "smule", name: "Smule", category: "music", icon: "siSmule", url: "https://www.smule.com/{u}", absent: ["Page Not Found"], pattern: WD, known: "manichow" },
  { id: "soundcloud", name: "SoundCloud", category: "music", icon: "siSoundcloud", url: "https://soundcloud.com/{u}", pattern: WD, known: "skrillex" },
  { id: "mixcloud", name: "Mixcloud", category: "music", icon: "siMixcloud", url: "https://www.mixcloud.com/{u}/", probe: "https://api.mixcloud.com/{u}/", meta: false, pattern: WD, known: "mixcloud" },
  { id: "genius", name: "Genius", category: "music", icon: "siGenius", url: "https://genius.com/{u}", pattern: WD, known: "kanyewest" },

  // art & design
  { id: "dribbble", name: "Dribbble", category: "art", icon: "siDribbble", url: "https://dribbble.com/{u}", pattern: WD, known: "dribbble" },
  { id: "deviantart", name: "DeviantArt", category: "art", icon: "siDeviantart", url: "https://www.deviantart.com/{u}", pattern: WD, known: "deviantart" },
  { id: "flickr", name: "Flickr", category: "art", icon: "siFlickr", url: "https://www.flickr.com/people/{u}/", pattern: WD, known: "flickr" },
  { id: "vsco", name: "VSCO", category: "art", icon: "siVsco", url: "https://vsco.co/{u}/gallery", pattern: WD, known: "vsco" },
  { id: "sketchfab", name: "Sketchfab", category: "art", icon: "siSketchfab", url: "https://sketchfab.com/{u}", pattern: WD, known: "sketchfab" },

  // writing
  { id: "medium", name: "Medium", category: "writing", icon: "siMedium", url: "https://medium.com/@{u}", deadTitles: ["Medium"], pattern: WD, known: "ev" },
  { id: "substack", name: "Substack", category: "writing", icon: "siSubstack", url: "https://{u}.substack.com", pattern: SUB, known: "platformer" },
  { id: "hashnode", name: "Hashnode", category: "writing", icon: "siHashnode", url: "https://hashnode.com/@{u}", deadTitles: ["User not found | Hashnode"], pattern: WD, known: "sandeep" },
  { id: "wordpress", name: "WordPress", category: "writing", icon: "siWordpress", url: "https://{u}.wordpress.com", pattern: SUB, known: "matt" },
  { id: "wattpad", name: "Wattpad", category: "writing", icon: "siWattpad", url: "https://www.wattpad.com/user/{u}", pattern: WD, known: "wattpad" },
  { id: "ao3", name: "Archive of Our Own", category: "writing", icon: "siArchiveofourown", url: "https://archiveofourown.org/users/{u}", pattern: WD, known: "astolat" },
  { id: "habr", name: "Habr", category: "writing", icon: "siHabr", url: "https://habr.com/en/users/{u}/", pattern: WD, known: "boomburum" },

  // developer
  { id: "poe", name: "Poe", category: "dev", icon: "siPoe", url: "https://poe.com/{u}", present: [" - Poe</title>"], pattern: WD, known: "manichow" },
  { id: "replicate", name: "Replicate", category: "dev", icon: "siReplicate", url: "https://replicate.com/{u}", pattern: WD, known: "zeke" },
  { id: "codepen", name: "CodePen", category: "dev", icon: "siCodepen", url: "https://codepen.io/{u}", pattern: WD, known: "chriscoyier" },
  { id: "exercism", name: "Exercism", category: "dev", icon: "siExercism", url: "https://exercism.org/profiles/{u}", pattern: WD, known: "iHiD" },
  { id: "pastebin", name: "Pastebin", category: "dev", url: "https://pastebin.com/u/{u}", pattern: WD, known: "pastebin" },
  { id: "hackerone", name: "HackerOne", category: "dev", icon: "siHackerone", url: "https://hackerone.com/{u}", pattern: WD, known: "hackerone" },

  // gaming
  { id: "minecraft", name: "Minecraft", category: "gaming", icon: "siMinecraft", url: "https://namemc.com/profile/{u}", probe: "https://api.mojang.com/users/profiles/minecraft/{u}", present: ['"id"'], meta: false, pattern: /^[a-z0-9_]{3,16}$/i, known: "Notch" },
  { id: "itchio", name: "itch.io", category: "gaming", icon: "siItchdotio", url: "https://{u}.itch.io", pattern: SUB, known: "leafo" },
  { id: "osu", name: "osu!", category: "gaming", icon: "siOsu", url: "https://osu.ppy.sh/users/{u}", anyUrl: true, pattern: WD, known: "peppy" },
  { id: "speedrun", name: "Speedrun.com", category: "gaming", icon: "siSpeedrundotcom", url: "https://www.speedrun.com/users/{u}", probe: "https://www.speedrun.com/api/v1/users/{u}", present: ['"data"'], meta: false, anyUrl: true, pattern: WD, known: "Cosmo" },
  { id: "xbox", name: "Xbox", category: "gaming", url: "https://www.xboxgamertag.com/search/{u}", absent: ["Gamertag doesn't exist"], pattern: /^[a-z0-9 ]{1,15}$/i, known: "Major Nelson" },

  // entertainment
  { id: "letterboxd", name: "Letterboxd", category: "other", icon: "siLetterboxd", url: "https://letterboxd.com/{u}/", pattern: W, known: "dave" },
  { id: "tmdb", name: "TMDB", category: "video", icon: "siThemoviedatabase", url: "https://www.themoviedb.org/u/{u}", deadTitles: ["Page Not Found — The Movie Database (TMDB)"], pattern: WD, known: "travisbell" },
  { id: "scratch", name: "Scratch", category: "other", icon: "siScratch", url: "https://scratch.mit.edu/users/{u}/", probe: "https://api.scratch.mit.edu/users/{u}", present: ['"username"'], meta: false, pattern: /^[a-z0-9_-]{3,20}$/i, known: "griffpatch" },
  { id: "instructables", name: "Instructables", category: "other", icon: "siInstructables", url: "https://www.instructables.com/member/{u}/", pattern: WD, known: "randofo" },
  { id: "thingiverse", name: "Thingiverse", category: "other", icon: "siThingiverse", url: "https://www.thingiverse.com/{u}", deadTitles: ["Thingiverse - The community for Open Hardware"], pattern: WD, known: "makerbot" },
  { id: "openstreetmap", name: "OpenStreetMap", category: "other", icon: "siOpenstreetmap", url: "https://www.openstreetmap.org/user/{u}", pattern: WD, known: "Steve" },
  { id: "figma", name: "Figma", category: "art", icon: "siFigma", url: "https://www.figma.com/@{u}", deadTitles: ["Figma"], pattern: WD, known: "figma" },
  { id: "myanimelist", name: "MyAnimeList", category: "community", icon: "siMyanimelist", url: "https://myanimelist.net/profile/{u}", deadTitles: ["404 Not Found - MyAnimeList.net"], pattern: WD, known: "Xinil" },

  // professional & creator money
  { id: "fiverr", name: "Fiverr", category: "professional", icon: "siFiverr", url: "https://www.fiverr.com/{u}", deadTitles: ["Page not found - Fiverr"], pattern: /^[a-z0-9_]{3,30}$/i, maxBytes: 400000, known: "fiverr" },
  { id: "whop", name: "Whop", category: "shopping", url: "https://whop.com/@{u}", pattern: WD, known: "whop" },
  { id: "patreon", name: "Patreon", category: "finance", icon: "siPatreon", url: "https://www.patreon.com/{u}", pattern: WD, known: "patreon" },
  { id: "gumroad", name: "Gumroad", category: "shopping", icon: "siGumroad", url: "https://{u}.gumroad.com", pattern: SUB, known: "sahil" },
  { id: "calendly", name: "Calendly", category: "professional", icon: "siCalendly", url: "https://calendly.com/{u}", pattern: WD, known: "acme" },
  { id: "calcom", name: "Cal.com", category: "professional", icon: "siCaldotcom", url: "https://cal.com/{u}", pattern: WD, known: "peer" },

  // shopping
  { id: "poshmark", name: "Poshmark", category: "shopping", icon: "siPoshmark", url: "https://poshmark.com/closet/{u}", pattern: WD, known: "poshmark" },
  // music
  { id: "smule", name: "Smule", category: "music", icon: "siSmule", url: "https://www.smule.com/{u}", deadTitles: ["Smule | Page Not Found (404)"], pattern: WD, known: "zakisheriff" },
  // adult
  { id: "pornhub", name: "Pornhub", category: "adult", icon: "siPornhub", url: "https://www.pornhub.com/users/{u}", present: ["'s Profile - Pornhub", "&#039;s Profile - Pornhub"], pattern: WD, known: "manichow" },
  { id: "eporner", name: "Eporner", category: "adult", url: "https://www.eporner.com/profile/{u}/", pattern: WD, known: "manichow" },
];

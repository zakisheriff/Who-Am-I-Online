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
  /** A real username used by the site verifier script. */
  known: string;
};

const W = /^[a-z0-9_]{2,30}$/i;
const WD = /^[a-z0-9_.-]{2,40}$/i;
const SUB = /^[a-z0-9-]{2,40}$/i;

export const SITES: SiteDef[] = [
  // social
  { id: "youtube", name: "YouTube", category: "video", icon: "siYoutube", url: "https://www.youtube.com/@{u}", pattern: WD, known: "mkbhd" },
  { id: "telegram", name: "Telegram", category: "social", icon: "siTelegram", url: "https://t.me/{u}", present: ["tgme_page_title"], pattern: /^[a-z][a-z0-9_]{4,31}$/i, known: "durov" },
  { id: "pinterest", name: "Pinterest", category: "social", icon: "siPinterest", url: "https://www.pinterest.com/{u}/", absent: ["User not found"], pattern: W, known: "pinterest" },
  { id: "tumblr", name: "Tumblr", category: "social", icon: "siTumblr", url: "https://{u}.tumblr.com", pattern: SUB, known: "staff" },
  { id: "vk", name: "VK", category: "social", icon: "siVk", url: "https://vk.com/{u}", absent: ["404 Not Found", "Page not found"], pattern: WD, known: "durov" },
  { id: "snapchat", name: "Snapchat", category: "social", icon: "siSnapchat", url: "https://www.snapchat.com/add/{u}", pattern: /^[a-z][a-z0-9_.-]{2,14}$/i, known: "djkhaled305" },
  { id: "threads", name: "Threads", category: "social", icon: "siThreads", url: "https://www.threads.net/@{u}", pattern: WD, known: "zuck" },
  { id: "linktree", name: "Linktree", category: "social", icon: "siLinktree", url: "https://linktr.ee/{u}", pattern: WD, known: "selenagomez" },
  { id: "beacons", name: "Beacons", category: "social", url: "https://beacons.ai/{u}", pattern: WD, known: "tiffanyferg" },
  { id: "aboutme", name: "About.me", category: "social", icon: "siAboutdotme", url: "https://about.me/{u}", pattern: WD, known: "john" },
  { id: "disqus", name: "Disqus", category: "community", icon: "siDisqus", url: "https://disqus.com/by/{u}/", pattern: WD, known: "disqus" },
  { id: "9gag", name: "9GAG", category: "community", url: "https://9gag.com/u/{u}", pattern: W, known: "9gag" },
  { id: "pixelfed", name: "Pixelfed", category: "social", icon: "siPixelfed", url: "https://pixelfed.social/{u}", absent: ["Page not found"], pattern: W, known: "dansup" },

  // video & streaming
  { id: "vimeo", name: "Vimeo", category: "video", icon: "siVimeo", url: "https://vimeo.com/{u}", pattern: W, known: "staff" },
  { id: "dailymotion", name: "Dailymotion", category: "video", icon: "siDailymotion", url: "https://www.dailymotion.com/{u}", pattern: W, known: "dailymotion" },
  { id: "rumble", name: "Rumble", category: "video", icon: "siRumble", url: "https://rumble.com/user/{u}", pattern: W, known: "rumble" },
  { id: "odysee", name: "Odysee", category: "video", icon: "siOdysee", url: "https://odysee.com/@{u}", absent: ["Channel Not Found"], pattern: WD, known: "odysee" },

  // music
  { id: "soundcloud", name: "SoundCloud", category: "music", icon: "siSoundcloud", url: "https://soundcloud.com/{u}", pattern: WD, known: "skrillex" },
  { id: "lastfm", name: "Last.fm", category: "music", icon: "siLastdotfm", url: "https://www.last.fm/user/{u}", pattern: WD, known: "rj" },
  { id: "bandcamp", name: "Bandcamp", category: "music", icon: "siBandcamp", url: "https://{u}.bandcamp.com", pattern: SUB, known: "radiohead" },
  { id: "mixcloud", name: "Mixcloud", category: "music", icon: "siMixcloud", url: "https://www.mixcloud.com/{u}/", probe: "https://api.mixcloud.com/{u}/", meta: false, pattern: WD, known: "mixcloud" },
  { id: "genius", name: "Genius", category: "music", icon: "siGenius", url: "https://genius.com/{u}", pattern: WD, known: "kanyewest" },
  { id: "smule", name: "Smule", category: "music", url: "https://www.smule.com/{u}", absent: ["Not Found"], pattern: WD, known: "smule" },
  { id: "audiomack", name: "Audiomack", category: "music", icon: "siAudiomack", url: "https://audiomack.com/{u}", pattern: WD, known: "audiomack" },

  // art & design
  { id: "behance", name: "Behance", category: "art", icon: "siBehance", url: "https://www.behance.net/{u}", pattern: WD, known: "behance" },
  { id: "dribbble", name: "Dribbble", category: "art", icon: "siDribbble", url: "https://dribbble.com/{u}", pattern: WD, known: "dribbble" },
  { id: "deviantart", name: "DeviantArt", category: "art", icon: "siDeviantart", url: "https://www.deviantart.com/{u}", pattern: WD, known: "deviantart" },
  { id: "artstation", name: "ArtStation", category: "art", icon: "siArtstation", url: "https://www.artstation.com/{u}", pattern: WD, known: "artstation" },
  { id: "flickr", name: "Flickr", category: "art", icon: "siFlickr", url: "https://www.flickr.com/people/{u}/", pattern: WD, known: "flickr" },
  { id: "unsplash", name: "Unsplash", category: "art", icon: "siUnsplash", url: "https://unsplash.com/@{u}", pattern: WD, known: "unsplash" },
  { id: "vsco", name: "VSCO", category: "art", icon: "siVsco", url: "https://vsco.co/{u}/gallery", pattern: WD, known: "vsco" },
  { id: "giphy", name: "GIPHY", category: "art", icon: "siGiphy", url: "https://giphy.com/{u}", pattern: WD, known: "giphy" },
  { id: "sketchfab", name: "Sketchfab", category: "art", icon: "siSketchfab", url: "https://sketchfab.com/{u}", pattern: WD, known: "sketchfab" },
  { id: "picsart", name: "Picsart", category: "art", icon: "siPicsart", url: "https://picsart.com/u/{u}", pattern: WD, known: "picsart" },
  { id: "500px", name: "500px", category: "art", icon: "si500px", url: "https://500px.com/p/{u}", pattern: WD, known: "500px" },

  // writing
  { id: "medium", name: "Medium", category: "writing", icon: "siMedium", url: "https://medium.com/@{u}", pattern: WD, known: "ev" },
  { id: "substack", name: "Substack", category: "writing", icon: "siSubstack", url: "https://{u}.substack.com", pattern: SUB, known: "platformer" },
  { id: "hashnode", name: "Hashnode", category: "writing", icon: "siHashnode", url: "https://hashnode.com/@{u}", pattern: WD, known: "sandeep" },
  { id: "wordpress", name: "WordPress", category: "writing", icon: "siWordpress", url: "https://{u}.wordpress.com", pattern: SUB, known: "matt" },
  { id: "blogger", name: "Blogger", category: "writing", icon: "siBlogger", url: "https://{u}.blogspot.com", pattern: SUB, known: "googleblog" },
  { id: "wattpad", name: "Wattpad", category: "writing", icon: "siWattpad", url: "https://www.wattpad.com/user/{u}", pattern: WD, known: "wattpad" },
  { id: "ao3", name: "Archive of Our Own", category: "writing", icon: "siArchiveofourown", url: "https://archiveofourown.org/users/{u}", pattern: WD, known: "astolat" },
  { id: "habr", name: "Habr", category: "writing", icon: "siHabr", url: "https://habr.com/en/users/{u}/", pattern: WD, known: "boomburum" },

  // developer
  { id: "pypi", name: "PyPI", category: "dev", icon: "siPypi", url: "https://pypi.org/user/{u}/", pattern: WD, known: "kennethreitz" },
  { id: "kaggle", name: "Kaggle", category: "dev", icon: "siKaggle", url: "https://www.kaggle.com/{u}", pattern: WD, known: "kaggle" },
  { id: "replit", name: "Replit", category: "dev", icon: "siReplit", url: "https://replit.com/@{u}", pattern: WD, known: "amasad" },
  { id: "codepen", name: "CodePen", category: "dev", icon: "siCodepen", url: "https://codepen.io/{u}", pattern: WD, known: "chriscoyier" },
  { id: "bitbucket", name: "Bitbucket", category: "dev", icon: "siBitbucket", url: "https://bitbucket.org/{u}/", pattern: WD, known: "atlassian" },
  { id: "sourceforge", name: "SourceForge", category: "dev", icon: "siSourceforge", url: "https://sourceforge.net/u/{u}/profile/", pattern: WD, known: "sf-editor1" },
  { id: "launchpad", name: "Launchpad", category: "dev", icon: "siLaunchpad", url: "https://launchpad.net/~{u}", pattern: WD, known: "sabdfl" },
  { id: "codeberg", name: "Codeberg", category: "dev", icon: "siCodeberg", url: "https://codeberg.org/{u}", probe: "https://codeberg.org/api/v1/users/{u}", meta: false, pattern: WD, known: "forgejo" },
  { id: "exercism", name: "Exercism", category: "dev", icon: "siExercism", url: "https://exercism.org/profiles/{u}", pattern: WD, known: "iHiD" },
  { id: "observable", name: "Observable", category: "dev", icon: "siObservable", url: "https://observablehq.com/@{u}", pattern: WD, known: "mbostock" },
  { id: "tryhackme", name: "TryHackMe", category: "dev", icon: "siTryhackme", url: "https://tryhackme.com/p/{u}", probe: "https://tryhackme.com/api/user/exist/{u}", present: ['"success":true'], meta: false, pattern: WD, known: "tryhackme" },
  { id: "gitee", name: "Gitee", category: "dev", icon: "siGitee", url: "https://gitee.com/{u}", pattern: WD, known: "gitee" },
  { id: "pastebin", name: "Pastebin", category: "dev", url: "https://pastebin.com/u/{u}", pattern: WD, known: "pastebin" },
  { id: "hackerone", name: "HackerOne", category: "dev", icon: "siHackerone", url: "https://hackerone.com/{u}", pattern: WD, known: "hackerone" },

  // gaming
  { id: "minecraft", name: "Minecraft", category: "gaming", icon: "siMinecraft", url: "https://namemc.com/profile/{u}", probe: "https://api.mojang.com/users/profiles/minecraft/{u}", present: ['"id"'], meta: false, pattern: /^[a-z0-9_]{3,16}$/i, known: "Notch" },
  { id: "itchio", name: "itch.io", category: "gaming", icon: "siItchdotio", url: "https://{u}.itch.io", pattern: SUB, known: "leafo" },
  { id: "newgrounds", name: "Newgrounds", category: "gaming", icon: "siNewgrounds", url: "https://{u}.newgrounds.com", pattern: SUB, known: "tomfulp" },
  { id: "osu", name: "osu!", category: "gaming", icon: "siOsu", url: "https://osu.ppy.sh/users/{u}", pattern: WD, known: "peppy" },
  { id: "speedrun", name: "Speedrun.com", category: "gaming", icon: "siSpeedrundotcom", url: "https://www.speedrun.com/users/{u}", probe: "https://www.speedrun.com/api/v1/users/{u}", present: ['"data"'], meta: false, pattern: WD, known: "Cosmo" },
  { id: "psn", name: "PlayStation", category: "gaming", icon: "siPlaystation", url: "https://psnprofiles.com/{u}", pattern: /^[a-z][a-z0-9_-]{2,15}$/i, known: "Hakoom" },
  { id: "xbox", name: "Xbox", category: "gaming", url: "https://www.xboxgamertag.com/search/{u}", absent: ["Gamertag doesn't exist"], pattern: /^[a-z0-9 ]{1,15}$/i, known: "Major Nelson" },

  // entertainment
  { id: "letterboxd", name: "Letterboxd", category: "other", icon: "siLetterboxd", url: "https://letterboxd.com/{u}/", pattern: W, known: "dave" },
  { id: "myanimelist", name: "MyAnimeList", category: "other", icon: "siMyanimelist", url: "https://myanimelist.net/profile/{u}", pattern: WD, known: "Xinil" },
  { id: "trakt", name: "Trakt", category: "other", icon: "siTrakt", url: "https://trakt.tv/users/{u}", pattern: WD, known: "justin" },
  { id: "untappd", name: "Untappd", category: "other", icon: "siUntappd", url: "https://untappd.com/user/{u}", pattern: WD, known: "gregavola" },
  { id: "scratch", name: "Scratch", category: "other", icon: "siScratch", url: "https://scratch.mit.edu/users/{u}/", probe: "https://api.scratch.mit.edu/users/{u}", present: ['"username"'], meta: false, pattern: /^[a-z0-9_-]{3,20}$/i, known: "griffpatch" },
  { id: "instructables", name: "Instructables", category: "other", icon: "siInstructables", url: "https://www.instructables.com/member/{u}/", pattern: WD, known: "randofo" },
  { id: "thingiverse", name: "Thingiverse", category: "other", icon: "siThingiverse", url: "https://www.thingiverse.com/{u}", pattern: WD, known: "makerbot" },
  { id: "openstreetmap", name: "OpenStreetMap", category: "other", icon: "siOpenstreetmap", url: "https://www.openstreetmap.org/user/{u}", pattern: WD, known: "Steve" },

  // professional & creator money
  { id: "fiverr", name: "Fiverr", category: "professional", icon: "siFiverr", url: "https://www.fiverr.com/{u}", pattern: WD, known: "fiverr" },
  { id: "freelancer", name: "Freelancer", category: "professional", icon: "siFreelancer", url: "https://www.freelancer.com/u/{u}", pattern: WD, known: "freelancer" },
  { id: "patreon", name: "Patreon", category: "finance", icon: "siPatreon", url: "https://www.patreon.com/{u}", pattern: WD, known: "patreon" },
  { id: "kofi", name: "Ko-fi", category: "finance", icon: "siKofi", url: "https://ko-fi.com/{u}", pattern: WD, known: "kofi" },
  { id: "buymeacoffee", name: "Buy Me a Coffee", category: "finance", icon: "siBuymeacoffee", url: "https://buymeacoffee.com/{u}", pattern: WD, known: "buymeacoffee" },
  { id: "gumroad", name: "Gumroad", category: "shopping", icon: "siGumroad", url: "https://{u}.gumroad.com", pattern: SUB, known: "sahil" },
  { id: "calendly", name: "Calendly", category: "professional", icon: "siCalendly", url: "https://calendly.com/{u}", pattern: WD, known: "acme" },
  { id: "calcom", name: "Cal.com", category: "professional", icon: "siCaldotcom", url: "https://cal.com/{u}", pattern: WD, known: "peer" },

  // shopping
  { id: "ebay", name: "eBay", category: "shopping", icon: "siEbay", url: "https://www.ebay.com/usr/{u}", pattern: WD, known: "ebay" },
  { id: "etsy", name: "Etsy", category: "shopping", icon: "siEtsy", url: "https://www.etsy.com/people/{u}", pattern: WD, known: "etsy" },
  { id: "depop", name: "Depop", category: "shopping", url: "https://www.depop.com/{u}/", pattern: WD, known: "depop" },
  { id: "poshmark", name: "Poshmark", category: "shopping", icon: "siPoshmark", url: "https://poshmark.com/closet/{u}", pattern: WD, known: "poshmark" },
];

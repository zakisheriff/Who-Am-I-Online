/** Direct account-deletion pages for platforms that have one. Others fall back to a search. */
const DELETE: Record<string, string> = {
  github: "https://github.com/settings/admin",
  gitlab: "https://gitlab.com/-/profile/account",
  reddit: "https://www.reddit.com/settings/account",
  bluesky: "https://bsky.app/settings/account",
  devto: "https://dev.to/settings/account",
  keybase: "https://keybase.io/account/delete_me",
  chess: "https://www.chess.com/settings/account",
  lichess: "https://lichess.org/account/close",
  codewars: "https://www.codewars.com/users/edit",
  leetcode: "https://leetcode.com/profile/account/",
  huggingface: "https://huggingface.co/settings/account",
  dockerhub: "https://hub.docker.com/settings/deactivate",
  npm: "https://www.npmjs.com/settings/~/profile",
  roblox: "https://www.roblox.com/support",
  steam: "https://help.steampowered.com/en/wizard/HelpDeleteAccount",
  duolingo: "https://drive-thru.duolingo.com/",
  gravatar: "https://wordpress.com/me/account/close",
  youtube: "https://myaccount.google.com/delete-services-or-account",
  telegram: "https://my.telegram.org/auth?to=delete",
  tumblr: "https://www.tumblr.com/settings/account",
  vk: "https://vk.com/settings?act=deactivate",
  snapchat: "https://accounts.snapchat.com/accounts/delete_account",
  linktree: "https://linktr.ee/admin/account",
  medium: "https://medium.com/me/settings/security",
  soundcloud: "https://soundcloud.com/settings/account",
  vimeo: "https://vimeo.com/settings/account/general",
  dribbble: "https://dribbble.com/account/delete",
  deviantart: "https://www.deviantart.com/settings/deactivation",
  flickr: "https://www.flickr.com/account/delete",
  wordpress: "https://wordpress.com/me/account/close",
  wattpad: "https://www.wattpad.com/settings",
  pypi: "https://pypi.org/manage/account/",
  codepen: "https://codepen.io/your-work",
  patreon: "https://www.patreon.com/settings/basics",
  letterboxd: "https://letterboxd.com/settings/",
  "c:Facebook": "https://www.facebook.com/help/delete_account",
  "c:Instagram": "https://accountscenter.instagram.com/personal_info/account_ownership/",
  "c:TikTok": "https://www.tiktok.com/setting/account",
  x: "https://x.com/settings/deactivate",
  "gmail-provider": "https://myaccount.google.com/delete-services-or-account",
  "c:LinkedIn": "https://www.linkedin.com/psettings/close-account",
  "c:Pinterest": "https://www.pinterest.com/settings/account-settings",
  "c:Spotify": "https://support.spotify.com/close-account/",
  "c:Twitch": "https://www.twitch.tv/user/disable-account",
  "c:Imgur": "https://imgur.com/account/settings",
};

/** The same pages by platform name, since one platform can be found by several checks. */
const BY_NAME = new Map(Object.entries(DELETE).map(([k, url]) => [k.replace(/^c:/, "").toLowerCase(), url]));

export function deleteUrl(site: string, platform: string) {
  return (
    DELETE[site.replace(/-email$/, "")] ??
    BY_NAME.get(platform.toLowerCase()) ??
    `https://www.google.com/search?q=${encodeURIComponent(`how to delete ${platform} account`)}`
  );
}

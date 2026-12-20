import type { Post } from "./types";
import { post as adultSiteAccounts } from "./posts/adult-site-accounts";
import { post as check2800PlatformsCoverage } from "./posts/check-2800-platforms-coverage";
import { post as chessAndHobbySiteFootprints } from "./posts/chess-and-hobby-site-footprints";
import { post as collegeAndInternshipFootprint } from "./posts/college-and-internship-footprint";
import { post as dataBrokersVsPublicProfiles } from "./posts/data-brokers-vs-public-profiles";
import { post as datingProfilePrivacy } from "./posts/dating-profile-privacy";
import { post as deleteOldOnlineAccounts } from "./posts/delete-old-online-accounts";
import { post as developerFootprintAudit } from "./posts/developer-footprint-audit";
import { post as discordAndGamingPrivacy } from "./posts/discord-and-gaming-privacy";
import { post as doxxingPreventionChecklist } from "./posts/doxxing-prevention-checklist";
import { post as emailFootprintCheck } from "./posts/email-footprint-check";
import { post as exportDigitalFootprintReport } from "./posts/export-digital-footprint-report";
import { post as findEveryAccountWithYourUsername } from "./posts/find-every-account-with-your-username";
import { post as findLeakedPhoneNumbersInBios } from "./posts/find-leaked-phone-numbers-in-bios";
import { post as footprintCheckForParents } from "./posts/footprint-check-for-parents";
import { post as freelancerPrivacyVsVisibility } from "./posts/freelancer-privacy-vs-visibility";
import { post as gamingAccountCleanup } from "./posts/gaming-account-cleanup";
import { post as ghostNameFalsePositives } from "./posts/ghost-name-false-positives";
import { post as githubEmailExposure } from "./posts/github-email-exposure";
import { post as gravatarEmailLeak } from "./posts/gravatar-email-leak";
import { post as howWhoAmIOnlineWorks } from "./posts/how-who-am-i-online-works";
import { post as jobSearchOnlinePresence } from "./posts/job-search-online-presence";
import { post as linkedinAndContactBrokers } from "./posts/linkedin-and-contact-brokers";
import { post as linktreeBioLinkRisks } from "./posts/linktree-bio-link-risks";
import { post as mastodonAndFediversePrivacy } from "./posts/mastodon-and-fediverse-privacy";
import { post as optOutApolloZoominfoLusha } from "./posts/opt-out-apollo-zoominfo-lusha";
import { post as osintSelfAudit } from "./posts/osint-self-audit";
import { post as phoneNumberFootprintCheck } from "./posts/phone-number-footprint-check";
import { post as plusAddressingEmailAliases } from "./posts/plus-addressing-email-aliases";
import { post as redditCommentHistoryCleanup } from "./posts/reddit-comment-history-cleanup";
import { post as removePhoneNumberFromDataBrokers } from "./posts/remove-phone-number-from-data-brokers";
import { post as secureAccountsYouKeep } from "./posts/secure-accounts-you-keep";
import { post as substackMediumWritingFootprint } from "./posts/substack-medium-writing-footprint";
import { post as telegramPhonePrivacy } from "./posts/telegram-phone-privacy";
import { post as usernameHandlesForPrivacy } from "./posts/username-handles-for-privacy";
import { post as usernameReuseRisks } from "./posts/username-reuse-risks";
import { post as whatIsADigitalFootprint } from "./posts/what-is-a-digital-footprint";
import { post as whatsappPrivacyCheckup } from "./posts/whatsapp-privacy-checkup";
import { post as whyFootprintSearchShouldBeFree } from "./posts/why-footprint-search-should-be-free";
import { post as zeroStorageOsintPrivacy } from "./posts/zero-storage-osint-privacy";

export const POSTS: Post[] = [
  adultSiteAccounts,
  check2800PlatformsCoverage,
  chessAndHobbySiteFootprints,
  collegeAndInternshipFootprint,
  dataBrokersVsPublicProfiles,
  datingProfilePrivacy,
  deleteOldOnlineAccounts,
  developerFootprintAudit,
  discordAndGamingPrivacy,
  doxxingPreventionChecklist,
  emailFootprintCheck,
  exportDigitalFootprintReport,
  findEveryAccountWithYourUsername,
  findLeakedPhoneNumbersInBios,
  footprintCheckForParents,
  freelancerPrivacyVsVisibility,
  gamingAccountCleanup,
  ghostNameFalsePositives,
  githubEmailExposure,
  gravatarEmailLeak,
  howWhoAmIOnlineWorks,
  jobSearchOnlinePresence,
  linkedinAndContactBrokers,
  linktreeBioLinkRisks,
  mastodonAndFediversePrivacy,
  optOutApolloZoominfoLusha,
  osintSelfAudit,
  phoneNumberFootprintCheck,
  plusAddressingEmailAliases,
  redditCommentHistoryCleanup,
  removePhoneNumberFromDataBrokers,
  secureAccountsYouKeep,
  substackMediumWritingFootprint,
  telegramPhonePrivacy,
  usernameHandlesForPrivacy,
  usernameReuseRisks,
  whatIsADigitalFootprint,
  whatsappPrivacyCheckup,
  whyFootprintSearchShouldBeFree,
  zeroStorageOsintPrivacy,
].sort((a, b) => b.date.localeCompare(a.date));

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);

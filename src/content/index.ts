import type { Post } from "./types";
import { post as adultSiteAccounts } from "./posts/adult-site-accounts";
import { post as dataBrokersVsPublicProfiles } from "./posts/data-brokers-vs-public-profiles";
import { post as datingProfilePrivacy } from "./posts/dating-profile-privacy";
import { post as deleteOldOnlineAccounts } from "./posts/delete-old-online-accounts";
import { post as emailFootprintCheck } from "./posts/email-footprint-check";
import { post as findEveryAccountWithYourUsername } from "./posts/find-every-account-with-your-username";
import { post as footprintCheckForParents } from "./posts/footprint-check-for-parents";
import { post as gamingAccountCleanup } from "./posts/gaming-account-cleanup";
import { post as howWhoAmIOnlineWorks } from "./posts/how-who-am-i-online-works";
import { post as jobSearchOnlinePresence } from "./posts/job-search-online-presence";
import { post as removePhoneNumberFromDataBrokers } from "./posts/remove-phone-number-from-data-brokers";
import { post as osintSelfAudit } from "./posts/osint-self-audit";
import { post as secureAccountsYouKeep } from "./posts/secure-accounts-you-keep";
import { post as usernameReuseRisks } from "./posts/username-reuse-risks";
import { post as whatIsADigitalFootprint } from "./posts/what-is-a-digital-footprint";
import { post as whyFootprintSearchShouldBeFree } from "./posts/why-footprint-search-should-be-free";

export const POSTS: Post[] = [
  adultSiteAccounts,
  dataBrokersVsPublicProfiles,
  datingProfilePrivacy,
  deleteOldOnlineAccounts,
  emailFootprintCheck,
  findEveryAccountWithYourUsername,
  footprintCheckForParents,
  gamingAccountCleanup,
  howWhoAmIOnlineWorks,
  jobSearchOnlinePresence,
  osintSelfAudit,
  removePhoneNumberFromDataBrokers,
  secureAccountsYouKeep,
  usernameReuseRisks,
  whatIsADigitalFootprint,
  whyFootprintSearchShouldBeFree,
].sort((a, b) => b.date.localeCompare(a.date));

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);

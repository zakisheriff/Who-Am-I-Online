import type { Post } from "../types";

export const post: Post = {
  slug: "remove-phone-number-from-data-brokers",
  title: "How Your LinkedIn Profile Leaks Your Phone Number, and How to Stop It",
  description: "Contact-data services match public work profiles to personal phone numbers and sell them. Here is how it happens and how to opt out of each one.",
  date: "2026-12-20",
  tags: ["privacy", "phone", "data brokers"],
  tldr: "Sales-data tools link your LinkedIn or other work profile to a personal phone number and email, then sell them to anyone with an account. Opt out of each service, remove your number from accounts that expose it, and recheck every few months.",
  body: [
    { p: "If strangers call you about jobs, sales pitches or worse, a public work profile is the likely route. A whole industry exists to turn a profile URL into a phone number." },
    { h: "How it works" },
    { ol: [
      "A salesperson or recruiter opens your public profile.",
      "A browser extension or API sends the profile URL to a contact-data service.",
      "The service matches it against records from data partners, apps you granted contact access, leaked lists and other sources.",
      "It returns your mobile number and personal email, often for a few cents.",
    ] },
    { h: "Where your number comes from" },
    { ul: [
      "Friends' phones syncing their contacts to apps",
      "Old accounts where your number was public",
      "Email signatures and CVs posted online",
      "Breached databases that circulate for years",
    ] },
    { h: "Opt out of the main services" },
    { p: "Who Am I Online shows a removal list whenever it finds a work profile. The main ones: Apollo, ZoomInfo, RocketReach, Hunter, UpLead, ContactOut, Lusha, FullEnrich, Cognism, Kaspr, Seamless.AI, Snov.io and People Data Labs. Some have a removal form; for the rest, email the privacy contact in their policy and ask for deletion and no further sale." },
    { h: "Use your rights" },
    { p: "Under GDPR in the EU and UK, and CCPA in California, you can demand deletion and an end to the sale of your data. Many other places have similar laws. Name the law, give the email and profile URL they hold, and keep their reply." },
    { h: "Close the source" },
    { ol: [
      "Remove your phone number from public profiles and old accounts.",
      "Turn off phone number search in messaging and social apps.",
      "Use a second number for sign ups and deliveries.",
      "Search your username again in three months and repeat any opt-outs that slipped back.",
    ] },
    { h: "Why Who Am I Online does not show your number" },
    { p: "Looking up phone numbers from a username would let anyone find a stranger's number. So the tool tells you that your profile can be matched and where to opt out, without ever doing the lookup itself." },
  ],
  faq: [
    { q: "Can someone get my phone number from my LinkedIn profile?", a: "Often, yes. Contact-data services match profile URLs to phone numbers from other sources. Opting out of those services cuts this off." },
    { q: "Does deleting my number from LinkedIn remove it from these services?", a: "No. They hold their own copies. You have to opt out of each service separately." },
    { q: "How long does an opt-out take?", a: "Usually days to a few weeks. Check again after a month." },
  ],
};

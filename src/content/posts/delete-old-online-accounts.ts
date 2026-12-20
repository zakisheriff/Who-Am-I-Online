import type { Post } from "../types";

export const post: Post = {
  slug: "delete-old-online-accounts",
  title: "How to Delete Old Online Accounts You Forgot About",
  description: "Find forgotten accounts, regain access, and delete them properly, with what to do when a site has no delete button.",
  date: "2026-12-03",
  tags: ["how-to", "cleanup"],
  tldr: "Find the accounts first, recover access with password reset, then use each site's deletion page. If there is none, email support citing your privacy rights and ask for erasure.",
  body: [
    { p: "Forgotten accounts are a quiet risk. They hold old photos, old passwords and old personal details, and they get breached without you ever hearing about it." },
    { h: "Find them" },
    { p: "Search your usernames and email on Who Am I Online and export the results as CSV. That export becomes your cleanup checklist." },
    { h: "Get back in" },
    { ol: ["Use the site's forgot password flow with each email you have owned.", "If the email is gone, look for account recovery by phone or ID.", "Change the password to a unique one from a password manager before deleting, in case deletion is delayed."] },
    { h: "Delete properly" },
    { ul: ["Download anything you want to keep first.", "Remove personal details from the profile before deleting; some sites keep a shell.", "Confirm deletion emails and note the date.", "Search again in 30 days to confirm the profile is gone."] },
    { h: "No delete button?" },
    { p: "Email the site's support or privacy contact. In the EU and UK, GDPR gives you a right to erasure. In California, CCPA does similar. Many other regions have equivalents. State your username, ask for deletion of the account and its data, and keep the reply." },
  ],
  faq: [
    { q: "How long does account deletion take?", a: "Anywhere from instant to 30 days or more, depending on the platform's grace period." },
    { q: "Should I deactivate or delete?", a: "Delete if you never plan to return. Deactivation usually keeps your data on file." },
  ],
};

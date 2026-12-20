/**
 * Sales-data and contact enrichment services that match public work profiles
 * (LinkedIn and similar) to personal phone numbers and emails, then sell them.
 * We never query them. We point people to each one's removal page.
 */
export type Broker = { name: string; url: string; form: boolean };

export const BROKERS: Broker[] = [
  { name: "Apollo", url: "https://www.apollo.io/privacy-policy/remove", form: true },
  { name: "ZoomInfo", url: "https://www.zoominfo.com/about-zoominfo/privacy-manage-profile", form: true },
  { name: "RocketReach", url: "https://rocketreach.co/remove-profile", form: true },
  { name: "Hunter", url: "https://hunter.io/claim", form: true },
  { name: "UpLead", url: "https://www.uplead.com/opt-out/", form: true },
  { name: "ContactOut", url: "https://contactout.com/optout", form: true },
  { name: "Lusha", url: "https://www.lusha.com/privacy-center/", form: false },
  { name: "FullEnrich", url: "https://fullenrich.com/privacy-policy", form: false },
  { name: "Cognism", url: "https://www.cognism.com/en/privacy-policy", form: false },
  { name: "Kaspr", url: "https://www.kaspr.io/privacy-policy", form: false },
  { name: "Seamless.AI", url: "https://seamless.ai/policies/privacy-policy", form: false },
  { name: "Snov.io", url: "https://snov.io/privacy-policy", form: false },
  { name: "People Data Labs", url: "https://privacy.peopledatalabs.com/policies?name=privacy-policy", form: false },
];

/** Profiles these services are known to match against. */
export const WORK_HINT = /linkedin|github|gitlab|kaggle|freelancer|fiverr|upwork|behance|dribbble|angel|crunchbase|about\.me|linktree/i;

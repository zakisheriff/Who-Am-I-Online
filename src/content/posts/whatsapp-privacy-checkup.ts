import type { Post } from "../types";

export const post: Post = {
  slug: "whatsapp-privacy-checkup",
  title: "WhatsApp Privacy Settings to Lock Down Today",
  description: "Your WhatsApp profile photo, about line, and last seen status can be visible to anyone who has your phone number. Fix the defaults.",
  date: "2026-12-19",
  tags: ["phone", "security"],
  tldr: "Anyone who saves your phone number can see your WhatsApp avatar and About text if those fields are set to Everyone. Switch them to My Contacts or Nobody so your number reveals as little as possible.",
  body: [
    { p: "Even though WhatsApp messages are end-to-end encrypted, your profile metadata can still leak context to strangers, spammers, or anyone testing random phone numbers." },
    { h: "Settings to change right now" },
    { ul: ["Profile Photo: set to My Contacts (or My Contacts Except...)", "About: set to My Contacts or Nobody", "Last Seen and Online: set to Nobody or My Contacts", "Groups: set to My Contacts so random spammers cannot add you"] },
  ],
};

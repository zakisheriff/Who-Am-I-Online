import type { Post } from "../types";

export const post: Post = {
  slug: "find-leaked-phone-numbers-in-bios",
  title: "How to Check If Your Phone Number Is Leaked in Public Bios",
  description: "People often paste a WhatsApp or contact number into an old bio, Linktree, or GitHub README and forget it. Here is how to spot and remove it.",
  date: "2026-12-20",
  tags: ["phone", "cleanup"],
  tldr: "Even when platforms hide your account phone number, you may have typed a number into a public bio, portfolio, or Linktree years ago. Scanning your discovered profiles surfaces any exposed number so you can confirm and delete it.",
  body: [
    { p: "Many phone leaks are self-inflicted. Years ago you may have added a WhatsApp number for freelance inquiries, a club flyer, or a marketplace listing and never removed it." },
    { h: "Where numbers hide" },
    { ul: ["Bio and about sections on social and creator platforms", "Link-in-bio pages like Linktree or Beacons", "GitHub profile READMEs and personal portfolio websites", "Old forum signatures and community profiles"] },
    { h: "Confirming and removing a leak" },
    { p: "When Who Am I Online spots a phone number inside a discovered profile, it displays the number and links straight to the profile where it appeared so you can confirm whether it is yours and edit or delete the account." },
  ],
};

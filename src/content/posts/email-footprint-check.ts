import type { Post } from "../types";

export const post: Post = {
  slug: "email-footprint-check",
  title: "What Your Email Address Reveals About You Online",
  description: "How a single email address can expose your name, photo and other accounts through public profiles, and how to check yours safely.",
  date: "2026-12-05",
  tags: ["email", "privacy"],
  tldr: "Public services like Gravatar and code hosts can link an email to a name, photo and other profiles. Searching your own email shows what is exposed so you can lock it down.",
  body: [
    { p: "Your email is often more identifying than your name. It is unique, it is reused for years, and it quietly connects services you never meant to link." },
    { h: "Where emails leak" },
    { ul: ["Gravatar profiles, which are keyed by a hash of your email and can show your name, photo and links", "Public commits on code hosts, which carry the author email", "Package registries that list maintainer emails", "Old forum profiles with the email field set to public"] },
    { h: "How the email search works here" },
    { p: "Who Am I Online looks up public profiles tied to the email itself, such as Gravatar and code host accounts, then runs a full username search on the part before the @, because most people use it as a handle too." },
    { h: "What it does not do" },
    { p: "It never tries to log in, trigger password resets, or probe sign up forms to test whether an email is registered. Those techniques can be abused to dig up a stranger's private accounts, so they are left out on purpose." },
    { h: "Lock it down" },
    { ol: ["Hide or delete your Gravatar profile if you do not use it.", "Use a no-reply address for public commits.", "Use aliases for sign ups so one leak does not expose everything."] },
  ],
  faq: [{ q: "Can someone find all my accounts from my email?", a: "Only those that publish it or link to it publicly. Using aliases keeps sign ups separate." }],
};

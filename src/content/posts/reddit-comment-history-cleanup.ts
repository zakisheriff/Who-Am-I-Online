import type { Post } from "../types";

export const post: Post = {
  slug: "reddit-comment-history-cleanup",
  title: "Cleaning Up Old Reddit Posts and Comments Before Deleting",
  description: "Deleting a Reddit account removes your username from posts, but the text you wrote stays public forever unless you edit or delete it first.",
  date: "2026-12-17",
  tags: ["cleanup", "social"],
  tldr: "If you simply delete your Reddit account, your old comments remain visible under u/[deleted]. Always delete or overwrite sensitive posts and comments before closing the account.",
  body: [
    { p: "Reddit is one of the most common profiles uncovered in a username search. Years of casual replies about your city, job, school, or health can add up to a detailed portrait." },
    { h: "Why deleting the account is not enough" },
    { p: "Closing a Reddit account detaches your username, not the comment text. Anyone who searches old threads or archives can still read what you posted." },
    { h: "The right order" },
    { ol: ["Review your post and comment history sorted by Top and Old", "Delete posts and comments that contain personal details", "Delete your Reddit account in Account Settings"] },
  ],
};

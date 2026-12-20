export type Block = { h?: string; p?: string; ul?: string[]; ol?: string[] };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  /** Two-sentence answer up top, for readers and answer engines. */
  tldr: string;
  body: Block[];
  faq?: { q: string; a: string }[];
};

export type Mode = "username" | "email" | "phone";

export type Category =
  | "social"
  | "dev"
  | "gaming"
  | "music"
  | "video"
  | "art"
  | "writing"
  | "professional"
  | "finance"
  | "shopping"
  | "community"
  | "forum"
  | "adult"
  | "dating"
  | "other";

export type Field = { label: string; value: string; href?: string };

export type Profile = {
  site: string;
  platform: string;
  category: Category;
  url: string;
  icon?: string;
  /** SVG path data for the platform mark. */
  glyph?: string;
  /** Brand colour of the platform logo, as #rrggbb. */
  brand?: string;
  username?: string;
  name?: string;
  avatar?: string;
  banner?: string;
  bio?: string;
  location?: string;
  email?: string;
  website?: string;
  followers?: number;
  following?: number;
  posts?: number;
  likes?: number;
  joined?: string;
  lastActive?: string;
  verified?: boolean;
  fields?: Field[];
};

export type StreamEvent =
  | { type: "start"; total: number; query: string; mode: Mode }
  | { type: "progress"; checked: number; total: number }
  | { type: "hit"; profile: Profile }
  | { type: "miss"; platform: string; category: Category; url?: string; blocked: boolean }
  | { type: "done"; checked: number; found: number; ms: number }
  | { type: "error"; message: string };

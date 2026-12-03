export type Chips = { role: string; period: string; tools: string[] };
export type Stat = { value: string; label: string };
export type Img = { src: string; alt: string; width: number; height: number; caption?: string };
export type Accent = "blue" | "yellow" | "orange" | "green";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  oneLiner: string;
  story: string;
  appStoreUrl?: string;
  chips: Chips;
  stats: Stat[];
  footerLeft: string;
  footerRight: string;
  accent: Accent;
  cover: Img;
  gallery: Img[];
  featured: boolean;
  /** Listed as a short row instead of a card on the home page. */
  compact?: boolean;
  /** Card and page are a skeleton until the project chat writes the case study. */
  placeholder?: boolean;
  order: number;
};

export type ExperienceItem = { period: string; role: string; org: string; group: "Work" | "Organization" };
export type Service = { number: string; title: string; body: string; proof: { label: string; href: string } };

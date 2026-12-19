export const categories = [
  "Basics",
  "Essays",
  "Security",
  "Design Systems",
  "Projects",
  "Notes",
] as const;

export type Category = (typeof categories)[number];

export const categorySlug = (category: string) =>
  category
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

/** One line per category, shown on its archive page and in listings. */
export const categoryDescriptions: Record<Category, string> = {
  Basics: "Foundations and fundamentals, explained simply from first principles.",
  Essays: "Longer-form thinking on building software, craft, and technology.",
  Security: "Authentication, privacy, and threat work explained for product teams.",
  "Design Systems": "Tokens, components, and the systems work that keeps interfaces coherent.",
  Projects: "What I'm currently building or have built in the past.",
  Notes: "Short learnings, snippets, and things I don't want to forget.",
};

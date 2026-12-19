/** The blog's author. */
const authorName = "João Nuno Valente";

export const siteConfig = {
  /** Wordmark shown in the header and footer. */
  name: "Monograph",
  tagline: "Notes on building software",
  title: "Monograph ⋅ Blog of João Nuno Valente",
  description:
    "Personal programming blog by João Nuno Valente: projects, experiments, notes and lessons learned building software.",
  siteUrl: "https://monograph.joaonunovalente.com",
  authorName,
  authorDescription:
    "Mechanical engineer by training, interested in software development. I write about programming and technology.",
  email: "Hello@JoaoNunoValente.com",
  language: "en",
  dateLocale: "en-US",
  locale: "en_US",
  socialImage: "/og-image.png",
  /** Shown in the home sidebar "About" card. */
  about:
    "Monograph is a programming journal. It documents what I'm building, how I'm building it, and what I learn along the way.",
  contact: {
    enabled: true,
    action: "https://formsubmit.co/hello@joaonunovalente.com",
    method: "post",
    responseTime: "Replies usually go out within two days.",
  },
  socials: [
    {
      label: "Website",
      href: "https://joaonunovalente.com",
      ariaLabel: `${authorName}'s website`,
    },
    {
      label: "GitHub",
      href: "https://github.com/joaonunovalente",
      ariaLabel: `${authorName} on GitHub`,
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/joaonunovalente",
      ariaLabel: `${authorName} on LinkedIn`,
    },
    {
      label: "RSS",
      href: "/rss.xml",
      ariaLabel: `${authorName}'s RSS feed`,
    },
  ],
};

/** Header navigation. Add or remove entries freely; the header renders them in order. */
export const navigation = [
  { label: "Archive", href: "/posts/" },
  { label: "Categories", href: "/categories/" },
  { label: "About", href: "/about/" },
];

/** Secondary navigation rendered in the footer. */
export const footerNavigation = [
  { label: "Contact", href: "/contact/" },
  { label: "Privacy", href: "/privacy/" },
  { label: "Colophon", href: "/colophon/" },
];

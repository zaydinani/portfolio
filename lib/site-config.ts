/**
 * Central site settings. Edit values here; the rest of the site reads from this file.
 */
export const siteConfig = {
  name: "Zayd Inani",
  // TODO: replace with the real domain once it's live (used for the sitemap, OG tags and JSON-LD).
  url: "https://zaydinani.com",
  quasartUrl: "https://quasart.studio",
  // TODO: replace with your real job title.
  jobTitle: "Co-founder, Quasart",
  // TODO: replace with your own short bio.
  bio: "I build websites and apps, co-run the web studio Quasart, and write about building products and the books that shaped how I work.",
  // Site-wide description used in search results and link previews.
  description:
    "Zayd Inani builds websites and apps, co-runs the web studio Quasart, and writes about building products, business and books.",
  // TODO: replace with your real profile URLs.
  socials: [
    { name: "Facebook", href: "https://facebook.com/" },
    { name: "X", href: "https://x.com/" },
    { name: "LinkedIn", href: "https://linkedin.com/" },
    { name: "Instagram", href: "https://instagram.com/" },
  ],
} as const;

export type SocialName = (typeof siteConfig.socials)[number]["name"];

import { siteConfig } from "./site-config";

// TODO: replace contact placeholders with real details.
export const site = {
  name: siteConfig.name,
  role: "Co-founder of Quasart",
  tagline: siteConfig.description,
  email: "hello@quasart.com",
  phone: "+000 000 000 000",
  whatsapp: "https://wa.me/000000000000",
};

// Photo shown in the hero (file lives in /public).
export const heroPhoto: string | undefined = "/zayd.png";

// Social links live in lib/site-config.ts (single source).
export const socials = siteConfig.socials;

// TODO: replace with the real numbers.
export const stats = [
  { value: 30, suffix: "+", label: "Clients worked with" },
  { value: 4, suffix: "", label: "Years of experience" },
  { value: 50, suffix: "+", label: "Projects delivered" },
] as const;

export const writingsNav = [
  { href: "/writings/blog", label: "Blog" },
  { href: "/writings/newsletter", label: "Newsletter" },
  { href: "/writings/books", label: "Book Reviews" },
] as const;

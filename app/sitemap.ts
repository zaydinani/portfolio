import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/content";
import { getAllProducts } from "@/lib/products";
import { workProjects } from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, siteConfig.url).toString();
  const pages = ["/", "/about", "/how-i-work", "/work", "/products", "/contact", "/writings/blog", "/writings/newsletter", "/writings/books"];

  return [
    ...pages.map((p) => ({ url: url(p) })),
    ...workProjects.map((p) => ({ url: url(`/work/${p.slug}`) })),
    ...getAllProducts().map((p) => ({ url: url(`/products/${p.slug}`) })),
    ...getAllPosts("blog").map((p) => ({ url: url(`/writings/blog/${p.slug}`), lastModified: p.date })),
    ...getAllPosts("newsletter").map((p) => ({ url: url(`/writings/newsletter/${p.slug}`), lastModified: p.date })),
    ...getAllPosts("books").map((p) => ({ url: url(`/writings/books/${p.slug}`), lastModified: p.date })),
  ];
}

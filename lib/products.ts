import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import data from "@/data/products.json";
import type { Shot } from "./projects";

/**
 * Products come from data/products.json (same approach as lib/projects.ts:
 * the JSON is the source of truth, this module only reads and checks it).
 * The order in the file is the order on the site.
 */

export type ProductStatus = "Live" | "Beta" | "Building";
export type ProductPlatform = "Web app" | "Mobile app";

export type ProductLinks = {
  liveUrl?: string;
  repoUrl?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  /** true: show a "Get updates" signup on the product page */
  waitlist?: boolean;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  status: ProductStatus;
  platform: ProductPlatform;
  /** Card image (path inside /public) */
  image: string;
  screenshots: Shot[];
  whyIBuiltIt: string[];
  features: string[];
  audience: string;
  roadmap: { label: string; done: boolean }[];
  links: ProductLinks;
  /** Blog post slugs (content/blog) */
  relatedPosts: string[];
};

const STATUSES: ProductStatus[] = ["Live", "Beta", "Building"];
const PLATFORMS: ProductPlatform[] = ["Web app", "Mobile app"];

type Raw = Omit<Product, "screenshots" | "status" | "platform" | "relatedPosts"> & {
  status: string;
  platform: string;
  screenshots?: string[];
  relatedPosts?: string[];
};

function check(p: Raw) {
  const where = `[products] "${p.slug}" in data/products.json`;
  if (!STATUSES.includes(p.status as ProductStatus)) throw new Error(`${where}: status must be one of ${STATUSES.join(", ")}`);
  if (!PLATFORMS.includes(p.platform as ProductPlatform)) throw new Error(`${where}: platform must be one of ${PLATFORMS.join(", ")}`);
  for (const src of [p.image, ...(p.screenshots ?? [])]) {
    if (!fs.existsSync(path.join(process.cwd(), "public", src))) throw new Error(`${where}: image not found: public${src}`);
  }
}

function measure(src: string): Shot {
  const { width = 1600, height = 1000 } = imageSize(fs.readFileSync(path.join(process.cwd(), "public", src)));
  return { src, width, height };
}

const products: Product[] = (data as Raw[]).map((p) => {
  check(p);
  return {
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    status: p.status as ProductStatus,
    platform: p.platform as ProductPlatform,
    image: p.image,
    screenshots: (p.screenshots ?? []).map(measure),
    whyIBuiltIt: p.whyIBuiltIt,
    features: p.features,
    audience: p.audience,
    roadmap: p.roadmap,
    links: p.links ?? {},
    relatedPosts: p.relatedPosts ?? [],
  };
});

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

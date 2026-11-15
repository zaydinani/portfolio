import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";

/**
 * File-based content: every .mdx file in /content/<type>/ is one post.
 * Frontmatter is validated here, so a typo fails the build with a clear message
 * instead of rendering a broken page. See CONTENT_GUIDE.md.
 */

export type ContentType = "blog" | "newsletter" | "books";

export type Heading = { depth: 2 | 3; text: string; id: string };

type Base = {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  excerpt: string;
  published: boolean;
  /** Minutes, computed from the text */
  readTime: number;
  /** Raw MDX body (without frontmatter) */
  body: string;
};

export type BlogPost = Base & {
  type: "blog";
  coverImage?: string;
  tags: string[];
  category: string;
  featured: boolean;
  /** h2/h3 headings, for the table of contents */
  headings: Heading[];
};

export type NewsletterIssue = Base & {
  type: "newsletter";
  issueNumber: number;
};

export type BookReview = Base & {
  type: "books";
  author: string;
  coverImage?: string;
  /** 1 to 5 */
  rating: number;
  genre: string;
};

type ContentMap = { blog: BlogPost; newsletter: NewsletterIssue; books: BookReview };

/** A post without its body: what list pages and client components need. */
export type Summary<T extends ContentType> = Omit<ContentMap[T], "body">;

const CONTENT_DIR = path.join(process.cwd(), "content");

// ---------------------------------------------------------------------------
// Frontmatter helpers
// ---------------------------------------------------------------------------

type Data = Record<string, unknown>;

function fail(file: string, message: string): never {
  throw new Error(`[content] ${path.relative(process.cwd(), file)}: ${message}`);
}

function str(data: Data, key: string, file: string, required = true): string {
  const v = data[key];
  if (v === undefined || v === null || v === "") {
    if (required) fail(file, `missing "${key}" in frontmatter`);
    return "";
  }
  if (typeof v !== "string") fail(file, `"${key}" should be text`);
  return v.trim();
}

/** YAML turns `2026-09-18` into a Date; accept both and normalise to YYYY-MM-DD. */
function date(data: Data, file: string): string {
  const v = data.date;
  if (v instanceof Date && !isNaN(v.getTime())) return v.toISOString().slice(0, 10);
  if (typeof v === "string" && !isNaN(Date.parse(v))) return new Date(v).toISOString().slice(0, 10);
  fail(file, `"date" should look like 2026-09-18`);
}

function bool(data: Data, key: string, fallback: boolean): boolean {
  const v = data[key];
  return typeof v === "boolean" ? v : fallback;
}

function list(data: Data, key: string, file: string): string[] {
  const v = data[key];
  if (v === undefined) return [];
  if (!Array.isArray(v) || v.some((t) => typeof t !== "string")) fail(file, `"${key}" should be a list, e.g. [Websites, Growth]`);
  return v.map((t: string) => t.trim());
}

function num(data: Data, key: string, file: string, min: number, max: number): number {
  const v = Number(data[key]);
  if (!Number.isFinite(v) || v < min || v > max) fail(file, `"${key}" should be a number from ${min} to ${max}`);
  return v;
}

function image(data: Data, file: string): string | undefined {
  const v = str(data, "coverImage", file, false);
  if (!v) return undefined;
  if (!v.startsWith("/")) fail(file, `"coverImage" should start with /, e.g. /content/blog/my-cover.svg`);
  if (!fs.existsSync(path.join(process.cwd(), "public", v))) fail(file, `coverImage ${v} not found in /public`);
  return v;
}

// ---------------------------------------------------------------------------
// Text helpers
// ---------------------------------------------------------------------------

/** Removes fenced code blocks so their contents don't count as headings. */
function withoutCode(body: string) {
  return body.replace(/^(```|~~~)[\s\S]*?^\1/gm, "");
}

/** Markdown/JSX down to plain words, for the read-time estimate. */
function plainText(body: string) {
  return body
    .replace(/<[^>]+>/g, " ") // JSX / HTML tags (their text content stays)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links -> link text
    .replace(/[#>*_`~|-]/g, " ");
}

const WORDS_PER_MINUTE = 220;

function readTime(body: string) {
  const words = plainText(body).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/** Heading text as it will render (inline markdown removed). */
function headingText(raw: string) {
  return raw
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`*_~]/g, "")
    .trim();
}

/**
 * h2/h3 headings with the same ids rehype-slug gives them. The slugger walks
 * every heading in order (as rehype-slug does) so duplicate titles get the
 * same -1, -2 suffixes.
 */
function extractHeadings(body: string): Heading[] {
  const slugger = new GithubSlugger();
  const out: Heading[] = [];
  for (const line of withoutCode(body).split("\n")) {
    const m = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = headingText(m[2]);
    const id = slugger.slug(text);
    const depth = m[1].length;
    if (depth === 2 || depth === 3) out.push({ depth, text, id });
  }
  return out;
}

// ---------------------------------------------------------------------------
// Loading
// ---------------------------------------------------------------------------

function parseFile<T extends ContentType>(type: T, file: string): ContentMap[T] {
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const fromFilename = path.basename(file, ".mdx");
  const base: Base = {
    slug: str(data, "slug", file, false) || fromFilename,
    title: str(data, "title", file),
    date: date(data, file),
    excerpt: str(data, "excerpt", file, type !== "books"),
    published: bool(data, "published", true),
    readTime: readTime(content),
    body: content,
  };

  if (type === "blog") {
    const post: BlogPost = {
      ...base,
      type: "blog",
      coverImage: image(data, file),
      tags: list(data, "tags", file),
      category: str(data, "category", file),
      featured: bool(data, "featured", false),
      headings: extractHeadings(content),
    };
    return post as ContentMap[T];
  }
  if (type === "newsletter") {
    const issue: NewsletterIssue = { ...base, type: "newsletter", issueNumber: num(data, "issueNumber", file, 1, 100000) };
    return issue as ContentMap[T];
  }
  const book: BookReview = {
    ...base,
    type: "books",
    author: str(data, "author", file),
    coverImage: image(data, file),
    rating: Math.round(num(data, "rating", file, 1, 5)),
    genre: str(data, "genre", file),
  };
  return book as ContentMap[T];
}

/** Every published post of a type, newest first. */
export const getAllPosts = cache(<T extends ContentType>(type: T): ContentMap[T][] => {
  const dir = path.join(CONTENT_DIR, type);
  if (!fs.existsSync(dir)) return [];
  const posts = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => parseFile(type, path.join(dir, f)))
    .filter((p) => p.published);

  const seen = new Set<string>();
  for (const p of posts) {
    if (seen.has(p.slug)) throw new Error(`[content] two ${type} files use the slug "${p.slug}"`);
    seen.add(p.slug);
  }
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}) as <T extends ContentType>(type: T) => ContentMap[T][];

export function getPostBySlug<T extends ContentType>(type: T, slug: string): ContentMap[T] | undefined {
  return getAllPosts(type).find((p) => p.slug === slug);
}

/** Same as getAllPosts, minus the MDX body (safe and small to pass to the browser). */
export function getSummaries<T extends ContentType>(type: T): Summary<T>[] {
  return getAllPosts(type).map((p) => {
    const { body, ...rest } = p;
    void body;
    return rest as Summary<T>;
  });
}

const unique = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b));

export function getAllTags(): string[] {
  return unique(getAllPosts("blog").flatMap((p) => p.tags));
}

export function getAllCategories(): string[] {
  return unique(getAllPosts("blog").map((p) => p.category));
}

export function getAllGenres(): string[] {
  return unique(getAllPosts("books").map((p) => p.genre));
}

// Display helpers live in lib/format.ts (safe for the browser); re-exported here for convenience.
export { formatDate, issueLabel } from "./format";

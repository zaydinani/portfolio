"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import type { Summary } from "@/lib/content";
import { ArticleCard, BookCard, PostMeta } from "./cards";
import { Cover } from "./ui";

// Filtering happens in the browser on data that was rendered at build time, so
// these pages stay fully static.

function Pill({ active, onClick, children, small = false }: { active: boolean; onClick: () => void; children: ReactNode; small?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`cursor-pointer rounded-full font-mono uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 ${
        small ? "px-2.5 py-1 text-[11px]" : "px-3.5 py-1.5 text-xs"
      } ${active ? "bg-fg text-bg" : "bg-subtle text-fg/70 ring-1 ring-border-strong hover:text-fg hover:ring-fg/30"}`}
    >
      {children}
    </button>
  );
}

/** Fades the current results out, then the new ones in, whenever `id` changes. */
function Swap({ id, children }: { id: string; children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}

type BlogFilter = { kind: "category" | "tag"; value: string } | null;

export function BlogBrowser({
  posts,
  categories,
  tags,
}: {
  posts: Summary<"blog">[];
  categories: string[];
  tags: string[];
}) {
  const [filter, setFilter] = useState<BlogFilter>(null);
  const featured = posts.find((p) => p.featured);
  const showFeatured = !filter && featured;
  const list = posts.filter((p) => {
    if (!filter) return p !== featured;
    return filter.kind === "category" ? p.category === filter.value : p.tags.includes(filter.value);
  });
  const is = (kind: "category" | "tag", value: string) => filter?.kind === kind && filter.value === value;
  const toggle = (kind: "category" | "tag", value: string) => setFilter(is(kind, value) ? null : { kind, value });

  return (
    <>
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <Pill active={!filter} onClick={() => setFilter(null)}>All</Pill>
          {categories.map((c) => (
            <Pill key={c} active={is("category", c)} onClick={() => toggle("category", c)}>
              {c}
            </Pill>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by tag">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-muted">Tags</span>
          {tags.map((t) => (
            <Pill key={t} small active={is("tag", t)} onClick={() => toggle("tag", t)}>
              #{t}
            </Pill>
          ))}
        </div>
      </div>

      <Swap id={filter ? `${filter.kind}:${filter.value}` : "all"}>
        {showFeatured && (
          <Link
            href={`/writings/blog/${featured.slug}`}
            className="card group mt-12 grid gap-8 bg-surface p-4 hover:bg-surface-hover md:grid-cols-[3fr_2fr] md:items-center"
          >
            <Cover bare preload src={featured.coverImage} alt={featured.title} sizes="(min-width: 768px) 640px, 100vw" />
            <div className="px-2 pb-2 md:pr-6">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">Featured</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                <span className="link-slide">{featured.title}</span>
              </h2>
              <p className="mt-3 text-muted">{featured.excerpt}</p>
              <PostMeta post={featured} />
            </div>
          </Link>
        )}

        {list.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <ArticleCard key={p.slug} post={p} />
            ))}
          </div>
        ) : (
          !showFeatured && <p className="mt-12 text-muted">Nothing here yet.</p>
        )}
      </Swap>
    </>
  );
}

export function BookBrowser({ books, genres }: { books: Summary<"books">[]; genres: string[] }) {
  const [genre, setGenre] = useState("All");
  const list = books.filter((b) => genre === "All" || b.genre === genre);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by genre">
        {["All", ...genres].map((g) => (
          <Pill key={g} active={genre === g} onClick={() => setGenre(g)}>
            {g}
          </Pill>
        ))}
      </div>
      <Swap id={genre}>
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {list.map((b) => (
            <BookCard key={b.slug} book={b} />
          ))}
        </div>
      </Swap>
    </>
  );
}

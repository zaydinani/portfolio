import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Toc } from "@/components/toc";
import { BackLink, Container, Label, Tag } from "@/components/ui";
import { formatDate, getAllPosts, getPostBySlug } from "@/lib/content";
import { renderMdx } from "@/lib/mdx";

export function generateStaticParams() {
  return getAllPosts("blog").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/writings/blog/[slug]">): Promise<Metadata> {
  const post = getPostBySlug("blog", (await params).slug);
  if (!post) return {};
  // The OG image comes from ./opengraph-image.tsx
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date, tags: post.tags },
  };
}

export default async function PostPage({ params }: PageProps<"/writings/blog/[slug]">) {
  const post = getPostBySlug("blog", (await params).slug);
  if (!post) notFound();
  const content = await renderMdx(post.body);

  return (
    <Container className="pt-10 md:pt-14">
      <BackLink href="/writings/blog">All posts</BackLink>

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-20">
        <article className="min-w-0 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">{post.category}</span>
            {post.tags.map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">{post.title}</h1>
          <p className="mt-4 font-mono text-xs text-muted">
            {formatDate(post.date)} · {post.readTime} min read
          </p>

          {post.coverImage && (
            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-xl bg-subtle ring-1 ring-border-strong">
              {/* Above the fold: preloaded, no fade, so it paints right away */}
              <Image src={post.coverImage} alt="" fill preload sizes="(min-width: 1024px) 736px, 100vw" className="object-cover" />
            </div>
          )}

          <div className="mdx mt-10">{content}</div>
        </article>

        {post.headings.length > 0 && (
          <aside className="hidden lg:block">
            <nav className="sticky top-24" aria-label="Table of contents">
              <Label>On this page</Label>
              <Toc headings={post.headings} />
            </nav>
          </aside>
        )}
      </div>
    </Container>
  );
}

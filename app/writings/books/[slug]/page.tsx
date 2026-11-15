import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BackLink, Container, Stars, Tag } from "@/components/ui";
import { formatDate, getAllPosts, getPostBySlug } from "@/lib/content";
import { renderMdx } from "@/lib/mdx";

export function generateStaticParams() {
  return getAllPosts("books").map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/writings/books/[slug]">): Promise<Metadata> {
  const book = getPostBySlug("books", (await params).slug);
  if (!book) return {};
  const title = `${book.title} — Review`;
  // The OG image comes from ./opengraph-image.tsx
  return {
    title,
    description: book.excerpt || `My review of ${book.title} by ${book.author}.`,
    openGraph: { type: "article", title, description: book.excerpt, publishedTime: book.date },
  };
}

export default async function BookPage({ params }: PageProps<"/writings/books/[slug]">) {
  const book = getPostBySlug("books", (await params).slug);
  if (!book) notFound();
  const content = await renderMdx(book.body);

  return (
    <Container narrow className="pt-10 md:pt-14">
      <BackLink href="/writings/books">All reviews</BackLink>
      <article className="mt-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end">
          <div className="relative aspect-[2/3] w-36 shrink-0 overflow-hidden rounded-lg bg-subtle ring-1 ring-border-strong">
            {book.coverImage && (
              <Image src={book.coverImage} alt={`Cover of ${book.title}`} fill preload sizes="144px" className="object-cover" />
            )}
            <span className="absolute bottom-2 left-2 rounded-full bg-bg/70 px-2.5 py-1 font-mono text-[11px] text-fg backdrop-blur-md">
              {book.rating}/5
            </span>
          </div>
          <div>
            <Tag>{book.genre}</Tag>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">{book.title}</h1>
            <p className="mt-2 text-muted">{book.author}</p>
            <div className="mt-3 flex items-center gap-3">
              <Stars rating={book.rating} />
              <span className="font-mono text-xs text-muted">Read {formatDate(book.date)}</span>
            </div>
          </div>
        </div>
        {book.excerpt && <p className="mt-10 text-xl leading-relaxed text-fg">{book.excerpt}</p>}
        <div className="mdx mt-8">{content}</div>
      </article>
    </Container>
  );
}

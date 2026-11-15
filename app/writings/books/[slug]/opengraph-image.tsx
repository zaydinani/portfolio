import { getAllPosts, getPostBySlug } from "@/lib/content";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Book review by Zayd Inani";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts("books").map((b) => ({ slug: b.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const book = getPostBySlug("books", (await params).slug);
  return ogImage({
    label: book ? `Book review · ${book.genre}` : "Book review",
    title: book ? `${book.title}, by ${book.author}` : "Book review",
    meta: book ? `Rated ${book.rating}/5` : undefined,
  });
}

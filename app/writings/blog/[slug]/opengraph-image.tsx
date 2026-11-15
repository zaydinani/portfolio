import { formatDate, getAllPosts, getPostBySlug } from "@/lib/content";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Blog post by Zayd Inani";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts("blog").map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPostBySlug("blog", (await params).slug);
  return ogImage({
    label: post ? `Blog · ${post.category}` : "Blog",
    title: post?.title ?? "Blog",
    meta: post ? `${formatDate(post.date)} · ${post.readTime} min read` : undefined,
  });
}

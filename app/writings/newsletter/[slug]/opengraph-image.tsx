import { formatDate, getAllPosts, getPostBySlug, issueLabel } from "@/lib/content";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Newsletter issue by Zayd Inani";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts("newsletter").map((i) => ({ slug: i.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const issue = getPostBySlug("newsletter", (await params).slug);
  return ogImage({
    label: issue ? `Newsletter · Issue ${issueLabel(issue.issueNumber)}` : "Newsletter",
    title: issue?.title ?? "Newsletter",
    meta: issue ? formatDate(issue.date) : undefined,
  });
}
